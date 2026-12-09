/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Building2,
  HeartPulse,
  GraduationCap,
  Search,
} from 'lucide-react';

import {
  PortalSectionId,
  CAPS,
  HospitalService,
  HealthGuide,
  Recipe,
  MedicalSpecialty,
  RuralInternshipProject,
  capsList,
  hospitalServicesList,
  healthGuidesList,
  healthyRecipesList,
  specialtiesList,
  untProjectsList,
} from './data/hospitalData';

import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { GlobalSearchBar } from './components/GlobalSearchBar';
import { EmergencyModal } from './components/EmergencyModal';
import { EmergencyQuickBar } from './components/EmergencyQuickBar';
import { ItemDetailModal } from './components/ItemDetailModal';
import { DonarModal } from './components/DonarModal';
import { ContactoModal } from './components/ContactoModal';
import { PreguntaModal } from './components/PreguntaModal';

import { SectionHospital } from './components/SectionHospital';
import { SectionPacientes } from './components/SectionPacientes';
import { SectionEducacion } from './components/SectionEducacion';

export default function App() {
  const [currentSection, setCurrentSection] = useState<PortalSectionId>('comunidad');
  const [activeSubtab, setActiveSubtab] = useState<string>('cuidados-casa');

  // Modals state
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isPreguntaModalOpen, setIsPreguntaModalOpen] = useState(false);
  const [isDonarModalOpen, setIsDonarModalOpen] = useState(false);
  const [isContactoModalOpen, setIsContactoModalOpen] = useState(false);

  // Detail Modal state
  const [detailModalItem, setDetailModalItem] = useState<
    CAPS | HospitalService | HealthGuide | Recipe | MedicalSpecialty | RuralInternshipProject | null
  >(null);
  const [detailModalType, setDetailModalType] = useState<
    'caps' | 'service' | 'guide' | 'recipe' | 'specialty' | 'project' | null
  >(null);
  const [selectedProgramId, setSelectedProgramId] = useState<string | null>(null);
  const [selectedHomeGuideId, setSelectedHomeGuideId] = useState<number | null>(null);

  // Accessibility text size (persisted locally and applied globally to root rem)
  const [textScale, setTextScale] = useState<'normal' | 'large' | 'xlarge'>(() => {
    if (typeof window === 'undefined') return 'normal';
    try {
      const saved = window.localStorage.getItem('hospital-stivala-text-scale');
      if (saved === 'large' || saved === 'xlarge' || saved === 'normal') {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return 'normal';
  });

  useEffect(() => {
    const rootFontSize =
      textScale === 'large' ? '115%' : textScale === 'xlarge' ? '130%' : '100%';
    document.documentElement.style.fontSize = rootFontSize;
    try {
      window.localStorage.setItem('hospital-stivala-text-scale', textScale);
    } catch {
      // Ignore storage access errors
    }
  }, [textScale]);

  // Keyboard shortcut for search (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handle selection from search bar
  const handleSelectSearchResult = (
    section: PortalSectionId,
    subtab: string,
    itemId?: string
  ) => {
    setCurrentSection(section);
    setActiveSubtab(subtab);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (itemId) {
      if (section === 'servicios' && itemId.startsWith('prog-0')) {
        setSelectedProgramId(itemId);
        return;
      }

      if (section === 'comunidad' && itemId.startsWith('home-care-')) {
        const parsedId = Number(itemId.replace('home-care-', ''));
        if (!Number.isNaN(parsedId)) {
          setSelectedHomeGuideId(parsedId);
        }
        return;
      }

      const caps = capsList.find((c) => c.id === itemId);
      if (caps) {
        setDetailModalItem(caps);
        setDetailModalType('caps');
        return;
      }

      const service = hospitalServicesList.find((s) => s.id === itemId);
      if (service) {
        setDetailModalItem(service);
        setDetailModalType('service');
        return;
      }

      const guide = healthGuidesList.find((g) => g.id === itemId);
      if (guide) {
        setDetailModalItem(guide);
        setDetailModalType('guide');
        return;
      }

      const recipe = healthyRecipesList.find((r) => r.id === itemId);
      if (recipe) {
        setDetailModalItem(recipe);
        setDetailModalType('recipe');
        return;
      }

      const specialty = specialtiesList.find((s) => s.id === itemId);
      if (specialty) {
        setDetailModalItem(specialty);
        setDetailModalType('specialty');
        return;
      }

      const project = untProjectsList.find((p) => p.id === itemId);
      if (project) {
        setDetailModalItem(project);
        setDetailModalType('project');
        return;
      }
    }
  };

  const handleNavigateSection = (section: PortalSectionId, subtab?: string) => {
    setCurrentSection(section);
    if (section !== 'servicios') {
      setSelectedProgramId(null);
    }
    if (section !== 'comunidad') {
      setSelectedHomeGuideId(null);
    }
    if (subtab) {
      setActiveSubtab(subtab);
    } else {
      if (section === 'comunidad') setActiveSubtab('cuidados-casa');
      if (section === 'servicios') setActiveSubtab('descripcion-hospital');
      if (section === 'institucional') setActiveSubtab('sede-guia-pfo');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* 1. Header / Navbar */}
      <Navbar
        currentSection={currentSection}
        activeSubtab={activeSubtab}
        onNavigateSubtab={(sec, sub) => handleNavigateSection(sec, sub)}
        onOpenEmergency={() => setIsEmergencyModalOpen(true)}
        textScale={textScale}
        onChangeTextScale={setTextScale}
      />

      {/* Hero Institucional con Buscador Central Unificado */}
      <section className="bg-gradient-to-b from-[#041d42] via-[#062c61] to-[#04224d] text-white py-9 sm:py-12 px-4 sm:px-6 shadow-md border-b border-sky-950">
        <div className="max-w-3xl mx-auto space-y-4 text-center">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-sky-200">
            Sistema Provincial de Salud (SIPROSA) · Área Operativa La Cocha
          </p>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white text-balance">
            Hospital Dr. Mario V. Stivala
          </h1>

          <p className="text-sm sm:text-base text-slate-100 max-w-2xl mx-auto leading-relaxed font-normal">
            Comprometidos con el bienestar de nuestra comunidad: prevención, atención y orientación al alcance de tu mano.
          </p>

          <div className="pt-2 max-w-2xl mx-auto text-left">
            <GlobalSearchBar onSelectResult={handleSelectSearchResult} />
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-7">
        {/* Selector de 3 Módulos (Protagonismo 70% Comunidad · 20% Servicios · 10% Institucional UNT) */}
        <div
          className="mb-8 grid grid-cols-1 lg:grid-cols-10 gap-3.5 items-stretch"
          aria-label="Los 3 módulos del portal"
        >
          {/* Módulo 1 (Protagonista): Pacientes y Comunidad */}
          <button
            type="button"
            onClick={() => handleNavigateSection('comunidad')}
            className={`lg:col-span-5 min-h-[82px] p-4 sm:p-5 rounded-2xl border-2 text-left flex items-center gap-4 transition-all cursor-pointer ${
              currentSection === 'comunidad'
                ? 'bg-emerald-800 border-emerald-900 text-white shadow-lg ring-4 ring-emerald-200/70'
                : 'bg-emerald-50 border-emerald-300 text-emerald-950 hover:bg-emerald-100'
            }`}
          >
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                currentSection === 'comunidad'
                  ? 'bg-white text-emerald-900'
                  : 'bg-emerald-800 text-white'
              }`}
            >
              <HeartPulse className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <span
                className={`text-[11px] font-extrabold uppercase tracking-wider block ${
                  currentSection === 'comunidad' ? 'text-emerald-200' : 'text-emerald-800'
                }`}
              >
                Módulo 1 · Atención al Vecino
              </span>
              <span className="text-base sm:text-lg font-extrabold block leading-tight">
                Pacientes y Comunidad
              </span>
              <span
                className={`text-xs block mt-0.5 ${
                  currentSection === 'comunidad' ? 'text-emerald-100' : 'text-emerald-900/80'
                }`}
              >
                CAPS, ASS y barrios, 19 guías, Rico y Sano, FAQ y Salud Sexual
              </span>
            </div>
          </button>

          {/* Módulo 2: Hospital y Red de Servicios */}
          <button
            type="button"
            onClick={() => handleNavigateSection('servicios')}
            className={`lg:col-span-3 min-h-[82px] p-4 sm:p-5 rounded-2xl border-2 text-left flex items-center gap-3.5 transition-all cursor-pointer ${
              currentSection === 'servicios'
                ? 'bg-[#054aab] border-[#043b8a] text-white shadow-md ring-4 ring-sky-200/70'
                : 'bg-white border-slate-300 text-slate-900 hover:border-sky-400 hover:bg-sky-50/50'
            }`}
          >
            <div
              className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                currentSection === 'servicios'
                  ? 'bg-white text-[#054aab]'
                  : 'bg-[#054aab] text-white'
              }`}
            >
              <Building2 className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span
                className={`text-[11px] font-extrabold uppercase tracking-wider block ${
                  currentSection === 'servicios' ? 'text-sky-200' : 'text-[#054aab]'
                }`}
              >
                Módulo 2 · Hospital
              </span>
              <span className="text-sm sm:text-base font-extrabold block leading-tight">
                Hospital y Red de Servicios
              </span>
              <span
                className={`text-xs block mt-0.5 font-medium truncate ${
                  currentSection === 'servicios' ? 'text-sky-100' : 'text-slate-700'
                }`}
              >
                Hospital, Autoridades, Especialidades, Guardia y Programas
              </span>
            </div>
          </button>

          {/* Módulo 3: Institucional, Docencia e Investigación */}
          <button
            type="button"
            onClick={() => handleNavigateSection('institucional')}
            className={`lg:col-span-2 min-h-[82px] p-4 rounded-2xl border-2 text-left flex items-center gap-3 transition-all cursor-pointer ${
              currentSection === 'institucional'
                ? 'bg-[#041d42] border-slate-950 text-white shadow-md ring-4 ring-amber-200/60'
                : 'bg-white border-slate-300 text-slate-900 hover:border-amber-400 hover:bg-amber-50/40'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                currentSection === 'institucional'
                  ? 'bg-white text-[#041d42]'
                  : 'bg-amber-700 text-white'
              }`}
            >
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span
                className={`text-[10px] font-extrabold uppercase tracking-wider block ${
                  currentSection === 'institucional' ? 'text-amber-300' : 'text-amber-800'
                }`}
              >
                Módulo 3 · UNT
              </span>
              <span className="text-sm font-extrabold block leading-tight">
                Docencia e Investigación
              </span>
              <span
                className={`text-[11px] block mt-0.5 font-medium truncate ${
                  currentSection === 'institucional' ? 'text-slate-100' : 'text-slate-700'
                }`}
              >
                Sede PFO, Guía y Núcleos
              </span>
            </div>
          </button>
        </div>

        {/* Dynamic Module Render */}
        <div className="min-h-[500px]">
          {currentSection === 'comunidad' && (
            <SectionPacientes
              initialSubtab={activeSubtab}
              initialHomeGuideId={selectedHomeGuideId}
              onOpenCapsModal={(caps) => {
                setDetailModalItem(caps);
                setDetailModalType('caps');
              }}
              onOpenGuideModal={(guide) => {
                setDetailModalItem(guide);
                setDetailModalType('guide');
              }}
              onOpenRecipeModal={(recipe) => {
                setDetailModalItem(recipe);
                setDetailModalType('recipe');
              }}
              onOpenEmergency={() => setIsEmergencyModalOpen(true)}
              onOpenPregunta={() => setIsPreguntaModalOpen(true)}
              onOpenContacto={() => setIsContactoModalOpen(true)}
              onNavigateServicios={() =>
                handleNavigateSection('servicios', 'especialidades-horarios')
              }
              onNavigateGuardia={() =>
                handleNavigateSection('servicios', 'guardia')
              }
            />
          )}

          {currentSection === 'servicios' && (
            <SectionHospital
              initialSubtab={activeSubtab}
              initialProgramId={selectedProgramId}
              onOpenServiceModal={(service) => {
                setDetailModalItem(service);
                setDetailModalType('service');
              }}
              onOpenSpecialtyModal={(specialty) => {
                setDetailModalItem(specialty);
                setDetailModalType('specialty');
              }}
              onNavigateToCapsAss={() =>
                handleNavigateSection('comunidad', 'caps-info')
              }
              onOpenEmergency={() => setIsEmergencyModalOpen(true)}
            />
          )}

          {currentSection === 'institucional' && (
            <SectionEducacion
              initialSubtab={activeSubtab}
              onOpenProjectModal={(project) => {
                setDetailModalItem(project);
                setDetailModalType('project');
              }}
              onNavigateToProgramas={() =>
                handleNavigateSection('servicios', 'programas-oficiales')
              }
            />
          )}
        </div>
      </main>

      {/* Fixed Quick Access Emergency Bar (107 / 135 / 144 / Guardia 24hs) */}
      <EmergencyQuickBar onOpenEmergency={() => setIsEmergencyModalOpen(true)} />

      {/* Global Search Modal (Ctrl+K / Cmd+K) */}
      {isSearchModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-start justify-center p-4 pt-16 sm:pt-24">
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden p-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <div className="flex items-center gap-2">
                <Search className="w-5 h-5 text-emerald-700" />
                <h3 className="text-base font-bold text-slate-900">Buscador Rápido del Hospital Dr. Mario V. Stivala</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsSearchModalOpen(false)}
                className="text-slate-700 hover:text-slate-950 p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer font-bold"
                aria-label="Cerrar modal"
              >
                ✕
              </button>
            </div>

            <GlobalSearchBar
              onSelectResult={handleSelectSearchResult}
              isOpenModal={true}
              onCloseModal={() => setIsSearchModalOpen(false)}
              autoFocus={true}
            />
          </div>
        </div>
      )}

      {/* Emergency Modal */}
      <EmergencyModal
        isOpen={isEmergencyModalOpen}
        onClose={() => setIsEmergencyModalOpen(false)}
      />

      {/* Item Detail Modal */}
      <ItemDetailModal
        isOpen={!!detailModalItem}
        onClose={() => {
          setDetailModalItem(null);
          setDetailModalType(null);
        }}
        itemData={detailModalItem}
        type={detailModalType}
      />

      {/* Hacer una pregunta Modal */}
      <PreguntaModal
        isOpen={isPreguntaModalOpen}
        onClose={() => setIsPreguntaModalOpen(false)}
        onNavigateSection={handleNavigateSection}
      />

      {/* Quiero Donar Modal */}
      <DonarModal
        isOpen={isDonarModalOpen}
        onClose={() => setIsDonarModalOpen(false)}
      />

      {/* Contacto Modal */}
      <ContactoModal
        isOpen={isContactoModalOpen}
        onClose={() => setIsContactoModalOpen(false)}
        onOpenEmergency={() => setIsEmergencyModalOpen(true)}
      />

      {/* Footer */}
      <Footer
        onNavigate={(sec) => handleNavigateSection(sec)}
        onOpenEmergency={() => setIsEmergencyModalOpen(true)}
        onOpenDonar={() => setIsDonarModalOpen(true)}
        onOpenContacto={() => setIsContactoModalOpen(true)}
      />
    </div>
  );
}

import React, { useState, useEffect, useMemo } from 'react';
import {
  MapPin,
  Users,
  BookHeart,
  HelpCircle,
  Calendar,
  Clock,
  CheckCircle,
  CheckCircle2,
  ShieldAlert,
  HeartPulse,
  Salad,
  Search,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  MessageSquarePlus,
  HeartHandshake,
  Pill,
  X,
  Droplets,
  Utensils,
  Heart,
  Lock,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import {
  homeCareGuides19,
  healthyRecipesList,
  patientGeneralFaqs,
  preguntasFrecuentesSSR,
  contraceptiveMethodsList,
  officialProgramsCatalog,
  CAPS,
  HealthGuide,
  Recipe,
} from '../data/hospitalData';
import { CommunityFaqCard, FaqColorTheme } from './CommunityFaqCard';
import { HomeCareGuideCard } from './HomeCareGuideCard';
import { OfficialProgramCard } from './OfficialProgramCard';
import { TerritorialFinder } from './TerritorialFinder';

export type ComunidadSubtab =
  | 'caps-info'
  | 'ass-barrios'
  | 'cuidados-casa'
  | 'rico-y-sano'
  | 'faq-hospital'
  | 'salud-sexual';

interface SectionPacientesProps {
  initialSubtab?: string;
  initialHomeGuideId?: number | null;
  onOpenCapsModal: (caps: CAPS) => void;
  onOpenGuideModal: (guide: HealthGuide) => void;
  onOpenRecipeModal: (recipe: Recipe) => void;
  onOpenEmergency: () => void;
  onOpenPregunta?: () => void;
  onOpenContacto?: () => void;
  onNavigateServicios?: () => void;
  onNavigateGuardia?: () => void;
}

const normalizeComunidadSubtab = (subtab?: string): ComunidadSubtab => {
  if (subtab === 'caps-info' || subtab === 'caps' || subtab === 'caps-agentes') {
    return 'caps-info';
  }
  if (subtab === 'ass-barrios' || subtab === 'agentes-sectores') {
    return 'ass-barrios';
  }
  if (
    subtab === 'cuidados-casa' ||
    subtab === 'cuidados-rico-sano' ||
    subtab === 'guias-salud' ||
    subtab === 'tarjetas-descargables'
  ) {
    return 'cuidados-casa';
  }
  if (subtab === 'rico-y-sano') {
    return 'rico-y-sano';
  }
  if (
    subtab === 'faq-hospital' ||
    subtab === 'faq-biblioteca' ||
    subtab === 'faq-pacientes' ||
    subtab === 'turnos-estudios'
  ) {
    return 'faq-hospital';
  }
  if (subtab === 'salud-sexual') {
    return 'salud-sexual';
  }
  return 'cuidados-casa';
};

export const SectionPacientes: React.FC<SectionPacientesProps> = ({
  initialSubtab = 'cuidados-casa',
  initialHomeGuideId = null,
  onOpenCapsModal,
  onOpenRecipeModal,
  onOpenEmergency,
  onOpenPregunta,
  onOpenContacto,
}) => {
  const [activeSubtab, setActiveSubtab] = useState<ComunidadSubtab>(() =>
    normalizeComunidadSubtab(initialSubtab)
  );

  // Estado para los 19 botones desplegables de la Guía de Cuidados en Casa
  const [openHomeGuideIds, setOpenHomeGuideIds] = useState<number[]>(() =>
    initialHomeGuideId ? [initialHomeGuideId] : []
  );
  const [homeGuideQuery, setHomeGuideQuery] = useState<string>('');

  // Estado para Rico y Sano (15 recetas)
  const [recipeQuery, setRecipeQuery] = useState<string>('');
  const [recipeCategory, setRecipeCategory] = useState<string>('Todas');

  // Estado para Preguntas Frecuentes Generales
  const [faqQuery, setFaqQuery] = useState('');
  const [faqCategory, setFaqCategory] = useState<string>('Todas');
  const [openFaqIds, setOpenFaqIds] = useState<string[]>(() =>
    patientGeneralFaqs[0] ? [patientGeneralFaqs[0].id] : []
  );

  // Estado para Preguntas Frecuentes de Salud Sexual y Reproductiva
  const [openSsrFaqIds, setOpenSsrFaqIds] = useState<number[]>([1]);
  const [ssrFaqSearchQuery, setSsrFaqSearchQuery] = useState<string>('');
  const [selectedSsrCategory, setSelectedSsrCategory] = useState<string>('Todas');
  const [showMethodsCatalog, setShowMethodsCatalog] = useState<boolean>(false);
  const [activeSsrProgramId, setActiveSsrProgramId] = useState<string | null>(null);

  useEffect(() => {
    setActiveSubtab(normalizeComunidadSubtab(initialSubtab));
    if (initialSubtab === 'tarjetas-descargables') {
      setTimeout(() => {
        const el = document.getElementById('tarjetas-visuales-panel');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [initialSubtab]);

  useEffect(() => {
    if (initialHomeGuideId) {
      setActiveSubtab('cuidados-casa');
      setOpenHomeGuideIds((prev) =>
        prev.includes(initialHomeGuideId) ? prev : [...prev, initialHomeGuideId]
      );
      setTimeout(() => {
        const el = document.getElementById(`home-care-${initialHomeGuideId}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [initialHomeGuideId]);

  const toggleHomeGuide = (id: number) => {
    setOpenHomeGuideIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredHomeCareGuides = homeCareGuides19.filter((g) => {
    const q = homeGuideQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      g.title.toLowerCase().includes(q) ||
      g.visualSuggestion.toLowerCase().includes(q) ||
      g.careItems.some((item) => item.toLowerCase().includes(q)) ||
      (g.urgentItems ? g.urgentItems.some((u) => u.toLowerCase().includes(q)) : false)
    );
  });

  const recipeCategories = useMemo(
    () => ['Todas', ...Array.from(new Set(healthyRecipesList.map((r) => r.category)))],
    []
  );

  const filteredRecipes = useMemo(() => {
    const q = recipeQuery.trim().toLowerCase();
    return healthyRecipesList.filter((r) => {
      const matchesCat = recipeCategory === 'Todas' || r.category === recipeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.healthBenefits.toLowerCase().includes(q) ||
        (r.nutritionTip ? r.nutritionTip.toLowerCase().includes(q) : false) ||
        r.ingredients.some((i) => i.toLowerCase().includes(q))
      );
    });
  }, [recipeQuery, recipeCategory]);

  const faqCategories = [
    'Todas',
    'Turnos y Atención',
    'Guardia y Urgencias',
    'Farmacia y Estudios',
    'CAPS y Derivaciones',
  ];

  const filteredFaqs = patientGeneralFaqs.filter((faq) => {
    const matchesCat = faqCategory === 'Todas' || faq.category === faqCategory;
    if (!matchesCat) return false;
    const q = faqQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      faq.question.toLowerCase().includes(q) ||
      faq.answer.toLowerCase().includes(q) ||
      faq.category.toLowerCase().includes(q)
    );
  });

  const togglePatientFaq = (id: string) => {
    setOpenFaqIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const getPatientFaqStyle = (
    cat: string
  ): { theme: FaqColorTheme; icon: React.ReactNode; activeBtn: string; idleBtn: string; hint: string } => {
    switch (cat) {
      case 'Turnos y Atención':
        return {
          theme: 'sky',
          icon: <Calendar className="w-6 h-6 sm:w-7 sm:h-7" />,
          activeBtn: 'bg-sky-700 text-white border-sky-700 shadow-sm',
          idleBtn: 'bg-sky-50 text-sky-950 border-sky-300 hover:bg-sky-100',
          hint: 'Ventanilla de Turnos: Lun a Vie 06:30 a 12:00 hs · Teléfono (03865) 498-122 (07:30 a 13:00 hs).',
        };
      case 'Guardia y Urgencias':
        return {
          theme: 'rose',
          icon: <ShieldAlert className="w-6 h-6 sm:w-7 sm:h-7" />,
          activeBtn: 'bg-rose-700 text-white border-rose-700 shadow-sm',
          idleBtn: 'bg-rose-50 text-rose-950 border-rose-300 hover:bg-rose-100',
          hint: 'Guardia abierta las 24 hs, todos los días, en Av. San Martín s/n. No necesita turno previo. Tel: (03865) 498-120.',
        };
      case 'Farmacia y Estudios':
        return {
          theme: 'emerald',
          icon: <Pill className="w-6 h-6 sm:w-7 sm:h-7" />,
          activeBtn: 'bg-emerald-700 text-white border-emerald-700 shadow-sm',
          idleBtn: 'bg-emerald-50 text-emerald-950 border-emerald-300 hover:bg-emerald-100',
          hint: 'Vacunas y medicamentos Remediar 100% gratis. Laboratorio de Lun a Vie de 07:00 a 09:30 hs (extracciones con ayuno).',
        };
      case 'CAPS y Derivaciones':
        return {
          theme: 'amber',
          icon: <MapPin className="w-6 h-6 sm:w-7 sm:h-7" />,
          activeBtn: 'bg-amber-700 text-white border-amber-700 shadow-sm',
          idleBtn: 'bg-amber-50 text-amber-950 border-amber-300 hover:bg-amber-100',
          hint: 'Si vivís en un paraje rural, acercate primero a tu CAPS cercano o hablá con tu Agente Sociosanitario.',
        };
      default:
        return {
          theme: 'teal',
          icon: <HelpCircle className="w-6 h-6 sm:w-7 sm:h-7" />,
          activeBtn: 'bg-teal-800 text-white border-teal-800 shadow-sm',
          idleBtn: 'bg-teal-50 text-teal-950 border-teal-300 hover:bg-teal-100',
          hint: 'Toda la atención en el Hospital Dr. Mario V. Stivala y los 7 CAPS es pública y gratuita.',
        };
    }
  };

  // Salud Sexual y Reproductiva helpers
  const ssrCategories = [
    'Todas',
    'Anticonceptivos',
    'Derechos y Adolescencia',
    'Infecciones (ITS) y Prevención',
    'Mitos y Dudas',
    'Cuidado, Higiene y Placer',
  ];

  const filteredSsrFaqs = preguntasFrecuentesSSR.filter((item) => {
    const matchesCategory =
      selectedSsrCategory === 'Todas' || item.categoria === selectedSsrCategory;
    const q = ssrFaqSearchQuery.toLowerCase().trim();
    if (!q) return matchesCategory;
    const matchesText =
      item.pregunta.toLowerCase().includes(q) ||
      item.respuesta.toLowerCase().includes(q) ||
      item.categoria.toLowerCase().includes(q) ||
      item.tags.some((tag) => tag.toLowerCase().includes(q));
    return matchesCategory && matchesText;
  });

  const getSsrThemeAndIcon = (
    cat: string
  ): { theme: FaqColorTheme; icon: React.ReactNode; activeBtn: string; idleBtn: string; hint: string } => {
    switch (cat) {
      case 'Anticonceptivos':
        return {
          theme: 'sky',
          icon: <Pill className="w-6 h-6 sm:w-7 sm:h-7" />,
          activeBtn: 'bg-sky-700 text-white border-sky-700 shadow-sm',
          idleBtn: 'bg-sky-50 text-sky-950 border-sky-300 hover:bg-sky-100',
          hint: 'Gratis y sin turno en el Consultorio de Obstetricia (Lun a Vie 07 a 19 hs) o en tu CAPS rural. Pastilla de emergencia 24 hs en Guardia.',
        };
      case 'Derechos y Adolescencia':
        return {
          theme: 'indigo',
          icon: <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7" />,
          activeBtn: 'bg-indigo-700 text-white border-indigo-700 shadow-sm',
          idleBtn: 'bg-indigo-50 text-indigo-950 border-indigo-300 hover:bg-indigo-100',
          hint: 'Desde los 13 años podés venir solo/a. Todo lo que converses queda bajo secreto profesional (Leyes 25.673 y 27.610).',
        };
      case 'Infecciones (ITS) y Prevención':
        return {
          theme: 'emerald',
          icon: <HeartHandshake className="w-6 h-6 sm:w-7 sm:h-7" />,
          activeBtn: 'bg-emerald-700 text-white border-emerald-700 shadow-sm',
          idleBtn: 'bg-emerald-50 text-emerald-950 border-emerald-300 hover:bg-emerald-100',
          hint: 'Retirá preservativos gratis en el hall y CAPS. Test rápido y confidencial de VIH y Sífilis de Lun a Vie de 08:00 a 12:00 hs, sin orden médica.',
        };
      case 'Mitos y Dudas':
        return {
          theme: 'amber',
          icon: <Sparkles className="w-6 h-6 sm:w-7 sm:h-7" />,
          activeBtn: 'bg-amber-700 text-white border-amber-700 shadow-sm',
          idleBtn: 'bg-amber-50 text-amber-950 border-amber-300 hover:bg-amber-100',
          hint: 'Sacate cualquier duda sin vergüenza ni juzgamientos con el equipo de Obstetricia, Medicina General o Psicología.',
        };
      case 'Cuidado, Higiene y Placer':
        return {
          theme: 'rose',
          icon: <Heart className="w-6 h-6 sm:w-7 sm:h-7" />,
          activeBtn: 'bg-rose-700 text-white border-rose-700 shadow-sm',
          idleBtn: 'bg-rose-50 text-rose-950 border-rose-300 hover:bg-rose-100',
          hint: 'El dolor o el malestar no son normales. Acercate al Consultorio de Obstetricia o Ginecología para cuidarte a tiempo.',
        };
      default:
        return {
          theme: 'teal',
          icon: <HelpCircle className="w-6 h-6 sm:w-7 sm:h-7" />,
          activeBtn: 'bg-teal-800 text-white border-teal-800 shadow-sm',
          idleBtn: 'bg-teal-50 text-teal-950 border-teal-300 hover:bg-teal-100',
          hint: 'Atención gratuita, cercana y confidencial en el Hospital Dr. Mario V. Stivala y los 7 CAPS.',
        };
    }
  };

  const programsSaludSexual = officialProgramsCatalog.filter((p) => p.subtabTarget === 'salud-sexual');

  const subtabButtons: Array<{
    id: ComunidadSubtab;
    label: string;
    subtitle: string;
    icon: React.ReactNode;
    activeCls: string;
    idleCls: string;
    iconActiveCls: string;
    iconIdleCls: string;
  }> = [
    {
      id: 'caps-info',
      label: 'Información de CAPS',
      subtitle: 'Red de 7 CAPS y CIC rurales',
      icon: <MapPin className="w-5 h-5" />,
      activeCls: 'bg-[#054aab] border-[#043b8a] text-white shadow-md',
      idleCls: 'bg-sky-50 border-sky-300 text-sky-950 hover:bg-sky-100',
      iconActiveCls: 'bg-white text-[#054aab]',
      iconIdleCls: 'bg-[#054aab] text-white',
    },
    {
      id: 'ass-barrios',
      label: 'Agentes (ASS) y Barrios',
      subtitle: 'Sectores 1 al 5 del Hospital',
      icon: <Users className="w-5 h-5" />,
      activeCls: 'bg-teal-800 border-teal-900 text-white shadow-md',
      idleCls: 'bg-teal-50 border-teal-300 text-teal-950 hover:bg-teal-100',
      iconActiveCls: 'bg-white text-teal-900',
      iconIdleCls: 'bg-teal-800 text-white',
    },
    {
      id: 'cuidados-casa',
      label: 'Pautas de Alarma y Cuidados',
      subtitle: '19 guías en casa + folletos',
      icon: <BookHeart className="w-5 h-5" />,
      activeCls: 'bg-amber-700 border-amber-800 text-white shadow-md',
      idleCls: 'bg-amber-50 border-amber-300 text-amber-950 hover:bg-amber-100',
      iconActiveCls: 'bg-white text-amber-800',
      iconIdleCls: 'bg-amber-700 text-white',
    },
    {
      id: 'rico-y-sano',
      label: '"Rico y Sano"',
      subtitle: '15 recetas y hábitos diarios',
      icon: <Salad className="w-5 h-5" />,
      activeCls: 'bg-emerald-800 border-emerald-900 text-white shadow-md',
      idleCls: 'bg-emerald-50 border-emerald-300 text-emerald-950 hover:bg-emerald-100',
      iconActiveCls: 'bg-white text-emerald-900',
      iconIdleCls: 'bg-emerald-800 text-white',
    },
    {
      id: 'faq-hospital',
      label: 'Preguntas Frecuentes',
      subtitle: 'Hospital, DNI y estudios',
      icon: <HelpCircle className="w-5 h-5" />,
      activeCls: 'bg-indigo-800 border-indigo-900 text-white shadow-md',
      idleCls: 'bg-indigo-50 border-indigo-300 text-indigo-950 hover:bg-indigo-100',
      iconActiveCls: 'bg-white text-indigo-900',
      iconIdleCls: 'bg-indigo-800 text-white',
    },
    {
      id: 'salud-sexual',
      label: 'Salud Sexual y Reproductiva',
      subtitle: 'Métodos, PAP, VIH e IVE/ILE',
      icon: <HeartHandshake className="w-5 h-5" />,
      activeCls: 'bg-rose-700 border-rose-800 text-white shadow-md',
      idleCls: 'bg-rose-50 border-rose-300 text-rose-950 hover:bg-rose-100',
      iconActiveCls: 'bg-white text-rose-800',
      iconIdleCls: 'bg-rose-700 text-white',
    },
  ];

  return (
    <div className="space-y-7">
      {/* Navegación interna de Módulo 1: 6 Apartados Separados y Accesibles */}
      <div
        role="tablist"
        aria-label="Apartados de Pacientes y Comunidad"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
      >
        {subtabButtons.map((tab) => {
          const isSelected = activeSubtab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveSubtab(tab.id)}
              className={`min-h-[70px] p-4 rounded-2xl border-2 text-left flex items-center gap-3.5 transition-all cursor-pointer ${
                isSelected ? tab.activeCls : tab.idleCls
              }`}
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                  isSelected ? tab.iconActiveCls : tab.iconIdleCls
                }`}
              >
                {tab.icon}
              </div>
              <div className="min-w-0">
                <span className="text-sm sm:text-base font-extrabold block leading-tight">
                  {tab.label}
                </span>
                <span
                  className={`text-xs block mt-0.5 font-semibold truncate ${
                    isSelected ? 'text-white' : 'text-slate-800'
                  }`}
                >
                  {tab.subtitle}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* ===================================================================== */}
      {/* 1a. INFORMACIÓN DE CAPS RURALES                                       */}
      {/* ===================================================================== */}
      {activeSubtab === 'caps-info' && (
        <TerritorialFinder
          mode="caps"
          onOpenCapsModal={onOpenCapsModal}
          onOpenContacto={onOpenContacto}
        />
      )}

      {/* ===================================================================== */}
      {/* 1b. AGENTES SOCIOSANITARIOS (ASS) Y BARRIOS                           */}
      {/* ===================================================================== */}
      {activeSubtab === 'ass-barrios' && (
        <TerritorialFinder
          mode="ass"
          onOpenCapsModal={onOpenCapsModal}
          onOpenContacto={onOpenContacto}
        />
      )}

      {/* ===================================================================== */}
      {/* 2a. PAUTAS DE ALARMA Y CUIDADOS EN CASA (19 GUÍAS + FOLLETOS)         */}
      {/* ===================================================================== */}
      {activeSubtab === 'cuidados-casa' && (
        <div className="space-y-10 animate-fadeIn">
          {/* Encabezado / Bienvenida requerida */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-teal-200 shadow-xs space-y-5">
            <div className="space-y-2.5 max-w-4xl">
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-teal-800 block">
                19 Temas Prácticos · Tocá Cada Botón de Color para Leer o Escuchar Audio
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                Pautas de Alarma y Guía de Cuidados en Casa
              </h2>
            </div>

            {/* Buscador rápido y botones abrir/cerrar todas */}
            <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between pt-1">
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={homeGuideQuery}
                  onChange={(e) => setHomeGuideQuery(e.target.value)}
                  placeholder="Buscá un tema (ej: gripe, asma, diarrea, alacrán, dengue, cirugía, agua, quemadura)..."
                  className="w-full min-h-[54px] pl-12 pr-12 py-3 bg-slate-50 border-2 border-slate-300 rounded-2xl text-base text-slate-900 placeholder-slate-500 focus:outline-hidden focus:ring-4 focus:ring-teal-500/20 focus:border-teal-700"
                />
                {homeGuideQuery && (
                  <button
                    type="button"
                    onClick={() => setHomeGuideQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-slate-200 text-slate-700 hover:bg-slate-300 cursor-pointer"
                    aria-label="Borrar búsqueda"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setOpenHomeGuideIds(filteredHomeCareGuides.map((g) => g.id))}
                  className="flex-1 sm:flex-initial px-4 py-3 min-h-[54px] rounded-2xl bg-teal-100 hover:bg-teal-200 text-teal-950 border-2 border-teal-300 font-bold text-sm flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <ChevronDown className="w-5 h-5" />
                  <span>Abrir todas</span>
                </button>
                <button
                  type="button"
                  onClick={() => setOpenHomeGuideIds([])}
                  className="flex-1 sm:flex-initial px-4 py-3 min-h-[54px] rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 border-2 border-slate-300 font-bold text-sm flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <ChevronUp className="w-5 h-5" />
                  <span>Cerrar todas</span>
                </button>
              </div>
            </div>
          </div>

          {/* 19 Botones Interactivos de Distintos Colores */}
          {filteredHomeCareGuides.length === 0 ? (
            <div className="bg-white rounded-3xl border-2 border-slate-200 p-8 text-center space-y-4">
              <p className="text-lg font-bold text-slate-900">
                No encontramos ninguna guía con esa palabra.
              </p>
              <button
                type="button"
                onClick={() => setHomeGuideQuery('')}
                className="px-6 py-3.5 min-h-[54px] rounded-2xl bg-teal-800 hover:bg-teal-900 text-white font-extrabold text-base cursor-pointer"
              >
                Ver las 19 guías completas
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredHomeCareGuides.map((guide) => (
                <HomeCareGuideCard
                  key={guide.id}
                  guide={guide}
                  isOpen={openHomeGuideIds.includes(guide.id)}
                  onToggle={() => toggleHomeGuide(guide.id)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* 2b. "RICO Y SANO" (APARTADO SEPARADO CON 15 RECETAS ADAPTADAS)        */}
      {/* ===================================================================== */}
      {activeSubtab === 'rico-y-sano' && (
        <section id="rico-y-sano-panel" className="space-y-8 animate-fadeIn">
          <div className="bg-linear-to-r from-emerald-50 via-teal-50 to-green-50 border-2 border-emerald-300 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <span className="text-xs sm:text-sm font-extrabold text-emerald-900 uppercase tracking-wider block">
                Comida Casera, Rica y Económica · Programa &ldquo;Rico y Sano&rdquo;
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 tracking-tight">
                Rico y Sano: Alimentación Saludable y {healthyRecipesList.length} Recetas de La Cocha
              </h2>
            </div>
            <div className="p-5 bg-white rounded-2xl shadow-xs border-2 border-emerald-200 shrink-0 text-center space-y-1">
              <Salad className="w-10 h-10 text-emerald-700 mx-auto" />
              <span className="text-sm font-extrabold text-slate-950 block">Servicio de Nutrición</span>
              <span className="text-xs sm:text-sm text-emerald-900 font-bold block">Lic. Escaño</span>
              <span className="text-xs font-semibold text-slate-800 block">Mar 08–12 hs · Jue 16–20 hs</span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
              4 Hábitos Simples para Cuidar tu Salud Todos los Días
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-3xl bg-emerald-50 border-2 border-emerald-300 space-y-2">
                <Utensils className="w-7 h-7 text-emerald-800" />
                <h4 className="text-lg font-extrabold text-slate-950">Plato Mitad Verduras</h4>
                <p className="text-sm sm:text-base text-slate-800 leading-relaxed text-justify">
                  Llená la mitad del plato con acelga, zapallo, tomate o lechuga, un cuarto con carne o huevo y un cuarto con arroz, fideos o papa.
                </p>
              </div>
              <div className="p-5 rounded-3xl bg-sky-50 border-2 border-sky-300 space-y-2">
                <Droplets className="w-7 h-7 text-sky-800" />
                <h4 className="text-lg font-extrabold text-slate-950">Más Agua, Menos Gaseosa</h4>
                <p className="text-sm sm:text-base text-slate-800 leading-relaxed text-justify">
                  Tomá agua segura durante todo el día. Las gaseosas y jugos de sobre tienen mucha azúcar que sube la glucemia.
                </p>
              </div>
              <div className="p-5 rounded-3xl bg-amber-50 border-2 border-amber-300 space-y-2">
                <HeartPulse className="w-7 h-7 text-amber-800" />
                <h4 className="text-lg font-extrabold text-slate-950">Menos Sal en la Mesa</h4>
                <p className="text-sm sm:text-base text-slate-800 leading-relaxed text-justify">
                  Cociná con orégano, comino, pimentón y limón en lugar de usar mucha sal o calditos en cubo. Ayuda a mantener la presión controlada.
                </p>
              </div>
              <div className="p-5 rounded-3xl bg-rose-50 border-2 border-rose-300 space-y-2">
                <Clock className="w-7 h-7 text-rose-800" />
                <h4 className="text-lg font-extrabold text-slate-950">30 Minutos en Movimiento</h4>
                <p className="text-sm sm:text-base text-slate-800 leading-relaxed text-justify">
                  Caminar media hora todos los días mejora el ánimo, fortalece el corazón y ayuda a controlar el peso y el azúcar.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="bg-white p-5 sm:p-6 rounded-3xl border-2 border-emerald-200 space-y-4">
              <div className="space-y-1">
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                  {healthyRecipesList.length} Recetas Saludables y Económicas (Tocá una para ver los ingredientes y paso a paso)
                </h3>
                <p className="text-sm sm:text-base text-slate-700 text-justify">
                  Preparaciones pensadas para cocinar en familia con ingredientes económicos de La Cocha, cuidando la nutrición y el bolsillo.
                </p>
              </div>

              <div className="relative">
                <Search className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={recipeQuery}
                  onChange={(e) => setRecipeQuery(e.target.value)}
                  placeholder="Buscá por ingrediente o receta (ej: zapallo, lentejas, acelga, pollo, hígado, merienda)..."
                  className="w-full min-h-[54px] pl-12 pr-12 py-3 bg-slate-50 border-2 border-slate-300 rounded-2xl text-base text-slate-900 placeholder-slate-500 focus:outline-hidden focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-700"
                />
                {recipeQuery && (
                  <button
                    type="button"
                    onClick={() => setRecipeQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-slate-200 text-slate-700 hover:bg-slate-300 cursor-pointer"
                    aria-label="Limpiar búsqueda de recetas"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {recipeCategories.map((cat) => {
                  const isSelected = recipeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setRecipeCategory(cat)}
                      className={`px-3.5 py-2 min-h-[42px] rounded-xl border-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                          : 'bg-emerald-50 text-emerald-950 border-emerald-200 hover:bg-emerald-100'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredRecipes.length === 0 ? (
              <div className="bg-white p-8 rounded-3xl border-2 border-slate-200 text-center space-y-3">
                <p className="text-base font-bold text-slate-900">
                  No encontramos recetas con ese ingrediente.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setRecipeQuery('');
                    setRecipeCategory('Todas');
                  }}
                  className="px-5 py-3 min-h-[48px] bg-emerald-700 text-white rounded-2xl font-extrabold text-sm cursor-pointer"
                >
                  Ver las {healthyRecipesList.length} recetas
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRecipes.map((recipe, idx) => (
                  <button
                    key={recipe.id}
                    type="button"
                    onClick={() => onOpenRecipeModal(recipe)}
                    className="min-h-[245px] bg-white p-6 rounded-3xl border-2 border-emerald-300 hover:border-emerald-600 hover:bg-emerald-50/40 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4 group text-left"
                  >
                    <div className="space-y-2.5 w-full">
                      <div className="flex items-center justify-between gap-2 text-xs sm:text-sm text-slate-700">
                        <span className="font-extrabold text-emerald-800">
                          #{String(idx + 1).padStart(2, '0')} · {recipe.category}
                        </span>
                        <span className="font-bold shrink-0">{recipe.prepTime}</span>
                      </div>
                      <h4 className="text-lg sm:text-xl font-extrabold text-slate-950 group-hover:text-emerald-900 transition-colors leading-snug">
                        {recipe.title}
                      </h4>
                      <p className="text-sm text-slate-800 leading-relaxed text-justify">
                        {recipe.healthBenefits}
                      </p>
                      {recipe.nutritionTip && (
                        <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-950">
                          <strong className="font-extrabold block text-amber-900 mb-0.5">
                            Tip nutricional:
                          </strong>
                          <span className="text-justify block leading-snug">{recipe.nutritionTip}</span>
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-slate-200 flex items-center justify-between w-full text-sm sm:text-base">
                      <span className="font-bold text-slate-700">Costo: {recipe.costEstimate}</span>
                      <span className="text-emerald-800 font-extrabold group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                        Ver receta <ChevronRight className="w-5 h-5" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ===================================================================== */}
      {/* 3a. PREGUNTAS FRECUENTES DEL HOSPITAL (APARTADO SEPARADO)             */}
      {/* ===================================================================== */}
      {activeSubtab === 'faq-hospital' && (
        <div className="space-y-10 animate-fadeIn">
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-sky-800 block">
                  Tocá la pregunta que necesites consultar
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                  Preguntas Frecuentes del Hospital
                </h2>
                <p className="text-base text-slate-800 max-w-2xl text-justify leading-relaxed">
                  Respuestas directas sobre atención, documentación necesaria, análisis de laboratorio, vacunas, remedios gratis en el Hospital y derivaciones desde los CAPS.
                </p>
              </div>
              {onOpenPregunta && (
                <button
                  type="button"
                  onClick={onOpenPregunta}
                  className="px-5 py-3.5 min-h-[56px] bg-emerald-700 hover:bg-emerald-800 text-white text-sm sm:text-base font-extrabold rounded-2xl shadow-sm flex items-center justify-center gap-2.5 whitespace-nowrap cursor-pointer shrink-0"
                >
                  <MessageSquarePlus className="w-5 h-5" />
                  <span>Enviar una consulta al hospital</span>
                </button>
              )}
            </div>

            <div className="bg-white p-5 sm:p-6 rounded-3xl border-2 border-sky-200 shadow-xs space-y-4">
              <div className="relative">
                <Search className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={faqQuery}
                  onChange={(e) => setFaqQuery(e.target.value)}
                  placeholder="Escribí una palabra (ej: turnos, laboratorio, cardiología, DNI, Remediar, CAPS)..."
                  className="w-full min-h-[54px] pl-12 pr-12 py-3 text-base bg-slate-50 border-2 border-slate-300 rounded-2xl text-slate-900 placeholder-slate-500 focus:ring-4 focus:ring-sky-500/20 focus:border-sky-600 focus:bg-white focus:outline-none"
                />
                {faqQuery && (
                  <button
                    type="button"
                    onClick={() => setFaqQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-slate-200 text-slate-700 hover:bg-slate-300 cursor-pointer"
                    aria-label="Limpiar búsqueda"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                {faqCategories.map((cat) => {
                  const isSelected = faqCategory === cat;
                  const styleInfo = getPatientFaqStyle(cat);
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFaqCategory(cat)}
                      className={`px-4 py-3 min-h-[56px] rounded-2xl border-2 text-sm font-extrabold transition-all flex items-center gap-2.5 cursor-pointer text-left ${
                        isSelected ? styleInfo.activeBtn : styleInfo.idleBtn
                      }`}
                    >
                      <span className="shrink-0">{styleInfo.icon}</span>
                      <span className="leading-tight">{cat}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((faq, idx) => {
                  const isOpen = openFaqIds.includes(faq.id);
                  const styleInfo = getPatientFaqStyle(faq.category);
                  const formattedNum = String(idx + 1).padStart(2, '0');

                  return (
                    <CommunityFaqCard
                      key={faq.id}
                      numberLabel={formattedNum}
                      category={faq.category}
                      question={faq.question}
                      answer={faq.answer}
                      practicalHint={styleInfo.hint}
                      theme={styleInfo.theme}
                      icon={styleInfo.icon}
                      isOpen={isOpen}
                      onToggle={() => togglePatientFaq(faq.id)}
                    />
                  );
                })
              ) : (
                <div className="lg:col-span-2 p-8 bg-white rounded-3xl border-2 border-slate-200 text-center space-y-3">
                  <p className="text-base text-slate-700">
                    No encontramos preguntas con esa palabra. Probá otra búsqueda o tocá el botón para ver todas.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFaqQuery('');
                      setFaqCategory('Todas');
                    }}
                    className="px-5 py-3 min-h-[52px] bg-sky-700 text-white rounded-2xl font-bold text-base cursor-pointer"
                  >
                    Ver todas las preguntas
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Qué llevar y cómo prepararte para tus estudios */}
          <div id="turnos-estudios-panel" className="space-y-6 pt-6 border-t-2 border-slate-200">
            <div className="p-6 sm:p-7 bg-sky-50 border-2 border-sky-200 rounded-3xl space-y-4">
              <h3 className="text-xl font-extrabold text-sky-950">
                Qué llevar y cómo prepararte para tus estudios
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base text-slate-900">
                <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-sky-200">
                  <CheckCircle className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                  <span className="text-justify leading-relaxed">
                    <strong>Tu DNI (físico o del celular):</strong> Llevá tu documento en cada consulta. Si tenés una urgencia, te atienden igual aunque no lo tengas encima.
                  </span>
                </div>
                <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-sky-200">
                  <CheckCircle className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                  <span className="text-justify leading-relaxed">
                    <strong>Análisis de sangre (Laboratorio):</strong> Estar de 8 a 12 horas sin comer (podés tomar agua). Sacan sangre de Lun a Vie de <strong>07:00 a 09:30 hs</strong>. El test rápido de VIH no necesita ayuno.
                  </span>
                </div>
                <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-sky-200">
                  <CheckCircle className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                  <span className="text-justify leading-relaxed">
                    <strong>Niños y Bebés (Pediatría):</strong> Llevá siempre la Libreta de Salud y el carnet de vacunas.
                  </span>
                </div>
                <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-sky-200">
                  <CheckCircle className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                  <span className="text-justify leading-relaxed">
                    <strong>Corazón, Ginecología y Huesos:</strong> Llevá estudios o placas anteriores. Cardiología se anota los jueves en Mesa de Entrada y Ginecología los lunes en Obstetricia.
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-linear-to-r from-emerald-900 via-teal-900 to-sky-950 text-white p-6 rounded-3xl shadow-md border border-emerald-700 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                <HeartHandshake className="w-6 h-6 text-emerald-200" />
              </div>
              <div>
                <p className="text-base sm:text-lg font-extrabold text-white">
                  Para turnos o consultas acercate a Mesa de Entrada. ¡Estamos para ayudarte!
                </p>
                <p className="text-sm text-emerald-100 mt-0.5">
                  Hospital Dr. Mario Víctor Stivala · Av. San Martín s/n, La Cocha · Atención pública y gratuita.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 3b. SALUD SEXUAL Y REPRODUCTIVA (BOTÓN EXCLUSIVO UNIFICADO)           */}
      {/* ===================================================================== */}
      {activeSubtab === 'salud-sexual' && (
        <section id="salud-sexual-panel" className="space-y-8 animate-fadeIn">
          <div className="bg-linear-to-br from-emerald-900 via-teal-900 to-sky-950 text-white rounded-3xl p-6 sm:p-8 shadow-md border border-teal-800">
            <div className="space-y-5 max-w-4xl">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-200">
                Espacio Amigable, Gratuito y Confidencial · Hospital Stivala y 7 CAPS Rurales
              </p>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight text-balance">
                Salud Sexual y Reproductiva: Preguntá sin Miedo
              </h2>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="bg-white/15 rounded-2xl p-4 border border-white/20 flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-300 shrink-0 mt-0.5" />
                  <div className="text-left">
                    <span className="font-extrabold text-white text-sm sm:text-base block">100% Gratis</span>
                    <span className="text-emerald-100 text-xs sm:text-sm leading-snug block">En el Hospital y en los 7 CAPS</span>
                  </div>
                </div>
                <div className="bg-white/15 rounded-2xl p-4 border border-white/20 flex items-start gap-3">
                  <Lock className="w-6 h-6 text-sky-300 shrink-0 mt-0.5" />
                  <div className="text-left">
                    <span className="font-extrabold text-white text-sm sm:text-base block">Nadie se entera</span>
                    <span className="text-emerald-100 text-xs sm:text-sm leading-snug block">Secreto médico y trato respetuoso</span>
                  </div>
                </div>
                <div className="bg-white/15 rounded-2xl p-4 border border-white/20 flex items-start gap-3">
                  <HeartHandshake className="w-6 h-6 text-amber-300 shrink-0 mt-0.5" />
                  <div className="text-left">
                    <span className="font-extrabold text-white text-sm sm:text-base block">Desde los 13 años</span>
                    <span className="text-emerald-100 text-xs sm:text-sm leading-snug block">Podés consultar solo/a por tus derechos</span>
                  </div>
                </div>
                <div className="bg-white/15 rounded-2xl p-4 border border-white/20 flex items-start gap-3">
                  <Clock className="w-6 h-6 text-rose-300 shrink-0 mt-0.5" />
                  <div className="text-left">
                    <span className="font-extrabold text-white text-sm sm:text-base block">Guardia 24 hs</span>
                    <span className="text-emerald-100 text-xs sm:text-sm leading-snug block">Pastilla del día después sin turno</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border-2 border-emerald-200 p-5 sm:p-7 shadow-sm space-y-5">
            <div className="space-y-1.5">
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-emerald-800 block">
                Tocá una pregunta para ver la respuesta
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                Preguntas Frecuentes de Salud Sexual y Reproductiva ({preguntasFrecuentesSSR.length})
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed text-justify">
                Elegí un tema con los botones de colores o escribí una palabra (por ejemplo: <strong>chip, pastilla, preservativo, embarazo, PAP, VIH</strong>).
              </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={ssrFaqSearchQuery}
                  onChange={(e) => setSsrFaqSearchQuery(e.target.value)}
                  placeholder="Escribí tu duda acá (ej. chip, pastilla, atraso, test, edad)..."
                  className="w-full min-h-[54px] pl-12 pr-12 py-3 bg-slate-50 border-2 border-slate-300 rounded-2xl text-base text-slate-900 placeholder-slate-500 focus:outline-hidden focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
                />
                {ssrFaqSearchQuery && (
                  <button
                    type="button"
                    onClick={() => setSsrFaqSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-slate-200 text-slate-700 hover:bg-slate-300 cursor-pointer"
                    title="Borrar búsqueda"
                    aria-label="Borrar búsqueda"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setOpenSsrFaqIds(filteredSsrFaqs.map((f) => f.id))}
                  className="flex-1 sm:flex-initial px-4 py-3 min-h-[54px] text-sm font-bold text-emerald-950 bg-emerald-100 hover:bg-emerald-200 border-2 border-emerald-300 rounded-2xl transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <ChevronDown className="w-5 h-5" />
                  <span>Abrir todas</span>
                </button>
                <button
                  type="button"
                  onClick={() => setOpenSsrFaqIds([])}
                  className="flex-1 sm:flex-initial px-4 py-3 min-h-[54px] text-sm font-bold text-slate-800 hover:text-slate-950 bg-slate-100 hover:bg-slate-200 border-2 border-slate-300 rounded-2xl transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <ChevronUp className="w-5 h-5" />
                  <span>Cerrar todas</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-1">
              {ssrCategories.map((cat) => {
                const isSelected = selectedSsrCategory === cat;
                const count =
                  cat === 'Todas'
                    ? preguntasFrecuentesSSR.length
                    : preguntasFrecuentesSSR.filter((f) => f.categoria === cat).length;
                const styleInfo = getSsrThemeAndIcon(cat);

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedSsrCategory(cat)}
                    className={`px-4 py-3 min-h-[56px] rounded-2xl border-2 text-sm sm:text-base font-extrabold transition-all flex items-center justify-between gap-2.5 cursor-pointer text-left ${
                      isSelected ? styleInfo.activeBtn : styleInfo.idleBtn
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span className="shrink-0">{styleInfo.icon}</span>
                      <span className="truncate">{cat}</span>
                    </span>
                    <span
                      className={`text-xs sm:text-sm px-2.5 py-1 rounded-lg font-extrabold tabular-nums shrink-0 ${
                        isSelected ? 'bg-black/20 text-white' : 'bg-white text-slate-900 border border-black/10'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {filteredSsrFaqs.length === 0 ? (
            <div className="bg-white rounded-3xl border-2 border-slate-200 p-8 text-center space-y-4">
              <HelpCircle className="w-12 h-12 text-slate-600 mx-auto" />
              <h3 className="text-xl font-extrabold text-slate-950">
                No encontramos preguntas con esa palabra
              </h3>
              <button
                type="button"
                onClick={() => {
                  setSsrFaqSearchQuery('');
                  setSelectedSsrCategory('Todas');
                }}
                className="px-6 py-3.5 min-h-[56px] bg-emerald-700 text-white rounded-2xl text-base font-extrabold hover:bg-emerald-800 transition-colors cursor-pointer"
              >
                Ver todas las preguntas ({preguntasFrecuentesSSR.length})
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredSsrFaqs.map((faq) => {
                const isOpen = openSsrFaqIds.includes(faq.id);
                const formattedNum = faq.id < 10 ? `0${faq.id}` : `${faq.id}`;
                const styleInfo = getSsrThemeAndIcon(faq.categoria);

                return (
                  <CommunityFaqCard
                    key={faq.id}
                    numberLabel={formattedNum}
                    category={faq.categoria}
                    question={faq.pregunta}
                    answer={faq.respuesta}
                    isHighlighted={faq.destacada}
                    highlightLabel="Muy consultada"
                    practicalHint={styleInfo.hint}
                    theme={styleInfo.theme}
                    icon={styleInfo.icon}
                    isOpen={isOpen}
                    onToggle={() =>
                      setOpenSsrFaqIds((prev) =>
                        prev.includes(faq.id)
                          ? prev.filter((item) => item !== faq.id)
                          : [...prev, faq.id]
                      )
                    }
                  />
                );
              })}
            </div>
          )}

          {/* Programas 05 (PAP) y 09 (Testeo Rápido) con Drive */}
          <div className="space-y-4 pt-2">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                Controles y Estudios Gratuitos (PAP y Testeo Rápido VIH / Sífilis)
              </h3>
              <p className="text-sm sm:text-base text-slate-700 text-justify">
                Tocá para desplegar horarios, enlace al calendario de PAP en Google Drive y fotos comunitarias de prevención y testeo rápido.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {programsSaludSexual.map((program) => (
                <OfficialProgramCard
                  key={program.id}
                  program={program}
                  isExpanded={activeSsrProgramId === program.id}
                  onToggleExpand={() =>
                    setActiveSsrProgramId((prev) => (prev === program.id ? null : program.id))
                  }
                />
              ))}
            </div>
          </div>

          {/* Consejería e IVE/ILE */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-emerald-50/70 p-6 rounded-3xl border-2 border-emerald-300 shadow-xs space-y-3">
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-emerald-900 block">
                Escucha Activa y Métodos Gratis
              </span>
              <h3 className="text-xl font-extrabold text-slate-950">
                Consejería en Salud Sexual y Anticoncepción
              </h3>
              <p className="text-base text-slate-800 leading-relaxed text-justify">
                Te ayudamos a elegir el método anticonceptivo gratis que mejor se adapte a vos (chip en el brazo, DIU, inyecciones, pastillas o preservativos). Nadie cuenta tu consulta y podés acercarte desde los 13 años.
              </p>
              <div className="p-3.5 bg-white rounded-2xl border border-emerald-200 text-sm font-bold text-emerald-950 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-emerald-700 shrink-0" />
                <span>Dónde ir: Consultorio de Obstetricia · Lun a Vie 07:00 a 19:00 hs</span>
              </div>
            </div>

            <div className="bg-indigo-50/70 p-6 rounded-3xl border-2 border-indigo-300 shadow-xs space-y-3">
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-indigo-900 block">
                Derecho Garantizado por Ley 27.610
              </span>
              <h3 className="text-xl font-extrabold text-slate-950">
                Acompañamiento e Información sobre IVE / ILE
              </h3>
              <p className="text-base text-slate-800 leading-relaxed text-justify">
                Si cursás un embarazo y necesitás orientación sobre la Interrupción Voluntaria o Legal del Embarazo, el equipo te atiende con respeto, trato digno, reserva total y sin juzgamientos, o gestiona tu derivación segura al Hospital de Concepción.
              </p>
              <div className="p-3.5 bg-white rounded-2xl border border-indigo-200 text-sm font-bold text-indigo-950 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-indigo-700 shrink-0" />
                <span>Dónde ir: Consultorio de Obstetricia, Medicina General o tu CAPS</span>
              </div>
            </div>
          </div>

          {/* Banner Atención Inmediata SSR */}
          <div className="bg-emerald-800 border-2 border-emerald-900 rounded-3xl p-6 sm:p-7 text-white space-y-4 shadow-md">
            <div className="flex items-center gap-3.5 border-b border-white/20 pb-4">
              <div className="w-12 h-12 rounded-2xl bg-white text-emerald-800 flex items-center justify-center shrink-0">
                <HeartHandshake className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-white">
                  ¿Tenés dudas o necesitás un método hoy mismo?
                </h3>
                <p className="text-sm sm:text-base text-emerald-100">
                  Te esperamos con total reserva, calidez y sin trámites complejos · Atención 100% Gratuita.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
              <div className="p-4 bg-white text-slate-900 rounded-2xl space-y-1.5">
                <strong className="block text-base font-extrabold text-emerald-950">
                  Consultorio de Obstetricia y Ginecología
                </strong>
                <span className="text-sm sm:text-base text-slate-800 text-justify leading-relaxed block">
                  Lunes a Viernes de <strong>07:00 a 19:00 hs</strong>. Colocación de chip, DIU, entrega de pastillas y control de PAP.
                </span>
              </div>
              <div className="p-4 bg-white text-slate-900 rounded-2xl space-y-1.5">
                <strong className="block text-base font-extrabold text-rose-900">
                  Guardia Médica 24 Horas
                </strong>
                <span className="text-sm sm:text-base text-slate-800 text-justify leading-relaxed block">
                  Pastilla de emergencia (&ldquo;del día después&rdquo;) gratis todos los días a cualquier hora, sin turno previo.
                </span>
              </div>
              <div className="p-4 bg-white text-slate-900 rounded-2xl space-y-1.5">
                <strong className="block text-base font-extrabold text-sky-950">
                  Preservativos Gratis
                </strong>
                <span className="text-sm sm:text-base text-slate-800 text-justify leading-relaxed block">
                  Retiralos libremente en la entrada del Hospital, en los baños y en los 7 CAPS de La Cocha.
                </span>
              </div>
            </div>
          </div>

          {/* Métodos Anticonceptivos Desplegables */}
          <div>
            <button
              type="button"
              onClick={() => setShowMethodsCatalog(!showMethodsCatalog)}
              className="w-full min-h-[64px] py-4 px-5 bg-sky-50 hover:bg-sky-100 text-sky-950 font-extrabold text-sm sm:text-base rounded-2xl flex items-center justify-between gap-3 transition-colors cursor-pointer border-2 border-sky-300"
            >
              <div className="flex items-center gap-3 text-left">
                <Pill className="w-6 h-6 text-sky-700 shrink-0" />
                <span>
                  {showMethodsCatalog
                    ? 'Ocultar lista de métodos anticonceptivos disponibles'
                    : 'Ver todos los métodos anticonceptivos gratis del hospital (DIU, Chip, Inyectables, Pastillas, Preservativo)'}
                </span>
              </div>
              <ChevronDown
                className={`w-6 h-6 shrink-0 transition-transform ${showMethodsCatalog ? 'rotate-180' : ''}`}
              />
            </button>

            {showMethodsCatalog && (
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-fadeIn">
                {contraceptiveMethodsList.map((method) => (
                  <div
                    key={method.id}
                    className="bg-white p-5 rounded-2xl border-2 border-slate-200 shadow-xs flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="font-bold text-sky-800">{method.type}</span>
                        <span className="font-extrabold text-emerald-700">100% Gratis</span>
                      </div>
                      <h4 className="text-lg font-extrabold text-slate-950">{method.name}</h4>
                      <p className="text-sm sm:text-base text-slate-800 leading-relaxed text-justify">
                        {method.description}
                      </p>

                      <div className="pt-2 space-y-1 text-sm text-slate-800">
                        <div>
                          <strong>Cuánto dura:</strong> {method.duration}
                        </div>
                        <div>
                          <strong>Efectividad:</strong> {method.effectiveness}
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 text-sm text-slate-800">
                      <span className="font-extrabold text-slate-950 block mb-1">Cómo pedirlo:</span>
                      <span className="leading-relaxed block text-justify">{method.howToAccess}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};

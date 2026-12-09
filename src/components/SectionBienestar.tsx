import React, { useState, useEffect } from 'react';
import {
  Heart,
  Radio,
  Clock,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Search,
  HelpCircle,
  Lock,
  X,
  CheckCircle2,
  HeartHandshake,
  MapPin,
  LayoutGrid,
  Pill,
  ShieldCheck,
  Calendar,
} from 'lucide-react';
import {
  officialProgramsCatalog,
  contraceptiveMethodsList,
  preguntasFrecuentesSSR,
} from '../data/hospitalData';
import { OfficialProgramCard } from './OfficialProgramCard';
import { CommunityFaqCard, FaqColorTheme } from './CommunityFaqCard';
import { InstagramComunidadCard } from './InstagramComunidadCard';

interface SectionBienestarProps {
  initialSubtab?: string;
  initialProgramId?: string | null;
}

const normalizeProgramSubtab = (subtab?: string): string => {
  if (subtab === 'salud-sexual' || subtab === 'comunicacion-comunitaria') {
    return subtab;
  }
  return 'todos-programas';
};

export const SectionBienestar: React.FC<SectionBienestarProps> = ({
  initialSubtab = 'todos-programas',
  initialProgramId = null,
}) => {
  const [activeSubtab, setActiveSubtab] = useState<string>(() =>
    normalizeProgramSubtab(initialSubtab)
  );

  // Estado para controlar qué programa está abierto/activo
  const [activeProgramId, setActiveProgramId] = useState<string | null>(initialProgramId);

  // State for Salud Sexual FAQ
  const [openFaqIds, setOpenFaqIds] = useState<number[]>([1]);
  const [faqSearchQuery, setFaqSearchQuery] = useState<string>('');
  const [selectedFaqCategory, setSelectedFaqCategory] = useState<string>('Todas');
  const [showMethodsCatalog, setShowMethodsCatalog] = useState<boolean>(false);

  useEffect(() => {
    setActiveSubtab(normalizeProgramSubtab(initialSubtab));
  }, [initialSubtab]);

  useEffect(() => {
    if (initialProgramId) {
      setActiveProgramId(initialProgramId);
      setTimeout(() => {
        const el = document.getElementById(initialProgramId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
    }
  }, [initialProgramId]);

  const subtabs = [
    { id: 'todos-programas', label: 'Programas Oficiales', icon: <LayoutGrid className="w-4 h-4" /> },
    { id: 'salud-sexual', label: 'Salud Sexual y Reproductiva', icon: <Heart className="w-4 h-4" /> },
    { id: 'comunicacion-comunitaria', label: 'Comunicación Comunitaria', icon: <Radio className="w-4 h-4" /> },
  ];

  const toggleActiveProgram = (id: string) => {
    setActiveProgramId((prev) => (prev === id ? null : id));
  };

  const programsSaludSexual = officialProgramsCatalog.filter((p) => p.subtabTarget === 'salud-sexual');
  const programsComunicacion = officialProgramsCatalog.filter(
    (p) => p.subtabTarget === 'comunicacion-comunitaria'
  );

  return (
    <div className="space-y-8">
      {/* Subtab Segmented Control */}
      <div className="border-b border-slate-200">
        <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto pb-px no-scrollbar">
          {subtabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSubtab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer ${
                activeSubtab === tab.id
                  ? 'border-emerald-700 text-emerald-800'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              <span className={activeSubtab === tab.id ? 'text-emerald-700' : 'text-slate-600'}>
                {tab.icon}
              </span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Subtab 1: Los 9 Programas Oficiales (Botones Interactivos Grandes y de Colores) */}
      {activeSubtab === 'todos-programas' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Header Banner */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-emerald-200 shadow-xs space-y-3">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-2 max-w-4xl">
                <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-emerald-800 block">
                  Espacio Comunitario y Preventivo · 100% Gratuito para Vecinos
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                  Programas y Prevención: Tocá un Botón para Ver Info y Fotos
                </h2>
                <p className="text-base text-slate-700 leading-relaxed text-left">
                  Elegí cualquiera de los 9 programas del Hospital Dr. Mario V. Stivala para ver sus días, horarios, información oficial completa y galería fotográfica en Google Drive.
                </p>
              </div>

              {activeProgramId && (
                <button
                  type="button"
                  onClick={() => setActiveProgramId(null)}
                  className="px-4 py-3 min-h-[48px] text-sm font-bold text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-2xl transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer shrink-0"
                >
                  <ChevronUp className="w-4 h-4" />
                  <span>Cerrar programa abierto</span>
                </button>
              )}
            </div>
          </div>

          {/* 9 Big Colorful Interactive Program Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {officialProgramsCatalog.map((program) => (
              <OfficialProgramCard
                key={program.id}
                program={program}
                isExpanded={activeProgramId === program.id}
                onToggleExpand={() => toggleActiveProgram(program.id)}
                spanFullWhenExpanded={true}
              />
            ))}
          </div>
        </div>
      )}

      {/* Subtab: Salud Sexual y Reproductiva (Diseño Didáctico y Accesible) */}
      {activeSubtab === 'salud-sexual' && (() => {
        const faqCategories = [
          'Todas',
          'Anticonceptivos',
          'Derechos y Adolescencia',
          'Infecciones (ITS) y Prevención',
          'Mitos y Dudas',
          'Cuidado, Higiene y Placer',
        ];

        const filteredFaqs = preguntasFrecuentesSSR.filter((item) => {
          const matchesCategory =
            selectedFaqCategory === 'Todas' || item.categoria === selectedFaqCategory;
          const q = faqSearchQuery.toLowerCase().trim();
          if (!q) return matchesCategory;
          const matchesText =
            item.pregunta.toLowerCase().includes(q) ||
            item.respuesta.toLowerCase().includes(q) ||
            item.categoria.toLowerCase().includes(q) ||
            item.tags.some((tag) => tag.toLowerCase().includes(q));
          return matchesCategory && matchesText;
        });

        const toggleFaq = (id: number) => {
          setOpenFaqIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
          );
        };

        const expandAllFaqs = () => {
          setOpenFaqIds(filteredFaqs.map((f) => f.id));
        };

        const collapseAllFaqs = () => {
          setOpenFaqIds([]);
        };

        const getFaqThemeAndIcon = (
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

        return (
          <div className="space-y-8 animate-fadeIn">
            {/* Header amigable y claro para la comunidad */}
            <div className="bg-linear-to-br from-emerald-900 via-teal-900 to-sky-950 text-white rounded-3xl p-6 sm:p-8 shadow-md border border-teal-800">
              <div className="space-y-5 max-w-4xl">
                <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-200">
                  Espacio Amigable, Gratuito y Confidencial · Hospital Stivala y 7 CAPS Rurales
                </p>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight text-balance">
                  Salud Sexual y Cuidado del Cuerpo: Preguntá sin Miedo
                </h2>

                <p className="text-base sm:text-lg text-emerald-50 leading-relaxed text-left">
                  Acá encontrás respuestas simples y verdaderas sobre anticonceptivos gratis (pastillas, chip, DIU, preservativos), controles de PAP, test rápido de VIH y Sífilis, tus derechos desde los 13 años y atención ante un embarazo. Nadie te va a juzgar y todo es reservado.
                </p>

                {/* Quick practical guarantees strip (big readable blocks) */}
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

            {/* Search & Big Colorful Category Buttons for Interactive FAQ */}
            <div className="bg-white rounded-3xl border-2 border-emerald-200 p-5 sm:p-7 shadow-sm space-y-5">
              <div className="space-y-1.5">
                <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-emerald-800 block">
                  Tocá una pregunta para ver la respuesta
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                  Preguntas Frecuentes de Salud Sexual y Reproductiva ({preguntasFrecuentesSSR.length})
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed text-left">
                  Elegí un tema con los botones de colores o escribí una palabra (por ejemplo: <strong>chip, pastilla, preservativo, embarazo, PAP, VIH</strong>).
                </p>
              </div>

              {/* Search & Expand/Collapse controls */}
              <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
                <div className="relative flex-1">
                  <Search className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={faqSearchQuery}
                    onChange={(e) => setFaqSearchQuery(e.target.value)}
                    placeholder="Escribí tu duda acá (ej. chip, pastilla, atraso, test, edad)..."
                    className="w-full min-h-[54px] pl-12 pr-12 py-3 bg-slate-50 border-2 border-slate-300 rounded-2xl text-base text-slate-900 placeholder-slate-500 focus:outline-hidden focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
                  />
                  {faqSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setFaqSearchQuery('')}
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
                    onClick={expandAllFaqs}
                    className="flex-1 sm:flex-initial px-4 py-3 min-h-[54px] text-sm font-bold text-emerald-950 bg-emerald-100 hover:bg-emerald-200 border-2 border-emerald-300 rounded-2xl transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <ChevronDown className="w-5 h-5" />
                    <span>Abrir todas</span>
                  </button>
                  <button
                    type="button"
                    onClick={collapseAllFaqs}
                    className="flex-1 sm:flex-initial px-4 py-3 min-h-[54px] text-sm font-bold text-slate-800 hover:text-slate-950 bg-slate-100 hover:bg-slate-200 border-2 border-slate-300 rounded-2xl transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <ChevronUp className="w-5 h-5" />
                    <span>Cerrar todas</span>
                  </button>
                </div>
              </div>

              {/* Big Touch-Friendly Colorful Category Filter Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-1">
                {faqCategories.map((cat) => {
                  const isSelected = selectedFaqCategory === cat;
                  const count =
                    cat === 'Todas'
                      ? preguntasFrecuentesSSR.length
                      : preguntasFrecuentesSSR.filter((f) => f.categoria === cat).length;
                  const styleInfo = getFaqThemeAndIcon(cat);

                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedFaqCategory(cat)}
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

              <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-700 pt-2 border-t border-slate-200">
                <span>
                  Mostrando <strong className="text-slate-950">{filteredFaqs.length}</strong> de{' '}
                  {preguntasFrecuentesSSR.length} preguntas
                </span>
                {(faqSearchQuery || selectedFaqCategory !== 'Todas') && (
                  <button
                    type="button"
                    onClick={() => {
                      setFaqSearchQuery('');
                      setSelectedFaqCategory('Todas');
                    }}
                    className="px-3.5 py-2 min-h-[40px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-sm cursor-pointer"
                  >
                    Ver todas las preguntas
                  </button>
                )}
              </div>
            </div>

            {/* Big Colorful Interactive Question Buttons */}
            {filteredFaqs.length === 0 ? (
              <div className="bg-white rounded-3xl border-2 border-slate-200 p-8 text-center space-y-4">
                <HelpCircle className="w-12 h-12 text-slate-500 mx-auto" />
                <h3 className="text-xl font-extrabold text-slate-900">
                  No encontramos preguntas con esa palabra
                </h3>
                <p className="text-base text-slate-700 max-w-lg mx-auto text-center leading-relaxed">
                  Probá con palabras simples como &ldquo;chip&quot;, &ldquo;pastilla&quot;, &ldquo;pap&quot;, &ldquo;ive&quot;, &ldquo;vih&quot; o tocá el botón de abajo para volver a ver todas.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFaqSearchQuery('');
                    setSelectedFaqCategory('Todas');
                  }}
                  className="px-6 py-3.5 min-h-[56px] bg-emerald-700 text-white rounded-2xl text-base font-extrabold hover:bg-emerald-800 transition-colors cursor-pointer"
                >
                  Ver todas las preguntas ({preguntasFrecuentesSSR.length})
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {filteredFaqs.map((faq) => {
                  const isOpen = openFaqIds.includes(faq.id);
                  const formattedNum = faq.id < 10 ? `0${faq.id}` : `${faq.id}`;
                  const styleInfo = getFaqThemeAndIcon(faq.categoria);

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
                      onToggle={() => toggleFaq(faq.id)}
                    />
                  );
                })}
              </div>
            )}

            {/* Official Programs 05 (PAP) and 09 (Sífilis y VIH) with Drive Galleries */}
            <div className="space-y-5 pt-2">
              <div className="space-y-1">
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                  Controles y Estudios Gratuitos (PAP y Testeo Rápido)
                </h3>
                <p className="text-base text-slate-700 text-left">
                  Conocé los horarios, días de atención y fotos de estos dos programas que funcionan en el hospital y en los CAPS.
                </p>
              </div>
              {programsSaludSexual.map((program) => (
                <OfficialProgramCard
                  key={program.id}
                  program={program}
                  isExpanded={activeProgramId === program.id}
                  onToggleExpand={() => toggleActiveProgram(program.id)}
                />
              ))}
            </div>

            {/* Ejes Asistenciales: Consejería e IVE/ILE (Lenguaje claro para vecinos) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-emerald-50/70 p-6 rounded-3xl border-2 border-emerald-300 shadow-xs space-y-3">
                <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-emerald-900 block">
                  Escucha Activa y Métodos Gratis
                </span>
                <h3 className="text-xl font-extrabold text-slate-950">
                  Consejería en Salud Sexual y Anticoncepción
                </h3>
                <p className="text-base text-slate-800 leading-relaxed text-left">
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
                <p className="text-base text-slate-800 leading-relaxed text-left">
                  Si cursás un embarazo y necesitás orientación sobre la Interrupción Voluntaria o Legal del Embarazo, el equipo te atiende con respeto, trato digno, reserva total y sin juzgamientos, o gestiona tu derivación segura al Hospital de Concepción.
                </p>
                <div className="p-3.5 bg-white rounded-2xl border border-indigo-200 text-sm font-bold text-indigo-950 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-indigo-700 shrink-0" />
                  <span>Dónde ir: Consultorio de Obstetricia, Medicina General o tu CAPS</span>
                </div>
              </div>
            </div>

            {/* Assistance Card */}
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
                  <span className="text-sm sm:text-base text-slate-800 text-left leading-relaxed block">
                    Lunes a Viernes de <strong>07:00 a 19:00 hs</strong>. Colocación de chip, DIU, entrega de pastillas y control de PAP.
                  </span>
                </div>
                <div className="p-4 bg-white text-slate-900 rounded-2xl space-y-1.5">
                  <strong className="block text-base font-extrabold text-rose-900">
                    Guardia Médica 24 Horas
                  </strong>
                  <span className="text-sm sm:text-base text-slate-800 text-left leading-relaxed block">
                    Pastilla de emergencia (&ldquo;del día después&rdquo;) gratis todos los días a cualquier hora, sin turno previo.
                  </span>
                </div>
                <div className="p-4 bg-white text-slate-900 rounded-2xl space-y-1.5">
                  <strong className="block text-base font-extrabold text-sky-950">
                    Preservativos Gratis
                  </strong>
                  <span className="text-sm sm:text-base text-slate-800 text-left leading-relaxed block">
                    Retiralos libremente en la entrada del Hospital, en los baños y en los 7 CAPS de La Cocha.
                  </span>
                </div>
              </div>
            </div>

            {/* Toggleable Contraceptive Methods Catalog */}
            <div className="pt-2">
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
                        <p className="text-sm sm:text-base text-slate-800 leading-relaxed text-left">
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
                        <span className="leading-relaxed block text-left">{method.howToAccess}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })()}


      {/* Subtab: Comunicación Comunitaria */}
      {activeSubtab === 'comunicacion-comunitaria' && (
        <div className="space-y-6 animate-fadeIn">
          <InstagramComunidadCard />

          {programsComunicacion.map((program) => (
            <OfficialProgramCard
              key={program.id}
              program={program}
              isExpanded={true}
              onToggleExpand={() => {}}
            />
          ))}
        </div>
      )}
    </div>
  );
};

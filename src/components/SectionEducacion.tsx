import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Users,
  Microscope,
  MapPin,
  CheckCircle,
  Award,
  Sparkles,
  Heart,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
  CalendarCheck,
  ClipboardList,
  BarChart3,
  BookOpenCheck,
  ArrowRight,
} from 'lucide-react';
import { RuralInternshipProject } from '../data/hospitalData';
import { DrivePhotoCarousel } from './DrivePhotoCarousel';
import { InvestigationA4Viewer } from './InvestigationA4Viewer';

export type InstitucionalSubtab = 'sede-guia-pfo' | 'nucleos-conceptuales-practicos';

interface SectionEducacionProps {
  initialSubtab?: string;
  onOpenProjectModal: (project: RuralInternshipProject) => void;
  onNavigateToProgramas: () => void;
}

const normalizeInstitucionalSubtab = (subtab?: string): InstitucionalSubtab => {
  if (subtab === 'nucleos-conceptuales-practicos' || subtab === 'nucleos') {
    return 'nucleos-conceptuales-practicos';
  }
  return 'sede-guia-pfo';
};

export const SectionEducacion: React.FC<SectionEducacionProps> = ({
  initialSubtab = 'sede-guia-pfo',
  onNavigateToProgramas,
}) => {
  const [activeSubtab, setActiveSubtab] = useState<InstitucionalSubtab>(() =>
    normalizeInstitucionalSubtab(initialSubtab)
  );

  useEffect(() => {
    setActiveSubtab(normalizeInstitucionalSubtab(initialSubtab));
    if (initialSubtab === 'rotantes') {
      setTimeout(() => {
        const el = document.getElementById('rotantes-panel');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [initialSubtab]);

  const subtabs: Array<{
    id: InstitucionalSubtab;
    label: string;
    subtitle: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'sede-guia-pfo',
      label: 'Sede Formativa PFO y Guía para el Pasante',
      subtitle: 'Rotación rural UNT, alojamiento, ateneos y extensión',
      icon: <GraduationCap className="w-5 h-5" />,
    },
    {
      id: 'nucleos-conceptuales-practicos',
      label: 'Núcleos Conceptuales y Prácticos',
      subtitle: 'Los 4 núcleos conceptuales y 5 de prácticas',
      icon: <ClipboardList className="w-5 h-5" />,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Los 2 Apartados Principales del Módulo 3 */}
      <div
        role="tablist"
        aria-label="Apartados de Docencia e Investigación UNT"
        className="grid grid-cols-1 md:grid-cols-2 gap-3.5"
      >
        {subtabs.map((tab) => {
          const isSelected = activeSubtab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveSubtab(tab.id)}
              className={`min-h-[72px] p-4 rounded-2xl border-2 text-left flex items-center gap-3.5 transition-all cursor-pointer ${
                isSelected
                  ? 'bg-amber-700 border-amber-800 text-white shadow-md'
                  : 'bg-amber-50 border-amber-200 text-amber-950 hover:bg-amber-100'
              }`}
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                  isSelected ? 'bg-white text-amber-800' : 'bg-amber-700 text-white'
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
                    isSelected ? 'text-amber-50' : 'text-amber-950'
                  }`}
                >
                  {tab.subtitle}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* =================================================================== */}
      {/* APARTADO 1: SEDE FORMATIVA PFO Y GUÍA PARA EL ESTUDIANTE PASANTE    */}
      {/* =================================================================== */}
      {activeSubtab === 'sede-guia-pfo' && (
        <div className="space-y-10 animate-fadeIn">
          {/* Hero Banner */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-900 bg-amber-50 px-3 py-1 rounded-md border border-amber-200">
                <span>Facultad de Medicina · UNT</span>
                <span>·</span>
                <span>Práctica Final Obligatoria (PFO)</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Sede Formativa PFO – UNT y Guía del Estudiante Pasante
              </h2>
              <p className="text-base text-slate-800 leading-relaxed text-justify">
                El Hospital Dr. Mario V. Stivala es una de las sedes formativas más prestigiosas y queridas de la <strong>Universidad Nacional de Tucumán</strong>. Aquí los estudiantes del último año de la carrera de Medicina realizan su rotación rural obligatoria, viviendo una inmersión comunitaria profunda.
              </p>
              <p className="text-sm text-slate-800 leading-relaxed text-justify">
                A lo largo de su estadía en La Cocha, los pasantes no solo se capacitan en guardias de emergencia y consultorios clínicos, sino que recorren a caballo, en móvil sanitario o a pie los parajes más recónditos para llevar salud a donde nadie más llega.
              </p>

              <div className="pt-2 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-700 uppercase font-bold text-[10px] block">Convenio Docente</span>
                  <span className="text-sm font-extrabold text-slate-950 block mt-0.5">+25 Años</span>
                  <span className="text-slate-700 font-medium">Formando médicos</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-700 uppercase font-bold text-[10px] block">Cohortes por Año</span>
                  <span className="text-sm font-extrabold text-slate-950 block mt-0.5">Rotación Continua</span>
                  <span className="text-slate-700 font-medium">Supervisión médica</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 col-span-2 sm:col-span-1">
                  <span className="text-slate-700 uppercase font-bold text-[10px] block">Contacto Docente</span>
                  <span className="text-xs font-extrabold text-amber-950 block mt-0.5 truncate">pasantia.hospitalmariovstivala</span>
                  <span className="text-slate-700 font-medium">@gmail.com</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <DrivePhotoCarousel />
            </div>
          </div>

          {/* Guía práctica para el futuro pasante */}
          <section className="space-y-5 pt-2 border-t border-slate-200">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                Guía Práctica para el Estudiante Pasante
              </h3>
              <p className="text-sm text-slate-800 mt-1 text-justify">
                Requisitos académicos, alojamiento estudiantil, traslados a CAPS rurales y correo de coordinación docente para organizar el inicio de rotación en La Cocha.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-600" />
                  <span>Requisitos Académicos Previos</span>
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-justify">Estar inscripto y habilitado en la Práctica Final Obligatoria (PFO) por la Facultad de Medicina de la UNT.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-justify">Seguro de mala praxis estudiantil y carnet de vacunas completo (Hepatitis B y antitetánica).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-justify">Presentar nota de asignación emitida por la cátedra al momento del arribo al hospital.</span>
                  </li>
                </ul>
              </div>

              <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-amber-600" />
                  <span>Alojamiento y Logística</span>
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-justify"><strong>Residencia para médicos pasantes:</strong> El hospital y el municipio disponen de alojamiento amoblado con cocina, wi-fi y baño para los estudiantes durante su rotación.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-justify"><strong>Traslados a CAPS:</strong> La movilidad a los parajes rurales se realiza en los vehículos oficiales y ambulancias del Área Operativa.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-justify"><strong>Indumentaria recomendada:</strong> Ambos médicos, guardapolvo blanco, calzado cómodo para terreno rural y estetoscopio propio.</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Investigación y Extensión Comunitaria UNT */}
          <section className="space-y-8 pt-6 border-t border-slate-200">
            {/* Apartado Principal: Investigación (Trabajos Epidemiológicos en Formato A4 Vertical) */}
            <div
              id="investigacion-panel"
              className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-900">
                      <Microscope className="w-4 h-4 shrink-0" />
                      <span>Pasantía Rural UNT · Área Operativa La Cocha</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                      Investigación
                    </h3>
                  </div>

                  <div className="space-y-3 text-sm sm:text-base text-slate-800 leading-relaxed text-justify">
                    <p>
                      Este apartado reúne los{' '}
                      <strong className="text-slate-950">
                        trabajos epidemiológicos realizados en la zona
                      </strong>{' '}
                      por los equipos de salud y las cohortes de la Pasantía Rural (PFO – UNT) en
                      el Hospital Dr. Mario V. Stivala, sus 7 CAPS y los parajes rurales del Área
                      Operativa La Cocha.
                    </p>
                    <p>
                      Cada estudio está orientado a{' '}
                      <strong className="text-slate-950">
                        conocer la situación de salud de la población
                      </strong>
                      , detectar necesidades y problemas sanitarios frecuentes en terreno,{' '}
                      <strong className="text-slate-950">
                        orientar acciones preventivas y asistenciales
                      </strong>{' '}
                      con criterio territorial, y{' '}
                      <strong className="text-slate-950">
                        devolver los resultados de manera clara a la comunidad y al equipo de salud
                      </strong>
                      .
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-200 space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      Propósito y Alcance Territorial
                    </h4>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-slate-800">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <span className="text-justify">
                          <strong>Diagnóstico epidemiológico local:</strong> Relevamiento de
                          enfermedades prevalentes, cobertura de vacunación y determinantes
                          sociales en La Cocha y parajes vecinos.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <span className="text-justify">
                          <strong>Orientación preventiva:</strong> Información aplicada para
                          planificar operativos sanitarios, charlas escolares y controles en los 7
                          CAPS.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <span className="text-justify">
                          <strong>Devolución comunitaria:</strong> Presentación abierta de láminas
                          y resultados para vecinos, instituciones educativas y personal del hospital.
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <InvestigationA4Viewer />
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* APARTADO 2: NÚCLEOS CONCEPTUALES Y PRÁCTICOS (4 + 5)                */}
      {/* =================================================================== */}
      {activeSubtab === 'nucleos-conceptuales-practicos' && (
        <div className="space-y-10 animate-fadeIn">
          {/* Los 4 Núcleos Conceptuales */}
          <section className="space-y-5">
            <div className="bg-white p-6 sm:p-7 rounded-2xl border border-sky-200 shadow-xs flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold bg-sky-100 text-sky-800 border border-sky-200 mb-2">
                  <Heart className="w-3.5 h-3.5 text-sky-600" />
                  <span>Marco Teórico y Pedagógico · PFO UNT</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Los 4 Núcleos Conceptuales
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-sky-900 font-medium max-w-md text-justify sm:text-right">
                Pilares fundamentales que sustentan la formación médica integral y humanista en la Pasantía Rural de La Cocha.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-6 bg-gradient-to-br from-white to-sky-50/70 rounded-2xl border-2 border-sky-200/90 shadow-xs hover:shadow-md transition-all">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="w-9 h-9 rounded-xl bg-sky-700 text-white font-bold text-sm flex items-center justify-center shadow-xs">1</span>
                    <span className="p-2 bg-sky-100 text-sky-700 rounded-lg"><HeartHandshake className="w-5 h-5" /></span>
                  </div>
                  <h3 className="text-lg font-extrabold text-sky-950">1. Salud Familiar</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                    Entendemos a la familia como el núcleo principal donde ocurre el proceso de salud y enfermedad. Las costumbres, los hábitos y el apoyo emocional nacen en el hogar. Por eso, brindamos una atención que no solo ve al paciente de forma aislada, sino que comprende su entorno familiar para acompañarlo mejor, especialmente en enfermedades crónicas.
                  </p>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-br from-white to-sky-50/70 rounded-2xl border-2 border-sky-200/90 shadow-xs hover:shadow-md transition-all">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="w-9 h-9 rounded-xl bg-sky-700 text-white font-bold text-sm flex items-center justify-center shadow-xs">2</span>
                    <span className="p-2 bg-sky-100 text-sky-700 rounded-lg"><Users className="w-5 h-5" /></span>
                  </div>
                  <h3 className="text-lg font-extrabold text-sky-950">2. Salud Comunitaria</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                    La medicina no solo se hace dentro del consultorio, sino saliendo al encuentro de los vecinos. Trabajamos junto a la comunidad para identificar necesidades, priorizar los problemas de salud del pueblo y organizar planes de prevención. Esto nos permite aprender interactuando directamente con la realidad social.
                  </p>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-br from-white to-sky-50/70 rounded-2xl border-2 border-sky-200/90 shadow-xs hover:shadow-md transition-all">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="w-9 h-9 rounded-xl bg-sky-700 text-white font-bold text-sm flex items-center justify-center shadow-xs">3</span>
                    <span className="p-2 bg-sky-100 text-sky-700 rounded-lg"><Sparkles className="w-5 h-5" /></span>
                  </div>
                  <h3 className="text-lg font-extrabold text-sky-950">3. Salutogénesis (Enfoque en los &ldquo;activos de salud&rdquo;)</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                    En lugar de enfocarnos únicamente en las enfermedades y los problemas, este modelo busca descubrir y potenciar las fortalezas que ya tiene la comunidad y las personas (como el apoyo social, la cultura, la resiliencia y los recursos locales) para promover una vida saludable y hacer frente al estrés diario.
                  </p>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-br from-white to-sky-50/70 rounded-2xl border-2 border-sky-200/90 shadow-xs hover:shadow-md transition-all">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="w-9 h-9 rounded-xl bg-sky-700 text-white font-bold text-sm flex items-center justify-center shadow-xs">4</span>
                    <span className="p-2 bg-sky-100 text-sky-700 rounded-lg"><ShieldCheck className="w-5 h-5" /></span>
                  </div>
                  <h3 className="text-lg font-extrabold text-sky-950">4. Valores y Ética Médica</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                    Formarse como profesionales implica mucho más que acumular conocimientos teóricos. Creemos que un buen médico se construye a través del respeto, el diálogo, la empatía y el compromiso humano con los pacientes, aprendiendo de las experiencias cotidianas y manteniendo siempre una actitud ética y solidaria.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Los 5 Núcleos de Prácticas */}
          <section className="space-y-5 pt-4 border-t border-slate-200">
            <div className="bg-white p-6 sm:p-7 rounded-2xl border border-emerald-200 shadow-xs flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200 mb-2">
                  <ClipboardList className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Desempeño Asistencial y Comunitario</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Los 5 Núcleos de Prácticas
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-emerald-900 font-medium max-w-md text-justify sm:text-right">
                Actividades formativas, sanitarias y de investigación aplicadas en terreno y en el hospital.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <div className="p-6 bg-gradient-to-br from-white to-emerald-50/70 rounded-2xl border-2 border-emerald-200/90 shadow-xs hover:shadow-md transition-all">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="w-9 h-9 rounded-xl bg-emerald-700 text-white font-bold text-sm flex items-center justify-center shadow-xs">1</span>
                    <span className="p-2 bg-emerald-100 text-emerald-700 rounded-lg"><Stethoscope className="w-5 h-5" /></span>
                  </div>
                  <h3 className="text-lg font-extrabold text-emerald-950">1. Práctica Clínica Supervisada</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                    Es la atención médica directa y ambulatoria que realizamos en el hospital y los centros de salud, siempre guiados por profesionales, cuidando cada detalle del vínculo con el paciente.
                  </p>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-br from-white to-emerald-50/70 rounded-2xl border-2 border-emerald-200/90 shadow-xs hover:shadow-md transition-all">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="w-9 h-9 rounded-xl bg-emerald-700 text-white font-bold text-sm flex items-center justify-center shadow-xs">2</span>
                    <span className="p-2 bg-emerald-100 text-emerald-700 rounded-lg"><Microscope className="w-5 h-5" /></span>
                  </div>
                  <h3 className="text-lg font-extrabold text-emerald-950">2. Investigación Epidemiológica</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                    Estudiamos las realidades sanitarias y los datos de la zona para entender qué problemas de salud afectan más a nuestra población y cómo prevenirlos de forma científica.
                  </p>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-br from-white to-emerald-50/70 rounded-2xl border-2 border-emerald-200/90 shadow-xs hover:shadow-md transition-all">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="w-9 h-9 rounded-xl bg-emerald-700 text-white font-bold text-sm flex items-center justify-center shadow-xs">3</span>
                    <span className="p-2 bg-emerald-100 text-emerald-700 rounded-lg"><CalendarCheck className="w-5 h-5" /></span>
                  </div>
                  <h3 className="text-lg font-extrabold text-emerald-950">3. Programación en Salud</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                    Diseñamos, planificamos y ponemos en marcha actividades y programas concretos de prevención y promoción de la salud orientados a las necesidades reales de los vecinos.
                  </p>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-br from-white to-emerald-50/70 rounded-2xl border-2 border-emerald-200/90 shadow-xs hover:shadow-md transition-all">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="w-9 h-9 rounded-xl bg-emerald-700 text-white font-bold text-sm flex items-center justify-center shadow-xs">4</span>
                    <span className="p-2 bg-emerald-100 text-emerald-700 rounded-lg"><BarChart3 className="w-5 h-5" /></span>
                  </div>
                  <h3 className="text-lg font-extrabold text-emerald-950">4. Análisis de Situación de Salud (ASIS)</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                    Analizamos el contexto social, ambiental y demográfico de La Cocha y sus alrededores para conocer a fondo los factores que influyen en el bienestar de la comunidad.
                  </p>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-br from-white to-emerald-50/70 rounded-2xl border-2 border-emerald-200/90 shadow-xs hover:shadow-md transition-all md:col-span-2 lg:col-span-2">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="w-9 h-9 rounded-xl bg-emerald-700 text-white font-bold text-sm flex items-center justify-center shadow-xs">5</span>
                    <span className="p-2 bg-emerald-100 text-emerald-700 rounded-lg"><BookOpenCheck className="w-5 h-5" /></span>
                  </div>
                  <h3 className="text-lg font-extrabold text-emerald-950">5. Educación Médica Continuada</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                    Es el aprendizaje constante y la reflexión diaria sobre nuestra práctica médica, buscando actualizarnos de forma permanente para brindar una atención cada vez mejor y más humana.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Acceso directo a Programas Comunitarios Activos */}
      <div className="p-6 sm:p-7 bg-gradient-to-r from-[#041d42] via-[#062c61] to-[#054aab] rounded-2xl text-white shadow-md border border-sky-900 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-200 block">
            Articulación Hospital · Pasantía UNT
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white">
            ¿Querés conocer los programas oficiales e Instagram del Hospital?
          </h3>
          <p className="text-xs sm:text-sm text-sky-100 text-justify max-w-2xl">
            Accedé al Módulo Hospital y Red de Servicios para ver fechas, galerías de Google Drive, Reels de @pasantia.lacocha y el programa radial &ldquo;Salud Escucha&rdquo;.
          </p>
        </div>

        <button
          type="button"
          onClick={onNavigateToProgramas}
          className="px-5 py-3 bg-white hover:bg-sky-50 text-[#041d42] font-extrabold text-sm rounded-xl shadow-sm flex items-center gap-2 whitespace-nowrap cursor-pointer transition-colors shrink-0"
        >
          <span>Ver programas y servicios</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

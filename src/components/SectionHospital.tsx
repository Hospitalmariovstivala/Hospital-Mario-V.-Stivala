import React, { useState, useEffect, useMemo } from 'react';
import {
  Building2,
  Stethoscope,
  MapPin,
  HeartHandshake,
  ShieldCheck,
  Clock,
  Phone,
  ChevronRight,
  ChevronUp,
  CheckCircle2,
  ClipboardCheck,
  Search,
  Calendar,
  UserCheck,
  AlertCircle,
  Sparkles,
  Info,
  ShieldAlert,
  Pill,
  Syringe,
  Activity,
  Brain,
  Smile,
  Apple,
  Volume2,
  Heart,
  Baby,
  Bone,
  MessageCircle,
  LayoutGrid,
  ArrowRight,
  Radio,
  Users,
  Ambulance,
  Mail,
} from 'lucide-react';
import {
  authoritiesList,
  hospitalServicesList,
  specialtiesList,
  officialProgramsCatalog,
  HospitalService,
  MedicalSpecialty,
} from '../data/hospitalData';
import { DrivePhotoCarousel } from './DrivePhotoCarousel';
import { GuardiaTriageBoard } from './GuardiaTriageBoard';
import { OfficialProgramCard } from './OfficialProgramCard';
import { InstagramComunidadCard } from './InstagramComunidadCard';
import { AgentAvatar } from './AgentAvatar';

export type ServiciosSubtab =
  | 'descripcion-hospital'
  | 'autoridades'
  | 'especialidades-horarios'
  | 'guardia'
  | 'programas-oficiales';

const getServiceIcon = (iconType?: string) => {
  switch (iconType) {
    case 'emergency':
      return <ShieldAlert className="w-5 h-5 text-rose-600" />;
    case 'pill':
      return <Pill className="w-5 h-5 text-emerald-600" />;
    case 'activity':
      return <Activity className="w-5 h-5 text-blue-600" />;
    case 'syringe':
      return <Syringe className="w-5 h-5 text-amber-600" />;
    case 'brain':
      return <Brain className="w-5 h-5 text-purple-600" />;
    case 'smile':
      return <Smile className="w-5 h-5 text-teal-600" />;
    case 'apple':
      return <Apple className="w-5 h-5 text-lime-600" />;
    case 'foot':
      return <Activity className="w-5 h-5 text-orange-600" />;
    case 'volume':
      return <Volume2 className="w-5 h-5 text-indigo-600" />;
    case 'heart':
      return <Heart className="w-5 h-5 text-rose-600" />;
    case 'female':
      return <UserCheck className="w-5 h-5 text-pink-600" />;
    case 'baby':
      return <Baby className="w-5 h-5 text-cyan-600" />;
    case 'stethoscope':
      return <Stethoscope className="w-5 h-5 text-sky-600" />;
    case 'bone':
      return <Bone className="w-5 h-5 text-amber-700" />;
    case 'microscope':
      return <Sparkles className="w-5 h-5 text-blue-600" />;
    case 'radio':
      return <Activity className="w-5 h-5 text-indigo-600" />;
    case 'ultrasound':
      return <Activity className="w-5 h-5 text-teal-600" />;
    case 'ecg':
      return <Heart className="w-5 h-5 text-rose-600" />;
    case 'tooth':
      return <Sparkles className="w-5 h-5 text-cyan-600" />;
    case 'infant':
      return <Baby className="w-5 h-5 text-pink-600" />;
    default:
      return <Stethoscope className="w-5 h-5 text-sky-700" />;
  }
};

const getTurnBadgeStyle = (turnType?: string) => {
  switch (turnType) {
    case '24hs':
      return 'bg-rose-100 text-rose-950 border-rose-300 font-extrabold';
    case 'mesa-entrada':
      return 'bg-sky-100 text-sky-950 border-sky-300 font-bold';
    case 'orden-llegada':
      return 'bg-emerald-100 text-emerald-950 border-emerald-300 font-bold';
    case 'obstetricia':
      return 'bg-pink-100 text-pink-950 border-pink-300 font-bold';
    case 'turno-previo':
      return 'bg-amber-100 text-amber-950 border-amber-300 font-bold';
    default:
      return 'bg-slate-100 text-slate-900 border-slate-300 font-semibold';
  }
};

const getServiceHeaderTheme = (category?: string, turnType?: string) => {
  if (turnType === '24hs' || category === 'emergencias-basicos') {
    return category === 'emergencias-basicos' && turnType === '24hs'
      ? {
          headerBg: 'bg-rose-800 text-white',
          subText: 'text-rose-100',
          iconWrap: 'bg-white text-rose-800',
          badgeCls: 'bg-rose-950/50 text-white border-rose-300/40',
          borderHover: 'hover:border-rose-600',
        }
      : {
          headerBg: 'bg-emerald-800 text-white',
          subText: 'text-emerald-100',
          iconWrap: 'bg-white text-emerald-800',
          badgeCls: 'bg-emerald-950/50 text-white border-emerald-300/40',
          borderHover: 'hover:border-emerald-600',
        };
  }
  if (category === 'diagnostico-estudios') {
    return {
      headerBg: 'bg-teal-800 text-white',
      subText: 'text-teal-100',
      iconWrap: 'bg-white text-teal-800',
      badgeCls: 'bg-teal-950/50 text-white border-teal-300/40',
      borderHover: 'hover:border-teal-600',
    };
  }
  if (category === 'programas-especializados') {
    return {
      headerBg: 'bg-indigo-800 text-white',
      subText: 'text-indigo-100',
      iconWrap: 'bg-white text-indigo-800',
      badgeCls: 'bg-indigo-950/50 text-white border-indigo-300/40',
      borderHover: 'hover:border-indigo-600',
    };
  }
  return {
    headerBg: 'bg-[#054aab] text-white',
    subText: 'text-sky-100',
    iconWrap: 'bg-white text-[#054aab]',
    badgeCls: 'bg-sky-950/50 text-white border-sky-300/40',
    borderHover: 'hover:border-[#054aab]',
  };
};

const QUICK_SPECIALTY_FILTERS: Array<{ label: string; query: string }> = [
  { label: 'Todas', query: '' },
  { label: 'Clínica Médica', query: 'clinica medica' },
  { label: 'Pediatría', query: 'pediatria' },
  { label: 'Ginecología', query: 'ginecologia' },
  { label: 'Obstetricia y PAP', query: 'obstetricia' },
  { label: 'Cardiología', query: 'cardiologia' },
  { label: 'Traumatología', query: 'traumatologia' },
  { label: 'Neurología', query: 'neurologia' },
  { label: 'Psicología', query: 'psicologia' },
  { label: 'Nutrición', query: 'nutricion' },
  { label: 'Kinesiología', query: 'kinesiologia' },
  { label: 'Fonoaudiología', query: 'fonoaudiologia' },
  { label: 'Odontología', query: 'odontologia' },
  { label: 'Laboratorio', query: 'laboratorio' },
  { label: 'Ecografías', query: 'ecografia' },
  { label: 'Radiografías', query: 'radiografia' },
  { label: 'Electros (ECG)', query: 'electros' },
  { label: 'Vacunación', query: 'vacunacion' },
  { label: 'Farmacia', query: 'farmacia' },
  { label: 'Enfermería', query: 'enfermeria' },
  { label: 'Guardia 24 hs', query: 'guardia' },
];

interface SectionHospitalProps {
  initialSubtab?: string;
  initialProgramId?: string | null;
  onOpenServiceModal: (service: HospitalService) => void;
  onOpenSpecialtyModal: (specialty: MedicalSpecialty) => void;
  onNavigateToCapsAss: () => void;
  onOpenEmergency: () => void;
}

const normalizeSearchText = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

const normalizeServiciosSubtab = (subtab?: string): ServiciosSubtab => {
  if (subtab === 'descripcion-hospital' || subtab === 'hospital-descripcion') {
    return 'descripcion-hospital';
  }
  if (
    subtab === 'autoridades' ||
    subtab === 'autoridades-referencia' ||
    subtab === 'autoridades-institucion'
  ) {
    return 'autoridades';
  }
  if (subtab === 'especialidades-horarios') {
    return 'especialidades-horarios';
  }
  if (subtab === 'guardia' || subtab === 'triaje-guardia') {
    return 'guardia';
  }
  if (
    subtab === 'programas-oficiales' ||
    subtab === 'servicios-programas' ||
    subtab === 'todos-programas' ||
    subtab === 'comunicacion-comunitaria'
  ) {
    return 'programas-oficiales';
  }
  return 'descripcion-hospital';
};

export const SectionHospital: React.FC<SectionHospitalProps> = ({
  initialSubtab = 'descripcion-hospital',
  initialProgramId = null,
  onOpenServiceModal,
  onOpenSpecialtyModal,
  onNavigateToCapsAss,
  onOpenEmergency,
}) => {
  const [activeSubtab, setActiveSubtab] = useState<ServiciosSubtab>(() =>
    normalizeServiciosSubtab(initialSubtab)
  );
  const [consultorioView, setConsultorioView] = useState<'todos' | 'servicios' | 'especialidades'>('todos');
  const [serviceCategory, setServiceCategory] = useState<string>('todos');
  const [serviceSearch, setServiceSearch] = useState<string>('');
  const [quickSpecialty, setQuickSpecialty] = useState<string>('');
  const [serviceDayFilter, setServiceDayFilter] = useState<string>('todos');
  const [activeProgramId, setActiveProgramId] = useState<string | null>(initialProgramId);

  useEffect(() => {
    setActiveSubtab(normalizeServiciosSubtab(initialSubtab));
    if (initialSubtab === 'comunicacion-comunitaria') {
      setTimeout(() => {
        const el = document.getElementById('instagram-reels-panel');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [initialSubtab]);

  useEffect(() => {
    if (initialProgramId) {
      setActiveSubtab('programas-oficiales');
      setActiveProgramId(initialProgramId);
      setTimeout(() => {
        const el = document.getElementById(initialProgramId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [initialProgramId]);

  const subtabs: Array<{
    id: ServiciosSubtab;
    label: string;
    subtitle: string;
    icon: React.ReactNode;
    activeCls: string;
    idleCls: string;
  }> = [
    {
      id: 'descripcion-hospital',
      label: 'Descripción del Hospital',
      subtitle: 'Historia, misión y galería',
      icon: <Building2 className="w-4 h-4" />,
      activeCls: 'bg-[#054aab] text-white border-[#043b8a] shadow-sm',
      idleCls: 'bg-sky-50 text-sky-950 border-sky-200 hover:bg-sky-100',
    },
    {
      id: 'autoridades',
      label: 'Autoridades',
      subtitle: 'Dirección y coordinaciones',
      icon: <Users className="w-4 h-4" />,
      activeCls: 'bg-indigo-800 text-white border-indigo-900 shadow-sm',
      idleCls: 'bg-indigo-50 text-indigo-950 border-indigo-200 hover:bg-indigo-100',
    },
    {
      id: 'especialidades-horarios',
      label: 'Especialidades y Horarios',
      subtitle: 'Consultorios, Lab y Farmacia',
      icon: <Stethoscope className="w-4 h-4" />,
      activeCls: 'bg-teal-800 text-white border-teal-900 shadow-sm',
      idleCls: 'bg-teal-50 text-teal-950 border-teal-200 hover:bg-teal-100',
    },
    {
      id: 'guardia',
      label: 'Guardia 24 hs y Triaje',
      subtitle: 'Prioridad MSP y Shockroom',
      icon: <ShieldAlert className="w-4 h-4" />,
      activeCls: 'bg-rose-700 text-white border-rose-800 shadow-sm',
      idleCls: 'bg-rose-50 text-rose-950 border-rose-200 hover:bg-rose-100',
    },
    {
      id: 'programas-oficiales',
      label: 'Programas Oficiales',
      subtitle: 'Programas, Radio y Reels',
      icon: <LayoutGrid className="w-4 h-4" />,
      activeCls: 'bg-emerald-800 text-white border-emerald-900 shadow-sm',
      idleCls: 'bg-emerald-50 text-emerald-950 border-emerald-200 hover:bg-emerald-100',
    },
  ];

  const guardiaService = useMemo(
    () => hospitalServicesList.find((s) => s.id === 'serv-guardia'),
    []
  );

  const intermediateServices = useMemo(
    () =>
      hospitalServicesList.filter((s) =>
        [
          'serv-laboratorio',
          'serv-radiografias',
          'serv-ecografias',
          'serv-electros',
          'serv-vacunacion',
          'serv-farmacia',
        ].includes(s.id)
      ),
    []
  );

  const filteredServices = useMemo(() => {
    return hospitalServicesList.filter((serv) => {
      if (serviceCategory !== 'todos' && serv.category !== serviceCategory) {
        return false;
      }
      if (quickSpecialty) {
        const qSpec = normalizeSearchText(quickSpecialty);
        const matchSpec =
          normalizeSearchText(serv.name).includes(qSpec) ||
          normalizeSearchText(serv.description).includes(qSpec);
        if (!matchSpec) return false;
      }
      if (serviceSearch.trim()) {
        const q = normalizeSearchText(serviceSearch.trim());
        const matchName = normalizeSearchText(serv.name).includes(q);
        const matchDesc = normalizeSearchText(serv.description).includes(q);
        const matchSchedule = normalizeSearchText(serv.schedule).includes(q);
        const matchDays = serv.days ? normalizeSearchText(serv.days).includes(q) : false;
        const matchProfs = serv.professionals?.some((p) => normalizeSearchText(p).includes(q));
        const matchReq = serv.turnInstructions ? normalizeSearchText(serv.turnInstructions).includes(q) : false;
        if (!matchName && !matchDesc && !matchSchedule && !matchDays && !matchProfs && !matchReq) {
          return false;
        }
      }
      if (serviceDayFilter !== 'todos') {
        const d = normalizeSearchText(serviceDayFilter);
        const sDays = normalizeSearchText(serv.days || '');
        const sSched = normalizeSearchText(serv.schedule);
        if (d === '24hs') {
          if (!sSched.includes('24') && !sDays.includes('domingo') && serv.turnType !== '24hs') {
            return false;
          }
        } else {
          if (
            !sDays.includes(d) &&
            !sSched.includes(d) &&
            !sDays.includes('lunes a viernes') &&
            !sDays.includes('lunes a domingos') &&
            !sDays.includes('lunes a sabados') &&
            !sDays.includes('todos')
          ) {
            return false;
          }
        }
      }
      return true;
    });
  }, [serviceCategory, quickSpecialty, serviceSearch, serviceDayFilter]);

  const filteredSpecialties = useMemo(() => {
    return specialtiesList.filter((sp) => {
      if (quickSpecialty) {
        const qSpec = normalizeSearchText(quickSpecialty);
        const matchSpec = normalizeSearchText(sp.specialty).includes(qSpec);
        if (!matchSpec) return false;
      }
      if (serviceSearch.trim()) {
        const q = normalizeSearchText(serviceSearch.trim());
        const match =
          normalizeSearchText(sp.specialty).includes(q) ||
          normalizeSearchText(sp.doctor).includes(q) ||
          normalizeSearchText(sp.days).includes(q) ||
          normalizeSearchText(sp.room).includes(q);
        if (!match) return false;
      }
      if (serviceDayFilter !== 'todos') {
        const d = normalizeSearchText(serviceDayFilter);
        const sDays = normalizeSearchText(sp.days);
        if (d === '24hs') {
          if (!sDays.includes('24')) return false;
        } else if (
          !sDays.includes(d) &&
          !sDays.includes('lunes a viernes') &&
          !sDays.includes('24 hs')
        ) {
          return false;
        }
      }
      return true;
    });
  }, [quickSpecialty, serviceSearch, serviceDayFilter]);

  return (
    <div className="space-y-8">
      {/* 5 Apartados de Módulo 2: Orden Exacto y Botones Accesibles */}
      <div
        role="tablist"
        aria-label="Apartados de Hospital y Red de Servicios"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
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
              className={`min-h-[66px] p-3.5 rounded-2xl border-2 text-left flex items-center gap-3 transition-all cursor-pointer ${
                isSelected ? tab.activeCls : tab.idleCls
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-white text-slate-800 border border-black/10'
                }`}
              >
                {tab.icon}
              </div>
              <div className="min-w-0">
                <span className="text-xs sm:text-sm font-extrabold block leading-tight">
                  {tab.label}
                </span>
                <span
                  className={`text-[11px] block mt-0.5 font-semibold truncate ${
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

      {/* =================================================================== */}
      {/* 1. DESCRIPCIÓN DEL HOSPITAL (HISTORIA, QUIÉNES SOMOS Y GALERÍA)     */}
      {/* =================================================================== */}
      {activeSubtab === 'descripcion-hospital' && (
        <div className="space-y-10 animate-fadeIn">
          {/* Bloque: Quiénes Somos + Galería Drive */}
          <section className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-xs">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-900 bg-sky-50 px-3 py-1 rounded-md border border-sky-200">
                  <span>Quiénes Somos · Historia y Funcionamiento</span>
                  <span>·</span>
                  <span>SIPROSA Tucumán</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                  Hospital Dr. Mario V. Stivala (La Cocha)
                </h2>
                <div className="space-y-3.5 text-justify">
                  <p className="text-base text-slate-800 leading-relaxed text-justify">
                    El Hospital Dr. Mario Víctor Stivala es una institución pública de salud ubicada en la localidad de La Cocha, al sur de la provincia de Tucumán. Forma parte del sistema público provincial de salud y cumple un papel fundamental en la atención sanitaria de la población local y de comunidades aledañas. La institución está organizada como un hospital de segundo nivel de atención y cuenta con diversos servicios destinados a responder a las necesidades de salud de la comunidad.
                  </p>
                  <p className="text-base text-slate-800 leading-relaxed text-justify">
                    El hospital constituye un centro de referencia para la atención de pacientes que requieren evaluación, tratamiento, seguimiento y, cuando la complejidad del cuadro clínico lo amerita, derivación a establecimientos de mayor complejidad. Asimismo, participa en actividades de prevención de enfermedades, promoción de la salud y abordaje de problemáticas sanitarias locales, en articulación con otros efectores de salud y actores de la comunidad. De esta manera, el Hospital Dr. Mario Víctor Stivala representa una institución estratégica para el sistema sanitario del sur tucumano, tanto por la atención asistencial que brinda como por su función en la articulación de la red de servicios de salud y en el acompañamiento de las necesidades sanitarias de la población.
                  </p>
                </div>

                <div className="pt-2 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-slate-700 uppercase font-bold text-[10px] block">Nivel Asistencial</span>
                    <span className="text-sm font-extrabold text-slate-950 block mt-0.5">Nivel II</span>
                    <span className="text-slate-700 font-medium">Cabecera de Área</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-slate-700 uppercase font-bold text-[10px] block">Red Territorial</span>
                    <span className="text-sm font-extrabold text-slate-950 block mt-0.5">7 CAPS</span>
                    <span className="text-slate-700 font-medium">Parajes rurales</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 col-span-2 sm:col-span-1">
                    <span className="text-slate-700 uppercase font-bold text-[10px] block">Emergencias</span>
                    <span className="text-sm font-extrabold text-rose-700 block mt-0.5">Guardia 24hs</span>
                    <span className="text-slate-700 font-medium">Shockroom activo</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 relative">
                <DrivePhotoCarousel
                  folderId="1oF8UPQmRI-_GGi610uBGq7PG6TywOe3O"
                  galleryLabel="Galería institucional"
                  defaultCaption="Instalaciones y equipo de salud del Hospital Dr. Mario V. Stivala en La Cocha"
                  ariaLabel="Galería fotográfica institucional del Hospital Dr. Mario V. Stivala"
                />
              </div>
            </div>

            {/* Misión, Visión y Compromiso Territorial */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-800 flex items-center justify-center font-bold text-lg">
                  01
                </div>
                <h3 className="text-lg font-bold text-slate-950">Nuestra Misión</h3>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed text-justify">
                  Brindar atención integral, continua y de calidad en salud a toda la comunidad de La Cocha y sus áreas rurales, promoviendo la prevención, el diagnóstico oportuno y el acompañamiento humanizado en cada etapa de la vida.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-900 flex items-center justify-center font-bold text-lg">
                  02
                </div>
                <h3 className="text-lg font-bold text-slate-950">Nuestra Visión</h3>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed text-justify">
                  Ser un modelo de hospital regional descentralizado e inclusivo, articulado estrechamente con la Atención Primaria de la Salud (APS) y la formación académica universitaria a través de la Facultad de Medicina de la UNT.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-900 flex items-center justify-center font-bold text-lg">
                  03
                </div>
                <h3 className="text-lg font-bold text-slate-950">Compromiso Rural</h3>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed text-justify">
                  Acercar la atención de médicos, enfermeros y agentes sanitarios a los vecinos de parajes como Los Pizarros, Puesto Los Pérez, Rumi Punco y Huasa Pampa a través de visitas periódicas, superando las barreras de la distancia.
                </p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* 2. AUTORIDADES Y COORDINACIONES                                     */}
      {/* =================================================================== */}
      {activeSubtab === 'autoridades' && (
        <section className="space-y-6 animate-fadeIn">
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-800 block">
              Área Operativa La Cocha · Sistema Provincial de Salud (SIPROSA)
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Autoridades y Coordinaciones
            </h2>
          </div>

          {/* Tarjeta destacada: Dirección */}
          {authoritiesList
            .filter((auth) => auth.isDirection)
            .map((director) => (
              <article
                key={director.id}
                className="bg-gradient-to-br from-sky-50/80 via-white to-emerald-50/40 p-6 sm:p-8 rounded-2xl border border-sky-200 shadow-xs"
              >
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                  <AgentAvatar
                    name={director.name}
                    avatarUrl={director.avatarUrl}
                    initials={director.avatarInitials}
                    placeholderLabel={director.avatarPlaceholderLabel}
                    photoBadgeText="Dirección"
                    variant="director"
                    size="lg"
                  />

                  <div className="flex-1 min-w-0 space-y-3 text-center sm:text-left">
                    <div className="space-y-1">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#054aab] block">
                        {director.role}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight">
                        {director.name}
                      </h3>
                      {director.specialtyOrTitle && (
                        <p className="text-sm font-bold text-emerald-800">
                          {director.specialtyOrTitle}
                        </p>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed text-justify">
                      {director.bio}
                    </p>

                    <div className="pt-3 border-t border-sky-200 flex flex-wrap items-center justify-center sm:justify-between gap-2 text-xs text-slate-800">
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <ShieldCheck className="w-4 h-4 text-[#054aab] shrink-0" />
                        <span>Ministerio de Salud Pública de Tucumán · SIPROSA</span>
                      </span>
                      {!director.avatarUrl && director.avatarPlaceholderLabel && (
                        <span className="text-[11px] font-medium text-slate-700">
                          {director.avatarPlaceholderLabel}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {authoritiesList
              .filter((auth) => !auth.isDirection)
              .map((auth) => {
                const cleanDigits = auth.contactPhone
                  ? auth.contactPhone.replace(/\D/g, '')
                  : '';

                return (
                  <article
                    key={auth.id}
                    className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-sky-300 hover:shadow-md transition-all flex flex-col justify-between space-y-5"
                  >
                    <div className="space-y-4">
                      <div className="pb-3 border-b border-slate-200 flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#054aab]">
                          {auth.role}
                        </span>
                        <span className="text-[11px] font-bold text-emerald-900 shrink-0">
                          Área Operativa
                        </span>
                      </div>

                      <div className="flex items-center gap-4 sm:gap-5">
                        <AgentAvatar
                          name={auth.name}
                          avatarUrl={auth.avatarUrl}
                          initials={auth.avatarInitials}
                          placeholderLabel={auth.avatarPlaceholderLabel}
                          photoBadgeText="Foto"
                          variant={auth.contactPhone ? 'referral' : 'sector'}
                        />

                        <div className="min-w-0 space-y-1">
                          <h3 className="text-lg sm:text-xl font-extrabold text-slate-950 leading-tight">
                            {auth.name}
                          </h3>
                          {auth.specialtyOrTitle && (
                            <p className="text-xs sm:text-sm font-semibold text-sky-900 leading-snug">
                              {auth.specialtyOrTitle}
                            </p>
                          )}
                          {!auth.avatarUrl && auth.avatarPlaceholderLabel && (
                            <span className="text-[11px] font-medium text-slate-700 block">
                              {auth.avatarPlaceholderLabel}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-800 leading-relaxed text-justify">
                        {auth.bio}
                      </p>

                      {auth.availability && (
                        <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 flex items-center gap-2.5 text-xs sm:text-sm text-sky-950">
                          <Clock className="w-4 h-4 text-[#054aab] shrink-0" />
                          <span>
                            <strong className="text-slate-950">Disponibilidad:</strong>{' '}
                            {auth.availability}
                          </span>
                        </div>
                      )}
                    </div>

                    {auth.contactPhone ? (
                      <div className="pt-4 border-t border-slate-200 space-y-2.5">
                        <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5 tabular-nums">
                          <Phone className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                          <span>Contacto directo: {auth.contactPhone}</span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <a
                            href={`https://wa.me/549${cleanDigits}?text=${encodeURIComponent(
                              `Hola ${auth.name}, le escribo desde el portal del Hospital Dr. Mario V. Stivala por consultas sobre Agentes Sociosanitarios.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-colors shadow-2xs"
                          >
                            <MessageCircle className="w-4 h-4" />
                            <span>WhatsApp</span>
                          </a>

                          <a
                            href={`tel:+54${cleanDigits}`}
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-xl bg-[#054aab] hover:bg-[#043b8a] text-white text-xs font-semibold transition-colors shadow-2xs tabular-nums"
                          >
                            <Phone className="w-4 h-4" />
                            <span>Llamar ({auth.contactPhone})</span>
                          </a>
                        </div>
                      </div>
                    ) : (
                      <div className="pt-3 border-t border-slate-200 flex items-center gap-2 text-xs font-semibold text-slate-700">
                        <ShieldCheck className="w-4 h-4 text-[#054aab] shrink-0" />
                        <span>Hospital Dr. Mario V. Stivala · Área Operativa La Cocha</span>
                      </div>
                    )}
                  </article>
                );
              })}
          </div>
        </section>
      )}

      {/* =================================================================== */}
      {/* 3. ESPECIALIDADES Y HORARIOS + SERVICIOS INTERMEDIOS Y REFERENCIA   */}
      {/* =================================================================== */}
      {activeSubtab === 'especialidades-horarios' && (
        <div className="space-y-8 animate-fadeIn">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-sky-200 shadow-xs space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#054aab] block">
                  Cartilla Oficial de Servicios · Hospital Dr. Mario V. Stivala
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                  Especialidades, Consultorios y Horarios
                </h2>
                <p className="text-sm sm:text-base text-slate-800 max-w-3xl text-justify leading-relaxed">
                  Tocá el botón de la especialidad o estudio que buscás para ver al instante qué médico atiende, qué días y horarios funciona y cómo sacar turno.
                </p>
              </div>

              <div className="relative w-full lg:w-96 shrink-0">
                <Search className="w-5 h-5 text-slate-600 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={serviceSearch}
                  onChange={(e) => setServiceSearch(e.target.value)}
                  placeholder="Buscar médico, especialidad o estudio (ej: López, Pediatría, Lab)..."
                  className="w-full min-h-[48px] pl-11 pr-9 py-2.5 text-sm font-medium text-slate-950 bg-slate-50 border-2 border-slate-300 rounded-2xl placeholder:text-slate-600 focus:bg-white focus:ring-4 focus:ring-sky-500/20 focus:border-[#054aab] focus:outline-none transition-all"
                />
                {serviceSearch && (
                  <button
                    type="button"
                    onClick={() => setServiceSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 px-2 py-1 text-xs font-bold text-slate-700 hover:text-slate-950 bg-slate-200 rounded-lg cursor-pointer"
                    title="Limpiar búsqueda"
                    aria-label="Limpiar búsqueda"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* Botones Rápidos por Especialidad para encontrar en segundos */}
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800 block">
                Elegí rápido qué especialidad o servicio necesitás:
              </span>
              <div className="flex flex-wrap gap-2">
                {QUICK_SPECIALTY_FILTERS.map((item) => {
                  const isSelected = quickSpecialty === item.query;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setQuickSpecialty(item.query)}
                      className={`px-3.5 py-2 min-h-[40px] rounded-xl text-xs sm:text-sm font-bold border-2 transition-colors cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? 'bg-[#054aab] text-white border-[#043b8a] shadow-xs'
                          : 'bg-sky-50 text-slate-900 border-sky-200 hover:bg-sky-100 hover:border-sky-400'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selector de vista y filtros por área y día */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-200">
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-300 overflow-x-auto max-w-full">
                <button
                  type="button"
                  onClick={() => setConsultorioView('todos')}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    consultorioView === 'todos' ? 'bg-white text-[#054aab] shadow-xs' : 'text-slate-800 hover:text-slate-950'
                  }`}
                >
                  Vista completa
                </button>
                <button
                  type="button"
                  onClick={() => setConsultorioView('servicios')}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    consultorioView === 'servicios' ? 'bg-white text-[#054aab] shadow-xs' : 'text-slate-800 hover:text-slate-950'
                  }`}
                >
                  Servicios, Farmacia, Vacunas y Lab ({filteredServices.length})
                </button>
                <button
                  type="button"
                  onClick={() => setConsultorioView('especialidades')}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    consultorioView === 'especialidades' ? 'bg-white text-[#054aab] shadow-xs' : 'text-slate-800 hover:text-slate-950'
                  }`}
                >
                  Directorio de Consultorios ({filteredSpecialties.length})
                </button>
              </div>
            </div>

            {consultorioView !== 'especialidades' && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {[
                  { id: 'todos', label: 'Todas las áreas', count: hospitalServicesList.length },
                  {
                    id: 'emergencias-basicos',
                    label: '1. Emergencia e Internos',
                    count: hospitalServicesList.filter((s) => s.category === 'emergencias-basicos').length,
                  },
                  {
                    id: 'especialidades',
                    label: '2. Especialidades Médicas',
                    count: hospitalServicesList.filter((s) => s.category === 'especialidades').length,
                  },
                  {
                    id: 'diagnostico-estudios',
                    label: '3. Diagnóstico y Estudios',
                    count: hospitalServicesList.filter((s) => s.category === 'diagnostico-estudios').length,
                  },
                  {
                    id: 'programas-especializados',
                    label: '4. Programas Especializados',
                    count: hospitalServicesList.filter((s) => s.category === 'programas-especializados').length,
                  },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setServiceCategory(cat.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer border-2 ${
                      serviceCategory === cat.id
                        ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                        : 'bg-slate-50 text-slate-900 border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {cat.label} <span className="tabular-nums">({cat.count})</span>
                  </button>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-1.5 text-xs pt-2 border-t border-slate-200">
              <span className="text-xs font-extrabold text-slate-800 uppercase tracking-wider shrink-0 mr-1">
                Filtrar por día:
              </span>
              {[
                { id: 'todos', label: 'Todos los días' },
                { id: 'lunes', label: 'Lunes' },
                { id: 'martes', label: 'Martes' },
                { id: 'miercoles', label: 'Miércoles' },
                { id: 'jueves', label: 'Jueves' },
                { id: 'viernes', label: 'Viernes' },
                { id: 'sabado', label: 'Sábados' },
                { id: '24hs', label: '24 hs / Urgencias' },
              ].map((day) => (
                <button
                  key={day.id}
                  type="button"
                  onClick={() => setServiceDayFilter(day.id)}
                  className={`px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                    serviceDayFilter === day.id
                      ? 'bg-teal-800 text-white border-teal-900'
                      : 'bg-slate-100 text-slate-900 border-slate-300 hover:bg-slate-200'
                  }`}
                >
                  {day.label}
                </button>
              ))}
            </div>

            <div className="flex items-start sm:items-center gap-2.5 p-3.5 bg-amber-50 border border-amber-300 rounded-2xl text-xs sm:text-sm text-amber-950 font-medium">
              <Info className="w-5 h-5 text-amber-800 shrink-0 mt-0.5 sm:mt-0" />
              <span>
                <strong className="font-extrabold">Pauta horaria general:</strong> Aquellos días de semana que no consignen un horario específico corresponden al turno matutino habitual de <strong className="font-extrabold tabular-nums">08:00 a 12:00 hs</strong>.
              </span>
            </div>
          </div>

          {(serviceSearch || quickSpecialty || serviceCategory !== 'todos' || serviceDayFilter !== 'todos') && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-900 bg-white px-4 py-3 rounded-2xl border border-slate-300">
              <span className="font-medium">
                Mostrando <strong className="font-extrabold">{filteredServices.length}</strong> de {hospitalServicesList.length} servicios y <strong className="font-extrabold">{filteredSpecialties.length}</strong> consultorios
              </span>
              <button
                type="button"
                onClick={() => {
                  setServiceSearch('');
                  setQuickSpecialty('');
                  setServiceCategory('todos');
                  setServiceDayFilter('todos');
                }}
                className="text-[#054aab] hover:text-sky-950 font-extrabold cursor-pointer underline"
              >
                Restablecer todos los filtros
              </button>
            </div>
          )}

          {consultorioView !== 'especialidades' && (
            <div className="space-y-4">
              {consultorioView === 'todos' && (
                <div className="space-y-1">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                    Especialidades Médicas, Consultorios, Farmacia, Vacunación y Laboratorio
                  </h3>
                  <p className="text-sm text-slate-800">
                    Cada tarjeta muestra primero el nombre de la especialidad, el equipo médico a cargo, los días y horarios bien visibles y cómo sacar turno.
                  </p>
                </div>
              )}
              {filteredServices.length === 0 ? (
                <div className="bg-white p-10 rounded-3xl border-2 border-slate-200 text-center space-y-3">
                  <AlertCircle className="w-10 h-10 text-slate-700 mx-auto" />
                  <h3 className="text-lg font-extrabold text-slate-950">No se encontraron servicios con ese criterio</h3>
                  <button
                    type="button"
                    onClick={() => {
                      setServiceSearch('');
                      setQuickSpecialty('');
                      setServiceCategory('todos');
                      setServiceDayFilter('todos');
                    }}
                    className="mt-2 px-5 py-3 bg-[#054aab] text-white rounded-xl text-sm font-extrabold hover:bg-[#043b8a] transition-colors cursor-pointer"
                  >
                    Ver todos los servicios
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {filteredServices.map((serv) => {
                    const headerTheme = getServiceHeaderTheme(serv.category, serv.turnType);
                    return (
                      <article
                        key={serv.id}
                        className={`bg-white rounded-3xl border-2 border-slate-200 ${headerTheme.borderHover} hover:shadow-md transition-all flex flex-col justify-between overflow-hidden`}
                      >
                        <div>
                          {/* 1. Encabezado de color con Nombre de la Especialidad */}
                          <div className={`${headerTheme.headerBg} px-5 py-4 flex items-start justify-between gap-3`}>
                            <div className="flex items-start gap-3 min-w-0">
                              <div className={`w-11 h-11 rounded-xl ${headerTheme.iconWrap} flex items-center justify-center shrink-0 shadow-xs`}>
                                {getServiceIcon(serv.iconType)}
                              </div>
                              <div className="min-w-0">
                                <span className={`text-[11px] font-bold uppercase tracking-wider block ${headerTheme.subText}`}>
                                  {serv.categoryLabel || 'Servicio Hospitalario'}
                                </span>
                                <h3 className="text-lg sm:text-xl font-extrabold text-white leading-tight mt-0.5">
                                  {serv.name}
                                </h3>
                              </div>
                            </div>
                            <span
                              className={`text-[11px] px-2.5 py-1 rounded-lg border font-extrabold whitespace-nowrap shrink-0 ${headerTheme.badgeCls}`}
                            >
                              {serv.badge}
                            </span>
                          </div>

                          <div className="p-5 space-y-3.5">
                            {/* 2. Profesional / Equipo a Cargo */}
                            <div className="space-y-1.5">
                              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-700">
                                <UserCheck className="w-4 h-4 text-[#054aab] shrink-0" />
                                <span>Profesional / Equipo a cargo</span>
                              </div>
                              <div className="text-sm sm:text-base font-bold text-slate-950 leading-snug space-y-1">
                                {serv.professionals && serv.professionals.length > 0 ? (
                                  serv.professionals.map((prof, idx) => (
                                    <div key={idx} className="flex items-start gap-2">
                                      <span className="text-[#054aab] font-extrabold shrink-0" aria-hidden="true">•</span>
                                      <span>{prof}</span>
                                    </div>
                                  ))
                                ) : (
                                  <span>Equipo Asistencial del Hospital</span>
                                )}
                              </div>
                            </div>

                            {/* 3. Días y Horarios Destacados */}
                            <div className="p-3.5 bg-sky-50 border border-sky-200 rounded-2xl space-y-2">
                              <div className="flex items-start gap-2.5 text-sm text-slate-950">
                                <Calendar className="w-4 h-4 text-[#054aab] shrink-0 mt-0.5" />
                                <div>
                                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#054aab] block">
                                    Días de atención
                                  </span>
                                  <span className="font-extrabold text-slate-950">
                                    {serv.days || serv.schedule}
                                  </span>
                                </div>
                              </div>
                              <div className="flex items-start gap-2.5 text-sm text-slate-950 pt-1.5 border-t border-sky-200/70">
                                <Clock className="w-4 h-4 text-[#054aab] shrink-0 mt-0.5" />
                                <div>
                                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#054aab] block">
                                    Horarios
                                  </span>
                                  <span className="font-extrabold text-slate-950 tabular-nums">
                                    {serv.hours || serv.schedule}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* 4. Cómo sacar turno / Qué tener en cuenta */}
                            <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-2.5 text-xs sm:text-sm text-slate-950">
                              <ClipboardCheck className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
                              <div>
                                <span className="font-extrabold text-amber-950 block">
                                  Cómo sacar turno / Qué tener en cuenta:
                                </span>
                                <span className="font-medium text-slate-900 leading-snug block mt-0.5">
                                  {serv.turnInstructions || serv.requirements[0]}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-2 text-xs sm:text-sm">
                          <span className="text-slate-800 font-semibold truncate flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#054aab] shrink-0" />
                            <span className="truncate">{serv.location}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => onOpenServiceModal(serv)}
                            className="px-3.5 py-2 min-h-[38px] rounded-xl bg-white hover:bg-sky-50 text-[#054aab] border border-sky-300 font-extrabold flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                          >
                            <span>Ver ficha y requisitos</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {consultorioView !== 'servicios' && (
            <div className="space-y-4 pt-4 border-t-2 border-slate-200">
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                  Directorio de Consultorios Externos por Especialidad
                </h3>
                <p className="text-sm text-slate-800 mt-1 text-justify">
                  Resumen ordenado por consultorio con profesional a cargo, días, horarios y modalidad de turno. Tocá &ldquo;Ver ficha completa&rdquo; para consultar qué llevar.
                </p>
              </div>

              {filteredSpecialties.length === 0 ? (
                <div className="bg-white p-8 rounded-3xl border-2 border-slate-200 text-center space-y-2">
                  <p className="text-sm font-bold text-slate-900">
                    No se encontraron especialidades para los filtros aplicados.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {filteredSpecialties.map((esp) => (
                    <article
                      key={esp.id}
                      className="bg-white rounded-3xl border-2 border-slate-200 hover:border-teal-600 hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
                    >
                      <div>
                        {/* 1. Encabezado visual de la especialidad */}
                        <div className="bg-teal-800 text-white px-5 py-4 flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-teal-100 block">
                              {esp.room}
                            </span>
                            <h4 className="text-lg sm:text-xl font-extrabold text-white leading-tight mt-0.5">
                              {esp.specialty}
                            </h4>
                          </div>
                          <span className="text-[11px] px-2.5 py-1 rounded-lg border border-teal-300/40 bg-teal-950/50 text-white font-extrabold whitespace-nowrap shrink-0">
                            {esp.turnMode}
                          </span>
                        </div>

                        <div className="p-5 space-y-3.5">
                          {/* 2. Profesional a cargo */}
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-700">
                              <UserCheck className="w-4 h-4 text-teal-800 shrink-0" />
                              <span>Profesional / Equipo a cargo</span>
                            </div>
                            <p className="text-sm sm:text-base font-bold text-slate-950 leading-snug">
                              {esp.doctor}
                            </p>
                            <span className="text-xs font-semibold text-slate-700 block">
                              {esp.matricula}
                            </span>
                          </div>

                          {/* 3. Días y Horarios destacados */}
                          <div className="p-3.5 bg-teal-50 border border-teal-200 rounded-2xl space-y-2">
                            <div className="flex items-start gap-2.5 text-sm">
                              <Calendar className="w-4 h-4 text-teal-800 shrink-0 mt-0.5" />
                              <div>
                                <span className="text-xs font-extrabold uppercase tracking-wider text-teal-900 block">
                                  Días de atención
                                </span>
                                <span className="font-extrabold text-slate-950">{esp.days}</span>
                              </div>
                            </div>
                            <div className="flex items-start gap-2.5 text-sm pt-1.5 border-t border-teal-200/70">
                              <Clock className="w-4 h-4 text-teal-800 shrink-0 mt-0.5" />
                              <div>
                                <span className="text-xs font-extrabold uppercase tracking-wider text-teal-900 block">
                                  Horarios
                                </span>
                                <span className="font-extrabold text-slate-950 tabular-nums">{esp.hours}</span>
                              </div>
                            </div>
                          </div>

                          {/* 4. Cómo sacar turno / Qué tener en cuenta */}
                          <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-2.5 text-xs sm:text-sm text-slate-950">
                            <ClipboardCheck className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-extrabold text-amber-950 block">
                                Cómo sacar turno / Qué llevar:
                              </span>
                              <span className="font-medium text-slate-900 leading-snug block mt-0.5">
                                {esp.requirements.join(' · ')}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs sm:text-sm">
                        <span className="text-slate-800 font-semibold">Mesa de Entrada Central</span>
                        <button
                          type="button"
                          onClick={() => onOpenSpecialtyModal(esp)}
                          className="px-3.5 py-2 min-h-[38px] rounded-xl bg-white hover:bg-teal-50 text-teal-900 border border-teal-300 font-extrabold flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                        >
                          <span>Ver ficha completa</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Bloque: Servicios Intermedios (Lab, Imágenes, Vacunatorio, Farmacia) */}
          <section className="space-y-4 pt-4 border-t-2 border-slate-200">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-1.5">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#054aab] block">
                Apoyo Diagnóstico, Inmunizaciones y Farmacia Oficial
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight">
                Servicios Intermedios del Hospital
              </h3>
              <p className="text-sm text-slate-800 text-justify max-w-4xl">
                Acceso rápido a horarios, días de extracciones de laboratorio, ecografías, radiografías, electrocardiogramas, aplicación de vacunas del Calendario Nacional y entrega gratuita de medicamentos del Programa Remediar.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {intermediateServices.map((serv) => (
                <button
                  key={`inter-${serv.id}`}
                  type="button"
                  onClick={() => onOpenServiceModal(serv)}
                  className="bg-white p-5 rounded-2xl border-2 border-slate-200 hover:border-[#054aab] hover:shadow-md transition-all text-left flex flex-col justify-between space-y-3 cursor-pointer group"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center">
                        {getServiceIcon(serv.iconType)}
                      </div>
                      <span
                        className={`text-[11px] px-2.5 py-1 rounded-md border ${getTurnBadgeStyle(
                          serv.turnType
                        )}`}
                      >
                        {serv.badge}
                      </span>
                    </div>
                    <h4 className="text-base sm:text-lg font-extrabold text-slate-950 group-hover:text-[#054aab] transition-colors">
                      {serv.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-900 font-bold">
                      {serv.days || serv.schedule} · {serv.hours || ''}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-800 line-clamp-2 text-justify leading-relaxed">
                      {serv.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-slate-700 font-medium truncate">{serv.location}</span>
                    <span className="text-[#054aab] font-extrabold flex items-center gap-0.5 shrink-0">
                      Ver preparación <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Red de Referencia y Contrarreferencia */}
          <section className="bg-gradient-to-br from-sky-50 via-white to-emerald-50/50 p-6 sm:p-8 rounded-2xl border border-sky-200 shadow-xs space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-sky-200 pb-4">
              <div className="space-y-1">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#054aab] block">
                  Articulación del Sistema Provincial de Salud (SIPROSA)
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                  Sistema de Referencia y Contrarreferencia
                </h3>
              </div>

              <button
                type="button"
                onClick={onNavigateToCapsAss}
                className="px-4 py-2.5 min-h-[44px] rounded-xl bg-[#054aab] hover:bg-[#043b8a] text-white text-xs sm:text-sm font-bold flex items-center gap-2 shrink-0 cursor-pointer"
              >
                <MapPin className="w-4 h-4" />
                <span>Ver Red de 7 CAPS y ASS</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-5 bg-white rounded-2xl border border-slate-200 space-y-2">
                <span className="text-xs font-extrabold text-emerald-900 uppercase">Primer Nivel (CAPS)</span>
                <h4 className="text-base font-bold text-slate-950">Puerta de Entrada Territorial</h4>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed text-justify">
                  Los 7 CAPS rurales y Agentes Sociosanitarios detectan necesidades, realizan controles primarios y gestionan turnos protegidos hacia el Hospital Dr. Mario V. Stivala sin traslados innecesarios.
                </p>
              </div>

              <div className="p-5 bg-white rounded-2xl border border-slate-200 space-y-2">
                <span className="text-xs font-extrabold text-[#054aab] uppercase">Segundo Nivel (Hospital Stivala)</span>
                <h4 className="text-base font-bold text-slate-950">Resolución Local y Estabilización</h4>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed text-justify">
                  El hospital brinda especialidades médicas, laboratorio, diagnóstico por imágenes y Guardia 24 hs con Shockroom, devolviendo luego las indicaciones al CAPS de origen (contrarreferencia).
                </p>
              </div>

              <div className="p-5 bg-white rounded-2xl border border-slate-200 space-y-2">
                <span className="text-xs font-extrabold text-rose-800 uppercase">Tercer Nivel (Derivación)</span>
                <h4 className="text-base font-bold text-slate-950">Red Provincial de Mayor Complejidad</h4>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed text-justify">
                  Cuando el cuadro requiere terapia intensiva, cirugía especializada o estudios de alta complejidad, se coordina derivación protegida en ambulancia 107 hacia el Hospital Regional de Concepción o capital.
                </p>
              </div>
            </div>
          </section>

          <div className="bg-gradient-to-r from-sky-900 via-blue-900 to-indigo-950 text-white p-6 sm:p-8 rounded-2xl shadow-lg border border-sky-700/60">
            <div className="flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 shadow-inner">
                  <HeartHandshake className="w-6 h-6 text-sky-200" />
                </div>
                <div className="space-y-1">
                  <p className="text-base sm:text-lg md:text-xl font-extrabold text-white tracking-tight">
                    Para turnos o consultas acérquese a mesa de entrada. Gracias por confiar en nuestro equipo.
                  </p>
                  <p className="text-xs sm:text-sm text-sky-100 leading-relaxed">
                    Hospital Dr. Mario Víctor Stivala · Av. San Martín s/n, La Cocha, Tucumán · Mesa de Turnos: (03865) 498-122 · Guardia 24 hs: (03865) 498-120
                  </p>
                </div>
              </div>
              <div className="shrink-0">
                <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/15 border border-white/25 rounded-xl text-xs font-semibold text-white tracking-wide">
                  <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  <span>Atención Pública y Gratuita</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* 4. GUARDIA MÉDICA 24 HS Y CUADRO OFICIAL DE TRIAJE (SEPARADO)       */}
      {/* =================================================================== */}
      {activeSubtab === 'guardia' && (
        <div className="space-y-8 animate-fadeIn">
          <section className="bg-gradient-to-br from-rose-900 via-rose-800 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-md border border-rose-700 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2.5 max-w-3xl">
                <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-rose-200">
                  <ShieldAlert className="w-4 h-4" />
                  <span>Atención Ininterrumpida los 365 Días del Año · Sin Turno Previo</span>
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                  Servicio de Guardia y Emergencias 24 hs
                </h2>
                <p className="text-sm sm:text-base text-rose-50 leading-relaxed text-justify">
                  {guardiaService?.description ||
                    'La Guardia del Hospital Dr. Mario V. Stivala funciona las 24 horas para estabilización inmediata en Shockroom, atención de urgencias médicas, accidentes, picaduras de alacrán y traslados protegidos en ambulancia 107.'}
                </p>
              </div>

              <div className="flex flex-col gap-2.5 shrink-0">
                <a
                  href="tel:107"
                  className="px-5 py-3.5 min-h-[52px] rounded-2xl bg-white hover:bg-rose-50 text-rose-900 font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-sm"
                >
                  <Ambulance className="w-5 h-5 text-rose-700" />
                  <span>Llamar YA al 107 (Ambulancia)</span>
                </a>
                <a
                  href="tel:+543865498120"
                  className="px-5 py-3.5 min-h-[52px] rounded-2xl bg-rose-950/70 hover:bg-rose-950 text-white border border-rose-400/40 font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 tabular-nums"
                >
                  <Phone className="w-5 h-5 text-rose-200" />
                  <span>Guardia Directa: (03865) 498-120</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenEmergency}
                  className="px-5 py-3 min-h-[48px] rounded-2xl bg-white/15 hover:bg-white/25 text-white border border-white/25 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Info className="w-4 h-4" />
                  <span>Ver todas las líneas críticas (107 / 135 / 144)</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-white/15 text-sm">
              <div className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-1">
                <strong className="block text-rose-200 text-xs uppercase tracking-wider">Ubicación en Hospital</strong>
                <span className="font-bold text-white block">
                  {guardiaService?.location || 'Acceso lateral Norte por calle Belgrano'}
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-1">
                <strong className="block text-rose-200 text-xs uppercase tracking-wider">Garantía de Atención</strong>
                <span className="font-bold text-white block">
                  Nunca se niega atención de urgencia por falta de DNI
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-1">
                <strong className="block text-rose-200 text-xs uppercase tracking-wider">Capacidad Operativa</strong>
                <span className="font-bold text-white block">
                  Shockroom, observación, curaciones y derivación 107
                </span>
              </div>
            </div>
          </section>

          {/* Cuadro Oficial de Prioridad de Atención (Triaje) MSP Tucumán */}
          <GuardiaTriageBoard onOpenEmergency={onOpenEmergency} />

          {guardiaService && (
            <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-lg font-extrabold text-slate-950">
                  Prestaciones y requisitos de la Guardia 24 hs
                </h3>
                <p className="text-sm text-slate-800 text-justify">
                  Podés abrir la ficha completa para imprimir o revisar las prestaciones incluidas en Shockroom y observación de guardia.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenServiceModal(guardiaService)}
                className="px-5 py-3 min-h-[48px] rounded-2xl bg-rose-700 hover:bg-rose-800 text-white font-extrabold text-sm flex items-center gap-2 shrink-0 cursor-pointer"
              >
                <span>Ver ficha completa de Guardia</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* 5. PROGRAMAS OFICIALES, SALUD ESCUCHA E INSTAGRAM @pasantia.lacocha */}
      {/* =================================================================== */}
      {activeSubtab === 'programas-oficiales' && (
        <div className="space-y-10 animate-fadeIn">
          <section className="space-y-5">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-emerald-200 shadow-xs flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-2 max-w-4xl">
                <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-emerald-800 block">
                  Espacio Comunitario y Preventivo · 100% Gratuito para Vecinos
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                  Programas Oficiales del Hospital y Galerías de Google Drive
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed text-justify">
                  Elegí cualquiera de los programas activos del Hospital Dr. Mario V. Stivala (Salud Escucha FM Eco Sur 87.9, Vacun-Acción, Corazón Saludable y Stop Diabetes con enlace a Maps, Salud en tu Casa, PAP con calendario en Drive, Consultorio de Demanda Espontánea Triaje Azul y Verde, Consultorio ECNT, Nutrisano y Nodo Test Rápido Sífilis y VIH) para ver su información completa y galería fotográfica en Google Drive.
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {officialProgramsCatalog.map((program) => (
                <OfficialProgramCard
                  key={program.id}
                  program={program}
                  isExpanded={activeProgramId === program.id}
                  onToggleExpand={() =>
                    setActiveProgramId((prev) => (prev === program.id ? null : program.id))
                  }
                  spanFullWhenExpanded={true}
                />
              ))}
            </div>
          </section>

          {/* Comunicación Comunitaria: Salud Escucha FM Eco Sur 87.9 + Instagram Reels @pasantia.lacocha */}
          <section id="instagram-reels-panel" className="space-y-5 pt-4 border-t border-slate-200">
            <div className="bg-linear-to-r from-sky-50 via-white to-purple-50 p-5 sm:p-6 rounded-2xl border border-purple-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-purple-800">
                  <Radio className="w-4 h-4" />
                  <span>Comunicación Comunitaria · Radio, Mail y Redes Sociales</span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-950">
                  Programa Radial &ldquo;Salud Escucha&rdquo; (FM Eco Sur 87.9) y @pasantia.lacocha
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify max-w-3xl">
                  Escuchá las columnas educativas del equipo de salud por FM Eco Sur 87.9, enviá sugerencias de temas al correo oficial de la pasantía y reproducí los Reels educativos directamente abajo.
                </p>
              </div>
              <a
                href="mailto:pasantia.hospitalmariovstivala@gmail.com"
                className="px-4 py-2.5 min-h-[44px] rounded-xl bg-purple-800 hover:bg-purple-900 text-white text-xs font-bold flex items-center gap-2 shrink-0 self-start md:self-center"
              >
                <Mail className="w-4 h-4" />
                <span>Escribir a Salud Escucha</span>
              </a>
            </div>

            <InstagramComunidadCard />
          </section>
        </div>
      )}
    </div>
  );
};

import React, { useState, useRef } from 'react';
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  Building2,
  HeartPulse,
  GraduationCap,
  MapPin,
  BookHeart,
  HelpCircle,
  Salad,
  HeartHandshake,
  ShieldAlert,
  Stethoscope,
  LayoutGrid,
  Users,
  ClipboardList,
} from 'lucide-react';
import { PortalSectionId } from '../data/hospitalData';

interface NavSubItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  description?: string;
}

interface NavSection {
  id: PortalSectionId;
  label: string;
  icon: React.ReactNode;
  subitems: NavSubItem[];
}

interface NavbarProps {
  currentSection: PortalSectionId;
  activeSubtab: string;
  onNavigateSubtab: (section: PortalSectionId, subtab: string) => void;
  onOpenEmergency: () => void;
  textScale: 'normal' | 'large' | 'xlarge';
  onChangeTextScale: (scale: 'normal' | 'large' | 'xlarge') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentSection,
  activeSubtab,
  onNavigateSubtab,
  onOpenEmergency,
  textScale,
  onChangeTextScale,
}) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedSection, setMobileExpandedSection] = useState<string | null>('comunidad');
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const menuSections: NavSection[] = [
    {
      id: 'comunidad',
      label: 'Pacientes y Comunidad',
      icon: <HeartPulse className="w-4 h-4" />,
      subitems: [
        {
          id: 'caps-info',
          label: 'Información de CAPS',
          icon: <MapPin className="w-4 h-4 text-[#054aab]" />,
          description: 'Red de 7 CAPS y CIC rurales del Área Operativa La Cocha',
        },
        {
          id: 'ass-barrios',
          label: 'Agentes (ASS) y Barrios',
          icon: <Users className="w-4 h-4 text-teal-700" />,
          description: 'Buscador por barrio, sector 1 al 5, fotos y WhatsApp directo',
        },
        {
          id: 'cuidados-casa',
          label: 'Pautas de Alarma y Cuidados en Casa',
          icon: <BookHeart className="w-4 h-4 text-amber-700" />,
          description: '19 guías prácticas de colores, pautas urgentes y folletos',
        },
        {
          id: 'rico-y-sano',
          label: 'Rico y Sano (15 Recetas)',
          icon: <Salad className="w-4 h-4 text-emerald-700" />,
          description: 'Alimentación saludable, 4 hábitos y 15 recetas económicas',
        },
        {
          id: 'faq-hospital',
          label: 'Preguntas Frecuentes del Hospital',
          icon: <HelpCircle className="w-4 h-4 text-indigo-700" />,
          description: 'Consultas habituales, DNI, libreta y preparación de estudios',
        },
        {
          id: 'salud-sexual',
          label: 'Salud Sexual y Reproductiva',
          icon: <HeartHandshake className="w-4 h-4 text-rose-700" />,
          description: 'Métodos gratis, consejería, IVE/ILE, PAP y Test Rápido VIH/Sífilis',
        },
      ],
    },
    {
      id: 'servicios',
      label: 'Hospital y Red de Servicios',
      icon: <Building2 className="w-4 h-4" />,
      subitems: [
        {
          id: 'descripcion-hospital',
          label: 'Descripción del Hospital',
          icon: <Building2 className="w-4 h-4 text-[#054aab]" />,
          description: 'Historia, Quiénes Somos, misión, visión y galería Drive',
        },
        {
          id: 'autoridades',
          label: 'Autoridades',
          icon: <Users className="w-4 h-4 text-indigo-700" />,
          description: 'Dirección Dra. Sofía Robles y coordinaciones del área',
        },
        {
          id: 'especialidades-horarios',
          label: 'Especialidades y Horarios',
          icon: <Stethoscope className="w-4 h-4 text-teal-700" />,
          description: 'Consultorios externos, Lab, Vacunatorio, Farmacia y Referencia',
        },
        {
          id: 'guardia',
          label: 'Guardia 24 hs y Triaje',
          icon: <ShieldAlert className="w-4 h-4 text-rose-700" />,
          description: 'Guardia 24 hs, Shockroom y Triaje oficial MSP Tucumán',
        },
        {
          id: 'programas-oficiales',
          label: 'Programas Oficiales y Reels',
          icon: <LayoutGrid className="w-4 h-4 text-emerald-700" />,
          description: 'Programas preventivos, Salud Escucha 87.9 y @pasantia.lacocha',
        },
      ],
    },
    {
      id: 'institucional',
      label: 'Docencia e Investigación UNT',
      icon: <GraduationCap className="w-4 h-4" />,
      subitems: [
        {
          id: 'sede-guia-pfo',
          label: 'Sede Formativa PFO y Guía del Pasante',
          icon: <GraduationCap className="w-4 h-4 text-amber-700" />,
          description: 'Rotación rural UNT, alojamiento, rotantes, ateneos y extensión',
        },
        {
          id: 'nucleos-conceptuales-practicos',
          label: 'Núcleos Conceptuales y Prácticos',
          icon: <ClipboardList className="w-4 h-4 text-amber-700" />,
          description: 'Los 4 núcleos conceptuales y 5 núcleos de prácticas',
        },
      ],
    },
  ];

  const handleMouseEnter = (sectionId: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setOpenDropdown(sectionId);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 180);
  };

  const handleSelectSubitem = (sectionId: PortalSectionId, subtabId: string) => {
    onNavigateSubtab(sectionId, subtabId);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  const textScaleLabel =
    textScale === 'normal'
      ? 'Letra: Normal'
      : textScale === 'large'
        ? 'Letra: Grande'
        : 'Letra: Extra Grande';

  const handleDecreaseTextScale = () => {
    if (textScale === 'xlarge') onChangeTextScale('large');
    else if (textScale === 'large') onChangeTextScale('normal');
  };

  const handleIncreaseTextScale = () => {
    if (textScale === 'normal') onChangeTextScale('large');
    else if (textScale === 'large') onChangeTextScale('xlarge');
  };

  const handleCycleTextScale = () => {
    if (textScale === 'normal') onChangeTextScale('large');
    else if (textScale === 'large') onChangeTextScale('xlarge');
    else onChangeTextScale('normal');
  };

  const renderTextScaleControls = (compact = false) => (
    <div
      className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border-2 border-slate-300 shadow-2xs"
      role="group"
      aria-label="Cambiar tamaño de letra en toda la aplicación"
    >
      <button
        type="button"
        onClick={handleDecreaseTextScale}
        disabled={textScale === 'normal'}
        className={`min-h-[34px] min-w-[36px] px-2 rounded-lg text-[12px] font-extrabold transition-colors flex items-center justify-center whitespace-nowrap shrink-0 ${
          textScale === 'normal'
            ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
            : 'bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 cursor-pointer'
        }`}
        aria-label="Achicar letra"
        title="Achicar letra"
      >
        A -
      </button>

      <button
        type="button"
        onClick={handleCycleTextScale}
        className="min-h-[34px] px-2.5 sm:px-3 rounded-lg bg-[#054aab] hover:bg-[#043b8a] text-white text-[12px] font-extrabold transition-colors flex items-center justify-center whitespace-nowrap shrink-0 cursor-pointer shadow-2xs"
        aria-label={`${textScaleLabel}. Tocar para cambiar el tamaño de letra`}
        title="Tocar para cambiar el tamaño de letra"
      >
        {compact && textScale === 'xlarge' ? 'Letra: Extra' : textScaleLabel}
      </button>

      <button
        type="button"
        onClick={handleIncreaseTextScale}
        disabled={textScale === 'xlarge'}
        className={`min-h-[34px] min-w-[36px] px-2 rounded-lg text-[12px] font-extrabold transition-colors flex items-center justify-center whitespace-nowrap shrink-0 ${
          textScale === 'xlarge'
            ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
            : 'bg-white hover:bg-slate-50 text-[#054aab] border border-[#054aab]/40 cursor-pointer'
        }`}
        aria-label="Aumentar letra"
        title="Aumentar letra"
      >
        + A
      </button>
    </div>
  );

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm print:hidden">
      {/* 1. BARRA SUPERIOR (COMPACTA Y ACCESIBLE EN MÓVIL Y ESCRITORIO) */}
      <div className="bg-white border-b border-slate-200 px-3 sm:px-6 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          {/* Izquierda: Logo + Nombre */}
          <button
            type="button"
            onClick={() => handleSelectSubitem('comunidad', 'cuidados-casa')}
            className="flex items-center gap-2.5 sm:gap-3 text-left focus:outline-none group cursor-pointer min-w-0"
          >
            <div
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden shadow-xs flex items-center justify-center shrink-0 border border-sky-100"
              style={{ backgroundColor: '#0076a6' }}
            >
              <img
                src="/assets/aistudio/558a8e66-bf22-4a73-bce2-7c22cde1a744_44e5f775.JPG"
                alt="Logo Hospital Dr. Mario V. Stivala"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-sm sm:text-lg font-extrabold tracking-tight text-slate-900 group-hover:text-emerald-800 transition-colors truncate">
                Hospital Dr. Mario V. Stivala
              </span>
              <span
                className="text-[10px] sm:text-[11px] font-semibold tracking-wide uppercase truncate"
                style={{ color: '#264593' }}
              >
                La Cocha · Tucumán · SIPROSA
              </span>
            </div>
          </button>

          {/* Derecha: Selector claro de tamaño de texto en escritorio + Redes + Menú móvil */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden md:flex items-center">
              {renderTextScaleControls(false)}
            </div>

            {/* Redes sociales en escritorio */}
            <div className="hidden sm:flex items-center gap-1.5">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full text-white flex items-center justify-center transition-transform hover:scale-105 shadow-xs cursor-pointer"
                style={{ backgroundColor: '#264593' }}
                title="Síguenos en Facebook"
                aria-label="Facebook Hospital Dr. Mario V. Stivala"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/pasantia.lacocha/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full text-white flex items-center justify-center transition-transform hover:scale-105 shadow-xs cursor-pointer"
                style={{ backgroundColor: '#264593' }}
                title="Instagram @pasantia.lacocha"
                aria-label="Instagram Hospital Dr. Mario V. Stivala"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>

            {/* Botón hamburguesa móvil */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-800 hover:text-sky-900 hover:bg-slate-100 focus:outline-none cursor-pointer transition-colors"
              aria-label="Abrir menú de navegación"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Barra móvil dedicada para tamaño de letra visible siempre sin desbordes */}
      <div className="md:hidden bg-slate-50 border-b border-slate-200 px-3 py-1.5 flex items-center justify-between gap-2">
        <span className="text-[11px] font-extrabold text-slate-800 whitespace-nowrap">
          Tamaño de texto:
        </span>
        {renderTextScaleControls(true)}
      </div>

      {/* 2. BARRA DE NAVEGACIÓN PRINCIPAL EN ESCRITORIO (3 MÓDULOS) */}
      <div className="hidden lg:block bg-slate-50 border-t border-slate-200 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <nav className="flex items-center gap-2" aria-label="Navegación principal por módulos">
            {menuSections.map((sec) => {
              const isSectionActive = currentSection === sec.id;
              const isDropdownOpen = openDropdown === sec.id;

              return (
                <div
                  key={sec.id}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(sec.id)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectSubitem(sec.id, sec.subitems[0].id)}
                    className={`flex items-center gap-2 px-4 py-3 text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                      isSectionActive
                        ? 'border-emerald-700 text-emerald-900 bg-white'
                        : 'border-transparent text-slate-700 hover:text-emerald-800 hover:bg-slate-100/80'
                    }`}
                  >
                    <span className={isSectionActive ? 'text-emerald-800' : 'text-slate-700'}>
                      {sec.icon}
                    </span>
                    <span>{sec.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-700 transition-transform duration-200 ${
                        isDropdownOpen ? 'rotate-180 text-emerald-700' : ''
                      }`}
                    />
                  </button>

                  {isDropdownOpen && (
                    <div
                      className="absolute top-full left-0 w-84 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-fadeIn"
                      onMouseEnter={() => handleMouseEnter(sec.id)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="px-3.5 py-1.5 border-b border-slate-200 text-[11px] font-extrabold text-slate-700 uppercase tracking-wider">
                        {sec.label}
                      </div>
                      <div className="py-1">
                        {sec.subitems.map((sub) => {
                          const isSubActive = isSectionActive && activeSubtab === sub.id;

                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => handleSelectSubitem(sec.id, sub.id)}
                              className={`w-full text-left px-3.5 py-2.5 flex items-start gap-3 transition-colors cursor-pointer group ${
                                isSubActive
                                  ? 'bg-emerald-50 text-emerald-950 font-semibold'
                                  : 'hover:bg-slate-50 text-slate-800'
                              }`}
                            >
                              <div className="mt-0.5 p-1.5 rounded-md bg-slate-100 group-hover:bg-white transition-colors shrink-0">
                                {sub.icon}
                              </div>
                              <div className="min-w-0">
                                <span className="text-xs font-bold block text-slate-950 group-hover:text-emerald-800">
                                  {sub.label}
                                </span>
                                {sub.description && (
                                  <span className="text-[11px] text-slate-700 font-medium block line-clamp-2 mt-0.5">
                                    {sub.description}
                                  </span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Menú Móvil Desplegable */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3 shadow-xl max-h-[80vh] overflow-y-auto">
          <div className="space-y-1.5">
            {menuSections.map((sec) => {
              const isExpanded = mobileExpandedSection === sec.id;
              const isSectionActive = currentSection === sec.id;

              return (
                <div key={sec.id} className="border border-slate-200 rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMobileExpandedSection(isExpanded ? null : sec.id)}
                    className={`w-full flex items-center justify-between p-3.5 text-sm font-extrabold text-left transition-colors ${
                      isSectionActive ? 'bg-emerald-50 text-emerald-950' : 'bg-slate-50 text-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-emerald-700">{sec.icon}</span>
                      <span>{sec.label}</span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 transition-transform ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isExpanded && (
                    <div className="bg-white p-1.5 divide-y divide-slate-100 space-y-1">
                      {sec.subitems.map((sub) => (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => handleSelectSubitem(sec.id, sub.id)}
                          className={`w-full text-left p-3 min-h-[44px] rounded-lg flex items-center gap-2.5 text-xs sm:text-sm transition-colors ${
                            isSectionActive && activeSubtab === sub.id
                              ? 'bg-emerald-100/70 font-bold text-emerald-950'
                              : 'hover:bg-slate-50 text-slate-800'
                          }`}
                        >
                          {sub.icon}
                          <span>{sub.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-1">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEmergency();
              }}
              className="w-full py-3 min-h-[48px] bg-rose-700 hover:bg-rose-800 text-white rounded-xl text-sm font-extrabold flex items-center justify-center gap-2 shadow-xs"
            >
              <Phone className="w-4 h-4" />
              <span>Guardia Médica 24hs: (03865) 498-120</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

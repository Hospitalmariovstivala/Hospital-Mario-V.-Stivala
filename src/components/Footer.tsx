import React from 'react';
import {
  MapPin,
  Mail,
  Building2,
  HeartPulse,
  GraduationCap,
  ArrowUp,
  Info,
} from 'lucide-react';
import { hospitalGeneralInfo, PortalSectionId } from '../data/hospitalData';

interface FooterProps {
  onNavigate: (section: PortalSectionId) => void;
  onOpenEmergency: () => void;
  onOpenDonar: () => void;
  onOpenContacto: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
}) => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-200 pt-12 pb-28 sm:pb-24 border-t border-slate-800 print:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Información Institucional */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-sky-600 text-white flex items-center justify-center font-bold text-lg shrink-0">
                +
              </div>
              <div>
                <h3 className="text-base font-bold text-white tracking-tight leading-snug">
                  Hospital Dr. Mario V. Stivala
                </h3>
                <p className="text-xs text-sky-300 font-medium">
                  Área Operativa La Cocha · Tucumán
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed text-justify">
              Hospital Dr. Mario V. Stivala — Área Operativa La Cocha (Ministerio de Salud Pública de Tucumán / SIPROSA) en articulación docente-asistencial con la Universidad Nacional de Tucumán (UNT).
            </p>
            <div className="pt-1 text-xs text-slate-200 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-sky-300 shrink-0" />
              <span>Av. San Martín s/n, La Cocha (CP 4162)</span>
            </div>
          </div>

          {/* Navegación Rápida (3 Módulos) */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Los 3 Módulos del Portal
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('comunidad')}
                  className="min-h-[36px] py-1 hover:text-white transition-colors flex items-center gap-2 cursor-pointer text-emerald-300 font-semibold text-left"
                >
                  <HeartPulse className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>1. Pacientes y Comunidad</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('servicios')}
                  className="min-h-[36px] py-1 hover:text-white transition-colors flex items-center gap-2 cursor-pointer text-slate-200 text-left"
                >
                  <Building2 className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>2. Hospital y Red de Servicios</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('institucional')}
                  className="min-h-[36px] py-1 hover:text-white transition-colors flex items-center gap-2 cursor-pointer text-slate-200 text-left"
                >
                  <GraduationCap className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>3. Institucional, Docencia e Investigación</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contacto Directo Pasantía Rural UNT */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Pasantía Rural · Facultad de Medicina UNT
            </h4>
            <p className="text-xs text-slate-200 leading-relaxed text-justify">
              Convenio docente-asistencial entre la Universidad Nacional de Tucumán (UNT) y el Hospital Dr. Mario V. Stivala para la formación médica comunitaria y el trabajo territorial en La Cocha.
            </p>
            <div className="p-3.5 bg-slate-800/90 border border-amber-700/70 rounded-xl space-y-2">
              <span className="text-xs text-amber-200 font-semibold flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Consultas y contacto Pasantía Rural:</span>
              </span>
              <a
                href={`mailto:${hospitalGeneralInfo.emailPasantia}`}
                aria-label="Enviar correo a la Pasantía Rural a pasantia.hospitalmariovstivala@gmail.com"
                className="min-h-[44px] px-3 py-2 rounded-lg bg-amber-700 hover:bg-amber-600 text-white text-xs font-bold flex items-center gap-2 transition-colors focus-visible:outline-2 focus-visible:outline-amber-300 break-all"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{hospitalGeneralInfo.emailPasantia}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Nota de Uso Comunitario + Botón Volver Arriba */}
        <div className="pt-6 border-t border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-2.5 max-w-3xl text-xs text-slate-200 leading-relaxed">
            <Info className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
            <p>
              Los contenidos, guías y materiales educativos de este portal tienen fines exclusivamente informativos, de orientación y prevención en salud comunitaria; no reemplazan la consulta médica presencial ni la atención de urgencias.
            </p>
          </div>

          <button
            type="button"
            onClick={handleScrollToTop}
            aria-label="Volver al inicio de la página"
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-bold inline-flex items-center justify-center gap-2 shrink-0 transition-colors cursor-pointer self-start md:self-auto"
          >
            <ArrowUp className="w-4 h-4 text-sky-300" />
            <span>Volver arriba</span>
          </button>
        </div>

        {/* Créditos Institucionales y Derechos de Autor */}
        <div className="pt-5 border-t border-slate-800/80 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs text-slate-300">
          <p className="font-semibold text-white">
            © 2026 — Desarrollado por Andrea Lorena Urquiza (Pasantía Rural — Facultad de Medicina, UNT). Todos los derechos reservados.
          </p>
          <p className="text-slate-300 leading-relaxed">
            Hospital Dr. Mario V. Stivala — Área Operativa La Cocha (Ministerio de Salud Pública de Tucumán / SIPROSA) · Universidad Nacional de Tucumán (UNT)
          </p>
        </div>
      </div>
    </footer>
  );
};


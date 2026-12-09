import React from 'react';
import {
  ShieldAlert,
  AlertTriangle,
  Clock,
  Activity,
  Stethoscope,
  Phone,
  ExternalLink,
  Info,
  Building2,
} from 'lucide-react';
import {
  guardiaTriageLevels,
  guardiaTriageInfo,
  hospitalGeneralInfo,
  GuardiaTriageLevel,
} from '../data/hospitalData';

interface GuardiaTriageBoardProps {
  variant?: 'full' | 'compact';
  onOpenEmergency?: () => void;
}

const getToneClasses = (toneKey: GuardiaTriageLevel['toneKey']) => {
  switch (toneKey) {
    case 'red':
      return {
        band: 'bg-red-600 text-white',
        cardBorder: 'border-red-600',
        bodyBg: 'bg-red-50/70',
        subLabel: 'text-red-100',
        detailHeading: 'text-red-950',
        icon: <ShieldAlert className="w-6 h-6 shrink-0 text-white" aria-hidden="true" />,
      };
    case 'orange':
      return {
        band: 'bg-orange-500 text-slate-950',
        cardBorder: 'border-orange-500',
        bodyBg: 'bg-orange-50/70',
        subLabel: 'text-slate-900',
        detailHeading: 'text-orange-950',
        icon: <AlertTriangle className="w-6 h-6 shrink-0 text-slate-950" aria-hidden="true" />,
      };
    case 'yellow':
      return {
        band: 'bg-yellow-400 text-slate-950',
        cardBorder: 'border-yellow-500',
        bodyBg: 'bg-yellow-50/70',
        subLabel: 'text-slate-900',
        detailHeading: 'text-yellow-950',
        icon: <Clock className="w-6 h-6 shrink-0 text-slate-950" aria-hidden="true" />,
      };
    case 'green':
      return {
        band: 'bg-green-700 text-white',
        cardBorder: 'border-green-700',
        bodyBg: 'bg-green-50/70',
        subLabel: 'text-green-100',
        detailHeading: 'text-green-950',
        icon: <Activity className="w-6 h-6 shrink-0 text-white" aria-hidden="true" />,
      };
    case 'blue':
    default:
      return {
        band: 'bg-blue-700 text-white',
        cardBorder: 'border-blue-700',
        bodyBg: 'bg-blue-50/70',
        subLabel: 'text-blue-100',
        detailHeading: 'text-blue-950',
        icon: <Stethoscope className="w-6 h-6 shrink-0 text-white" aria-hidden="true" />,
      };
  }
};

export const GuardiaTriageBoard: React.FC<GuardiaTriageBoardProps> = ({
  variant = 'full',
  onOpenEmergency,
}) => {
  const isCompact = variant === 'compact';

  return (
    <section
      aria-label="Prioridad de Atención (Triaje) en Guardia"
      className={
        isCompact
          ? 'space-y-4'
          : 'bg-white p-5 sm:p-8 rounded-3xl border-2 border-slate-200 shadow-xs space-y-6'
      }
    >
      {/* Encabezado */}
      {!isCompact ? (
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-rose-800">
              <span>Guardia Médica 24 Horas</span>
              <span aria-hidden="true">·</span>
              <span>Sistema Oficial de Triaje</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight text-balance">
              {guardiaTriageInfo.title}
            </h3>
            <p className="text-sm sm:text-base text-slate-700 max-w-3xl leading-relaxed">
              Conocé los 5 colores de clasificación médica en la Guardia del Hospital Dr. Mario V. Stivala y los tiempos estimados de atención según la urgencia de cada paciente.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {onOpenEmergency ? (
              <button
                type="button"
                onClick={onOpenEmergency}
                className="px-5 py-3 min-h-[52px] bg-rose-600 hover:bg-rose-700 text-white font-extrabold rounded-2xl text-sm sm:text-base flex items-center gap-2 cursor-pointer shadow-xs transition-colors whitespace-nowrap"
              >
                <Phone className="w-5 h-5 shrink-0" />
                <span className="tabular-nums">Guardia 24hs: {hospitalGeneralInfo.phoneEmergencies}</span>
              </button>
            ) : (
              <a
                href={`tel:+54${hospitalGeneralInfo.phoneEmergencies.replace(/\D/g, '')}`}
                className="px-5 py-3 min-h-[52px] bg-rose-600 hover:bg-rose-700 text-white font-extrabold rounded-2xl text-sm sm:text-base flex items-center gap-2 shadow-xs transition-colors whitespace-nowrap"
              >
                <Phone className="w-5 h-5 shrink-0" />
                <span className="tabular-nums">Guardia 24hs: {hospitalGeneralInfo.phoneEmergencies}</span>
              </a>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-1">
          <h4 className="text-base sm:text-lg font-extrabold text-slate-950 flex items-center gap-2">
            <Clock className="w-5 h-5 text-rose-700 shrink-0" aria-hidden="true" />
            <span>{guardiaTriageInfo.title}</span>
          </h4>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Clasificación oficial en 5 niveles de gravedad del Ministerio de Salud Pública de Tucumán:
          </p>
        </div>
      )}

      {/* Aviso Destacado Obligatorio */}
      <div
        role="note"
        className={`bg-slate-950 text-white rounded-2xl border-2 border-slate-800 flex items-center gap-3.5 ${
          isCompact ? 'p-3.5 sm:p-4' : 'p-5 sm:p-6'
        }`}
      >
        <div
          className={`rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 ${
            isCompact ? 'w-10 h-10' : 'w-12 h-12 sm:w-14 sm:h-14'
          }`}
        >
          <AlertTriangle className={isCompact ? 'w-6 h-6' : 'w-7 h-7'} aria-hidden="true" />
        </div>
        <p
          className={`font-extrabold tracking-wide leading-snug text-white ${
            isCompact ? 'text-sm sm:text-base' : 'text-lg sm:text-xl md:text-2xl'
          }`}
        >
          {guardiaTriageInfo.mandatoryNotice}
        </p>
      </div>

      {/* Cabecera de columnas en escritorio (solo vista completa) */}
      {!isCompact && (
        <div
          aria-hidden="true"
          className="hidden md:grid md:grid-cols-12 gap-4 px-5 py-2.5 bg-slate-100 rounded-xl border border-slate-200 text-xs font-extrabold uppercase tracking-wider text-slate-700"
        >
          <div className="col-span-5">Nivel y Categoría</div>
          <div className="col-span-3 text-center">Color Oficial</div>
          <div className="col-span-4 text-right">Tiempo Estimado de Espera</div>
        </div>
      )}

      {/* Filas / Tarjetas de los 5 Niveles Oficiales */}
      <div className={isCompact ? 'space-y-2.5' : 'space-y-3.5'}>
        {guardiaTriageLevels.map((level) => {
          const tone = getToneClasses(level.toneKey);
          return (
            <article
              key={level.id}
              className={`rounded-2xl border-2 overflow-hidden shadow-2xs ${tone.cardBorder}`}
            >
              {/* Franja Oficial con Categoría | Color | Tiempo de Espera */}
              <div
                className={`${tone.band} ${
                  isCompact ? 'px-3.5 py-2.5' : 'px-4 py-3.5 sm:px-6 sm:py-4'
                } grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-start md:items-center`}
              >
                {/* Categoría */}
                <div className="md:col-span-5 flex items-center gap-3">
                  {tone.icon}
                  <div className="min-w-0">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider block ${tone.subLabel}`}
                    >
                      Nivel {level.order} · Prioridad
                    </span>
                    <h4
                      className={`font-extrabold tracking-tight leading-tight ${
                        isCompact ? 'text-base sm:text-lg' : 'text-xl sm:text-2xl'
                      }`}
                    >
                      {level.category}
                    </h4>
                  </div>
                </div>

                {/* Color y Tiempo de Espera (en móvil en fila clara; en desktop columnas separadas) */}
                <div className="md:col-span-3 flex md:justify-center items-center">
                  <span
                    className={`font-extrabold uppercase tracking-wider ${
                      isCompact ? 'text-sm sm:text-base' : 'text-base sm:text-xl'
                    }`}
                  >
                    COLOR {level.colorName}
                  </span>
                </div>

                <div className="md:col-span-4 flex md:justify-end items-center">
                  <span
                    className={`font-extrabold uppercase tracking-wide tabular-nums md:text-right ${
                      isCompact ? 'text-sm sm:text-base' : 'text-lg sm:text-xl'
                    }`}
                  >
                    {level.waitTime}
                  </span>
                </div>
              </div>

              {/* Explicación didáctica y ejemplos cotidianos en alto contraste */}
              <div
                className={`${tone.bodyBg} bg-white ${
                  isCompact ? 'px-3.5 py-2.5 text-xs' : 'px-4 py-3.5 sm:px-6 sm:py-4 text-sm sm:text-base'
                } text-slate-900 space-y-1`}
              >
                <p className={`font-extrabold leading-snug ${tone.detailHeading}`}>
                  {level.communitySummary}
                </p>
                <p className="text-slate-800 leading-relaxed">
                  <strong className="text-slate-950">Ejemplos frecuentes: </strong>
                  {level.examples}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Explicación Comunitaria y Pie Institucional */}
      <div
        className={`rounded-2xl border border-slate-200 bg-slate-50 ${
          isCompact ? 'p-3.5 space-y-2.5 text-xs' : 'p-5 sm:p-6 space-y-4 text-sm sm:text-base'
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-sky-800 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <strong className="text-slate-950 block font-extrabold">
                {guardiaTriageInfo.howItWorksTitle}
              </strong>
              <p className="text-slate-800 leading-relaxed">
                {guardiaTriageInfo.communityExplanation}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Building2 className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <strong className="text-slate-950 block font-extrabold">
                ¿Cuándo ir a Consultorios Externos o al CAPS?
              </strong>
              <p className="text-slate-800 leading-relaxed">
                {guardiaTriageInfo.whenConsultoriosOrCaps}
              </p>
            </div>
          </div>
        </div>

        {/* Pie Institucional Oficial */}
        <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-slate-700">
          <div className="font-bold text-slate-900">
            Fuente oficial: {guardiaTriageInfo.institutionName}
          </div>
          <a
            href={guardiaTriageInfo.institutionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-extrabold text-sky-800 hover:text-sky-950 underline underline-offset-2"
          >
            <span>{guardiaTriageInfo.institutionUrlLabel}</span>
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

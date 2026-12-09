import React, { useState, useEffect } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ShieldAlert,
  Thermometer,
  Wind,
  Droplets,
  Activity,
  Utensils,
  CloudFog,
  Bath,
  Bug,
  Footprints,
  Flame,
  Snowflake,
  Zap,
  Droplet,
  Flower2,
  Sun,
  Soup,
  Waves,
  GlassWater,
  Eye,
  Lightbulb,
  Volume2,
  Square,
} from 'lucide-react';
import { HomeCareGuide19 } from '../data/hospitalData';

interface HomeCareGuideCardProps {
  guide: HomeCareGuide19;
  isOpen: boolean;
  onToggle: () => void;
}

interface GuidePalette {
  cardBorderIdle: string;
  cardBorderOpen: string;
  headerIdle: string;
  headerOpen: string;
  iconBoxIdle: string;
  iconBoxOpen: string;
  numIdle: string;
  ctaIdle: string;
  ctaOpen: string;
  visualBox: string;
  checkIcon: string;
}

const getGuidePalette = (key: HomeCareGuide19['colorKey']): GuidePalette => {
  switch (key) {
    case 'blue':
      return {
        cardBorderIdle: 'border-blue-300 hover:border-blue-500',
        cardBorderOpen: 'border-blue-600 shadow-lg',
        headerIdle: 'bg-blue-50 hover:bg-blue-100/80 text-slate-950',
        headerOpen: 'bg-blue-800 text-white',
        iconBoxIdle: 'bg-blue-800 text-white',
        iconBoxOpen: 'bg-white text-blue-900',
        numIdle: 'text-blue-900',
        ctaIdle: 'bg-white text-blue-950 border-blue-300',
        ctaOpen: 'bg-blue-950/60 text-white border-blue-400/50',
        visualBox: 'bg-blue-50 border-blue-200 text-blue-950',
        checkIcon: 'text-blue-700',
      };
    case 'teal':
      return {
        cardBorderIdle: 'border-teal-300 hover:border-teal-500',
        cardBorderOpen: 'border-teal-600 shadow-lg',
        headerIdle: 'bg-teal-50 hover:bg-teal-100/80 text-slate-950',
        headerOpen: 'bg-teal-800 text-white',
        iconBoxIdle: 'bg-teal-800 text-white',
        iconBoxOpen: 'bg-white text-teal-900',
        numIdle: 'text-teal-900',
        ctaIdle: 'bg-white text-teal-950 border-teal-300',
        ctaOpen: 'bg-teal-950/60 text-white border-teal-400/50',
        visualBox: 'bg-teal-50 border-teal-200 text-teal-950',
        checkIcon: 'text-teal-700',
      };
    case 'sky':
      return {
        cardBorderIdle: 'border-sky-300 hover:border-sky-500',
        cardBorderOpen: 'border-sky-600 shadow-lg',
        headerIdle: 'bg-sky-50 hover:bg-sky-100/80 text-slate-950',
        headerOpen: 'bg-sky-800 text-white',
        iconBoxIdle: 'bg-sky-800 text-white',
        iconBoxOpen: 'bg-white text-sky-900',
        numIdle: 'text-sky-900',
        ctaIdle: 'bg-white text-sky-950 border-sky-300',
        ctaOpen: 'bg-sky-950/60 text-white border-sky-400/50',
        visualBox: 'bg-sky-50 border-sky-200 text-sky-950',
        checkIcon: 'text-sky-700',
      };
    case 'amber':
      return {
        cardBorderIdle: 'border-amber-300 hover:border-amber-500',
        cardBorderOpen: 'border-amber-600 shadow-lg',
        headerIdle: 'bg-amber-50 hover:bg-amber-100/80 text-slate-950',
        headerOpen: 'bg-amber-800 text-white',
        iconBoxIdle: 'bg-amber-800 text-white',
        iconBoxOpen: 'bg-white text-amber-900',
        numIdle: 'text-amber-950',
        ctaIdle: 'bg-white text-amber-950 border-amber-300',
        ctaOpen: 'bg-amber-950/60 text-white border-amber-400/50',
        visualBox: 'bg-amber-50 border-amber-200 text-amber-950',
        checkIcon: 'text-amber-800',
      };
    case 'emerald':
      return {
        cardBorderIdle: 'border-emerald-300 hover:border-emerald-500',
        cardBorderOpen: 'border-emerald-600 shadow-lg',
        headerIdle: 'bg-emerald-50 hover:bg-emerald-100/80 text-slate-950',
        headerOpen: 'bg-emerald-800 text-white',
        iconBoxIdle: 'bg-emerald-800 text-white',
        iconBoxOpen: 'bg-white text-emerald-900',
        numIdle: 'text-emerald-900',
        ctaIdle: 'bg-white text-emerald-950 border-emerald-300',
        ctaOpen: 'bg-emerald-950/60 text-white border-emerald-400/50',
        visualBox: 'bg-emerald-50 border-emerald-200 text-emerald-950',
        checkIcon: 'text-emerald-700',
      };
    case 'indigo':
      return {
        cardBorderIdle: 'border-indigo-300 hover:border-indigo-500',
        cardBorderOpen: 'border-indigo-600 shadow-lg',
        headerIdle: 'bg-indigo-50 hover:bg-indigo-100/80 text-slate-950',
        headerOpen: 'bg-indigo-800 text-white',
        iconBoxIdle: 'bg-indigo-800 text-white',
        iconBoxOpen: 'bg-white text-indigo-900',
        numIdle: 'text-indigo-900',
        ctaIdle: 'bg-white text-indigo-950 border-indigo-300',
        ctaOpen: 'bg-indigo-950/60 text-white border-indigo-400/50',
        visualBox: 'bg-indigo-50 border-indigo-200 text-indigo-950',
        checkIcon: 'text-indigo-700',
      };
    case 'violet':
      return {
        cardBorderIdle: 'border-violet-300 hover:border-violet-500',
        cardBorderOpen: 'border-violet-600 shadow-lg',
        headerIdle: 'bg-violet-50 hover:bg-violet-100/80 text-slate-950',
        headerOpen: 'bg-violet-800 text-white',
        iconBoxIdle: 'bg-violet-800 text-white',
        iconBoxOpen: 'bg-white text-violet-900',
        numIdle: 'text-violet-900',
        ctaIdle: 'bg-white text-violet-950 border-violet-300',
        ctaOpen: 'bg-violet-950/60 text-white border-violet-400/50',
        visualBox: 'bg-violet-50 border-violet-200 text-violet-950',
        checkIcon: 'text-violet-700',
      };
    case 'rose':
      return {
        cardBorderIdle: 'border-rose-300 hover:border-rose-500',
        cardBorderOpen: 'border-rose-600 shadow-lg',
        headerIdle: 'bg-rose-50 hover:bg-rose-100/80 text-slate-950',
        headerOpen: 'bg-rose-800 text-white',
        iconBoxIdle: 'bg-rose-800 text-white',
        iconBoxOpen: 'bg-white text-rose-900',
        numIdle: 'text-rose-900',
        ctaIdle: 'bg-white text-rose-950 border-rose-300',
        ctaOpen: 'bg-rose-950/60 text-white border-rose-400/50',
        visualBox: 'bg-rose-50 border-rose-200 text-rose-950',
        checkIcon: 'text-rose-700',
      };
    case 'orange':
      return {
        cardBorderIdle: 'border-orange-300 hover:border-orange-500',
        cardBorderOpen: 'border-orange-600 shadow-lg',
        headerIdle: 'bg-orange-50 hover:bg-orange-100/80 text-slate-950',
        headerOpen: 'bg-orange-800 text-white',
        iconBoxIdle: 'bg-orange-800 text-white',
        iconBoxOpen: 'bg-white text-orange-900',
        numIdle: 'text-orange-950',
        ctaIdle: 'bg-white text-orange-950 border-orange-300',
        ctaOpen: 'bg-orange-950/60 text-white border-orange-400/50',
        visualBox: 'bg-orange-50 border-orange-200 text-orange-950',
        checkIcon: 'text-orange-700',
      };
    case 'green':
    default:
      return {
        cardBorderIdle: 'border-green-300 hover:border-green-500',
        cardBorderOpen: 'border-green-600 shadow-lg',
        headerIdle: 'bg-green-50 hover:bg-green-100/80 text-slate-950',
        headerOpen: 'bg-green-800 text-white',
        iconBoxIdle: 'bg-green-800 text-white',
        iconBoxOpen: 'bg-white text-green-900',
        numIdle: 'text-green-900',
        ctaIdle: 'bg-white text-green-950 border-green-300',
        ctaOpen: 'bg-green-950/60 text-white border-green-400/50',
        visualBox: 'bg-green-50 border-green-200 text-green-950',
        checkIcon: 'text-green-700',
      };
  }
};

const getGuideIcon = (id: number) => {
  switch (id) {
    case 1:
      return <Thermometer className="w-7 h-7" />;
    case 2:
      return <Wind className="w-7 h-7" />;
    case 3:
      return <Droplets className="w-7 h-7" />;
    case 4:
      return <Activity className="w-7 h-7" />;
    case 5:
      return <Utensils className="w-7 h-7" />;
    case 6:
      return <CloudFog className="w-7 h-7" />;
    case 7:
      return <Bath className="w-7 h-7" />;
    case 8:
    case 9:
      return <Bug className="w-7 h-7" />;
    case 10:
      return <Footprints className="w-7 h-7" />;
    case 11:
      return <Flame className="w-7 h-7" />;
    case 12:
      return <Snowflake className="w-7 h-7" />;
    case 13:
      return <Zap className="w-7 h-7" />;
    case 14:
      return <Droplet className="w-7 h-7" />;
    case 15:
      return <Flower2 className="w-7 h-7" />;
    case 16:
      return <Sun className="w-7 h-7" />;
    case 17:
      return <Soup className="w-7 h-7" />;
    case 18:
      return <Waves className="w-7 h-7" />;
    case 19:
    default:
      return <GlassWater className="w-7 h-7" />;
  }
};

export const HomeCareGuideCard: React.FC<HomeCareGuideCardProps> = ({
  guide,
  isOpen,
  onToggle,
}) => {
  const palette = getGuidePalette(guide.colorKey);
  const formattedNumber = String(guide.id).padStart(2, '0');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    if (!isOpen && isSpeaking && canSpeak) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [isOpen, isSpeaking, canSpeak]);

  useEffect(() => {
    return () => {
      if (canSpeak) {
        window.speechSynthesis.cancel();
      }
    };
  }, [canSpeak]);

  const handleToggleSpeech = () => {
    if (!canSpeak) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const parts = [
      guide.title,
      guide.careHeading,
      ...guide.careItems,
      guide.extraTip ? `Consejo adicional: ${guide.extraTip}` : '',
      guide.urgentItems && guide.urgentItems.length > 0
        ? `${guide.urgentHeading || 'Vuelva urgente a la guardia si'}: ${guide.urgentItems.join('. ')}`
        : '',
    ].filter(Boolean);
    const utterance = new SpeechSynthesisUtterance(parts.join('. '));
    utterance.lang = 'es-AR';
    utterance.rate = 0.96;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <article
      id={`home-care-${guide.id}`}
      className={`rounded-3xl border-2 transition-all overflow-hidden bg-white ${
        isOpen ? `${palette.cardBorderOpen} md:col-span-2` : palette.cardBorderIdle
      }`}
    >
      {/* Large Colorful Interactive Button */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={`w-full min-h-[76px] text-left p-4 sm:p-5 flex items-center justify-between gap-3 sm:gap-4 transition-colors cursor-pointer ${
          isOpen ? palette.headerOpen : palette.headerIdle
        }`}
      >
        <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
          <div
            className={`w-13 h-13 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-xs ${
              isOpen ? palette.iconBoxOpen : palette.iconBoxIdle
            }`}
          >
            {getGuideIcon(guide.id)}
          </div>

          <div className="min-w-0 space-y-1">
            <div
              className={`flex flex-wrap items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-wide ${
                isOpen ? 'text-white/90' : palette.numIdle
              }`}
            >
              <span className="tabular-nums">Guía {formattedNumber}</span>
              <span aria-hidden="true">·</span>
              <span aria-hidden="true">{guide.emoji}</span>
              {guide.urgentItems && guide.urgentItems.length > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Con pautas de Guardia</span>
                </>
              )}
            </div>

            <h3
              className={`text-base sm:text-lg lg:text-xl font-extrabold leading-snug ${
                isOpen ? 'text-white' : 'text-slate-950'
              }`}
            >
              {guide.title}
            </h3>
          </div>
        </div>

        <span
          className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-extrabold flex items-center gap-1.5 shrink-0 whitespace-nowrap transition-colors ${
            isOpen ? palette.ctaOpen : palette.ctaIdle
          }`}
        >
          <span className="hidden sm:inline">{isOpen ? 'Cerrar' : 'Abrir guía'}</span>
          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </span>
      </button>

      {/* Expanded Guide Content */}
      {isOpen && (
        <div className="p-5 sm:p-7 space-y-6 bg-white border-t border-slate-200 animate-fadeIn">
          {/* Sugerencia Visual + Botón de Audio Accesible */}
          <div
            className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 text-sm sm:text-base ${palette.visualBox}`}
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-white border border-black/10 flex items-center justify-center shrink-0 text-xl">
                <span aria-hidden="true">{guide.emoji}</span>
              </div>
              <div className="text-left">
                <span className="font-extrabold uppercase text-xs tracking-wider flex items-center gap-1.5">
                  <Eye className="w-4 h-4" />
                  Sugerencia visual para identificar este cuidado
                </span>
                <p className="font-bold leading-snug mt-0.5">{guide.visualSuggestion}</p>
              </div>
            </div>

            {canSpeak && (
              <button
                type="button"
                onClick={handleToggleSpeech}
                className={`px-4 py-2.5 min-h-[44px] rounded-xl border-2 text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 shrink-0 cursor-pointer transition-colors ${
                  isSpeaking
                    ? 'bg-rose-700 text-white border-rose-800'
                    : 'bg-white hover:bg-slate-50 text-slate-900 border-black/15'
                }`}
              >
                {isSpeaking ? (
                  <>
                    <Square className="w-4 h-4 fill-current" />
                    <span>Detener audio</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4" />
                    <span>Escuchar guía</span>
                  </>
                )}
              </button>
            )}
          </div>

          <div
            className={`grid grid-cols-1 ${
              guide.urgentItems && guide.urgentItems.length > 0 ? 'lg:grid-cols-2' : ''
            } gap-5 items-start`}
          >
            {/* Cuidados en Casa / Pasos */}
            <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-5 space-y-3.5">
              <h4 className="text-lg sm:text-xl font-extrabold text-slate-950">
                {guide.careHeading}
              </h4>
              <ul className="space-y-3 text-base sm:text-[17px] text-slate-900 leading-relaxed">
                {guide.careItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className={`w-6 h-6 shrink-0 mt-0.5 ${palette.checkIcon}`} />
                    <span className="text-left">{item}</span>
                  </li>
                ))}
              </ul>

              {guide.extraTip && (
                <div className="mt-4 p-4 bg-emerald-50 border border-emerald-300 rounded-2xl flex items-start gap-3 text-emerald-950 text-base">
                  <Lightbulb className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                  <span className="font-semibold text-left leading-relaxed">{guide.extraTip}</span>
                </div>
              )}
            </div>

            {/* Pautas de Alarma Urgente a la Guardia */}
            {guide.urgentItems && guide.urgentItems.length > 0 && (
              <div className="bg-rose-50 border-2 border-rose-500 rounded-2xl p-5 space-y-3.5 shadow-xs">
                <div className="flex items-center gap-2.5 text-rose-900">
                  <ShieldAlert className="w-7 h-7 text-rose-700 shrink-0" />
                  <h4 className="text-lg sm:text-xl font-extrabold uppercase tracking-tight text-rose-950">
                    {guide.urgentHeading || 'VUELVA URGENTE A LA GUARDIA SI:'}
                  </h4>
                </div>
                <ul className="space-y-2.5 text-base sm:text-[17px] font-bold text-rose-950 leading-relaxed">
                  {guide.urgentItems.map((uItem, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-rose-700 font-black mt-0.5" aria-hidden="true">
                        •
                      </span>
                      <span className="text-left">{uItem}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-slate-200 flex justify-end">
            <button
              type="button"
              onClick={onToggle}
              className="px-5 py-2.5 min-h-[48px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-sm sm:text-base flex items-center gap-2 cursor-pointer transition-colors"
            >
              <ChevronUp className="w-4 h-4" />
              <span>Cerrar esta guía</span>
            </button>
          </div>
        </div>
      )}
    </article>
  );
};

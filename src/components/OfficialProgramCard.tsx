import React, { useMemo } from 'react';
import {
  CheckCircle,
  AlertTriangle,
  ExternalLink,
  Mail,
  MapPin,
  Globe,
  FolderOpen,
  ChevronDown,
  ChevronUp,
  Radio,
  Syringe,
  HeartPulse,
  Home,
  ShieldCheck,
  Stethoscope,
  Activity,
  Apple,
  HeartHandshake,
} from 'lucide-react';
import { OfficialProgramItem } from '../data/hospitalData';
import { DrivePhotoCarousel, LOCAL_FALLBACK_PHOTOS, DrivePhoto } from './DrivePhotoCarousel';

interface OfficialProgramCardProps {
  program: OfficialProgramItem;
  isExpanded: boolean;
  onToggleExpand: () => void;
  spanFullWhenExpanded?: boolean;
}

interface ProgramColorPalette {
  cardBorderIdle: string;
  cardBorderOpen: string;
  headerIdle: string;
  headerOpen: string;
  iconBoxIdle: string;
  iconBoxOpen: string;
  metaIdle: string;
  titleIdle: string;
  scheduleIdle: string;
  ctaBoxIdle: string;
  ctaBoxOpen: string;
  summaryStrip: string;
  checkColor: string;
  highlightBox: string;
}

const getProgramPalette = (id: string): ProgramColorPalette => {
  switch (id) {
    case 'prog-01-salud-escucha':
      return {
        cardBorderIdle: 'border-blue-300 hover:border-blue-500',
        cardBorderOpen: 'border-blue-600 shadow-lg',
        headerIdle: 'bg-blue-50/90 hover:bg-blue-100/80 text-slate-950',
        headerOpen: 'bg-blue-800 text-white',
        iconBoxIdle: 'bg-blue-800 text-white shadow-xs',
        iconBoxOpen: 'bg-white text-blue-900 shadow-xs',
        metaIdle: 'text-blue-900',
        titleIdle: 'text-slate-950',
        scheduleIdle: 'text-blue-950/85',
        ctaBoxIdle: 'bg-white text-blue-950 border-blue-300',
        ctaBoxOpen: 'bg-blue-950/60 text-white border-blue-400/50',
        summaryStrip: 'bg-blue-50 border-blue-200 text-blue-950',
        checkColor: 'text-blue-700',
        highlightBox: 'bg-blue-50/70 border-blue-200 text-blue-950',
      };
    case 'prog-02-vacun-accion':
      return {
        cardBorderIdle: 'border-emerald-300 hover:border-emerald-500',
        cardBorderOpen: 'border-emerald-600 shadow-lg',
        headerIdle: 'bg-emerald-50/90 hover:bg-emerald-100/80 text-slate-950',
        headerOpen: 'bg-emerald-800 text-white',
        iconBoxIdle: 'bg-emerald-800 text-white shadow-xs',
        iconBoxOpen: 'bg-white text-emerald-900 shadow-xs',
        metaIdle: 'text-emerald-900',
        titleIdle: 'text-slate-950',
        scheduleIdle: 'text-emerald-950/85',
        ctaBoxIdle: 'bg-white text-emerald-950 border-emerald-300',
        ctaBoxOpen: 'bg-emerald-950/60 text-white border-emerald-400/50',
        summaryStrip: 'bg-emerald-50 border-emerald-200 text-emerald-950',
        checkColor: 'text-emerald-700',
        highlightBox: 'bg-emerald-50/70 border-emerald-200 text-emerald-950',
      };
    case 'prog-03-corazon-diabetes':
      return {
        cardBorderIdle: 'border-rose-300 hover:border-rose-500',
        cardBorderOpen: 'border-rose-600 shadow-lg',
        headerIdle: 'bg-rose-50/90 hover:bg-rose-100/80 text-slate-950',
        headerOpen: 'bg-rose-800 text-white',
        iconBoxIdle: 'bg-rose-800 text-white shadow-xs',
        iconBoxOpen: 'bg-white text-rose-900 shadow-xs',
        metaIdle: 'text-rose-900',
        titleIdle: 'text-slate-950',
        scheduleIdle: 'text-rose-950/85',
        ctaBoxIdle: 'bg-white text-rose-950 border-rose-300',
        ctaBoxOpen: 'bg-rose-950/60 text-white border-rose-400/50',
        summaryStrip: 'bg-rose-50 border-rose-200 text-rose-950',
        checkColor: 'text-rose-700',
        highlightBox: 'bg-rose-50/70 border-rose-200 text-rose-950',
      };
    case 'prog-04-salud-en-tu-casa':
      return {
        cardBorderIdle: 'border-teal-300 hover:border-teal-500',
        cardBorderOpen: 'border-teal-600 shadow-lg',
        headerIdle: 'bg-teal-50/90 hover:bg-teal-100/80 text-slate-950',
        headerOpen: 'bg-teal-800 text-white',
        iconBoxIdle: 'bg-teal-800 text-white shadow-xs',
        iconBoxOpen: 'bg-white text-teal-900 shadow-xs',
        metaIdle: 'text-teal-900',
        titleIdle: 'text-slate-950',
        scheduleIdle: 'text-teal-950/85',
        ctaBoxIdle: 'bg-white text-teal-950 border-teal-300',
        ctaBoxOpen: 'bg-teal-950/60 text-white border-teal-400/50',
        summaryStrip: 'bg-teal-50 border-teal-200 text-teal-950',
        checkColor: 'text-teal-700',
        highlightBox: 'bg-teal-50/70 border-teal-200 text-teal-950',
      };
    case 'prog-05-papanicolaou-pap':
      return {
        cardBorderIdle: 'border-indigo-300 hover:border-indigo-500',
        cardBorderOpen: 'border-indigo-600 shadow-lg',
        headerIdle: 'bg-indigo-50/90 hover:bg-indigo-100/80 text-slate-950',
        headerOpen: 'bg-indigo-800 text-white',
        iconBoxIdle: 'bg-indigo-800 text-white shadow-xs',
        iconBoxOpen: 'bg-white text-indigo-900 shadow-xs',
        metaIdle: 'text-indigo-900',
        titleIdle: 'text-slate-950',
        scheduleIdle: 'text-indigo-950/85',
        ctaBoxIdle: 'bg-white text-indigo-950 border-indigo-300',
        ctaBoxOpen: 'bg-indigo-950/60 text-white border-indigo-400/50',
        summaryStrip: 'bg-indigo-50 border-indigo-200 text-indigo-950',
        checkColor: 'text-indigo-700',
        highlightBox: 'bg-indigo-50/70 border-indigo-200 text-indigo-950',
      };
    case 'prog-06-demanda-espontanea':
      return {
        cardBorderIdle: 'border-sky-300 hover:border-sky-500',
        cardBorderOpen: 'border-sky-600 shadow-lg',
        headerIdle: 'bg-sky-50/90 hover:bg-sky-100/80 text-slate-950',
        headerOpen: 'bg-sky-800 text-white',
        iconBoxIdle: 'bg-sky-800 text-white shadow-xs',
        iconBoxOpen: 'bg-white text-sky-900 shadow-xs',
        metaIdle: 'text-sky-900',
        titleIdle: 'text-slate-950',
        scheduleIdle: 'text-sky-950/85',
        ctaBoxIdle: 'bg-white text-sky-950 border-sky-300',
        ctaBoxOpen: 'bg-sky-950/60 text-white border-sky-400/50',
        summaryStrip: 'bg-sky-50 border-sky-200 text-sky-950',
        checkColor: 'text-sky-700',
        highlightBox: 'bg-sky-50/70 border-sky-200 text-sky-950',
      };
    case 'prog-07-ecnt':
      return {
        cardBorderIdle: 'border-amber-300 hover:border-amber-500',
        cardBorderOpen: 'border-amber-600 shadow-lg',
        headerIdle: 'bg-amber-50/90 hover:bg-amber-100/80 text-slate-950',
        headerOpen: 'bg-amber-800 text-white',
        iconBoxIdle: 'bg-amber-800 text-white shadow-xs',
        iconBoxOpen: 'bg-white text-amber-900 shadow-xs',
        metaIdle: 'text-amber-900',
        titleIdle: 'text-slate-950',
        scheduleIdle: 'text-amber-950/85',
        ctaBoxIdle: 'bg-white text-amber-950 border-amber-300',
        ctaBoxOpen: 'bg-amber-950/60 text-white border-amber-400/50',
        summaryStrip: 'bg-amber-50 border-amber-200 text-amber-950',
        checkColor: 'text-amber-700',
        highlightBox: 'bg-amber-50/70 border-amber-200 text-amber-950',
      };
    case 'prog-08-nutrisano':
      return {
        cardBorderIdle: 'border-green-300 hover:border-green-500',
        cardBorderOpen: 'border-green-600 shadow-lg',
        headerIdle: 'bg-green-50/90 hover:bg-green-100/80 text-slate-950',
        headerOpen: 'bg-green-800 text-white',
        iconBoxIdle: 'bg-green-800 text-white shadow-xs',
        iconBoxOpen: 'bg-white text-green-900 shadow-xs',
        metaIdle: 'text-green-900',
        titleIdle: 'text-slate-950',
        scheduleIdle: 'text-green-950/85',
        ctaBoxIdle: 'bg-white text-green-950 border-green-300',
        ctaBoxOpen: 'bg-green-950/60 text-white border-green-400/50',
        summaryStrip: 'bg-green-50 border-green-200 text-green-950',
        checkColor: 'text-green-700',
        highlightBox: 'bg-green-50/70 border-green-200 text-green-950',
      };
    case 'prog-09-testeo-sifilis-vih':
    default:
      return {
        cardBorderIdle: 'border-violet-300 hover:border-violet-500',
        cardBorderOpen: 'border-violet-600 shadow-lg',
        headerIdle: 'bg-violet-50/90 hover:bg-violet-100/80 text-slate-950',
        headerOpen: 'bg-violet-800 text-white',
        iconBoxIdle: 'bg-violet-800 text-white shadow-xs',
        iconBoxOpen: 'bg-white text-violet-900 shadow-xs',
        metaIdle: 'text-violet-900',
        titleIdle: 'text-slate-950',
        scheduleIdle: 'text-violet-950/85',
        ctaBoxIdle: 'bg-white text-violet-950 border-violet-300',
        ctaBoxOpen: 'bg-violet-950/60 text-white border-violet-400/50',
        summaryStrip: 'bg-violet-50 border-violet-200 text-violet-950',
        checkColor: 'text-violet-700',
        highlightBox: 'bg-violet-50/70 border-violet-200 text-violet-950',
      };
  }
};

export const OfficialProgramCard: React.FC<OfficialProgramCardProps> = ({
  program,
  isExpanded,
  onToggleExpand,
  spanFullWhenExpanded = false,
}) => {
  const palette = getProgramPalette(program.id);

  const getProgramIcon = (id: string) => {
    switch (id) {
      case 'prog-01-salud-escucha':
        return <Radio className="w-7 h-7" />;
      case 'prog-02-vacun-accion':
        return <Syringe className="w-7 h-7" />;
      case 'prog-03-corazon-diabetes':
        return <HeartPulse className="w-7 h-7" />;
      case 'prog-04-salud-en-tu-casa':
        return <Home className="w-7 h-7" />;
      case 'prog-05-papanicolaou-pap':
        return <ShieldCheck className="w-7 h-7" />;
      case 'prog-06-demanda-espontanea':
        return <Stethoscope className="w-7 h-7" />;
      case 'prog-07-ecnt':
        return <Activity className="w-7 h-7" />;
      case 'prog-08-nutrisano':
        return <Apple className="w-7 h-7" />;
      case 'prog-09-testeo-sifilis-vih':
        return <HeartHandshake className="w-7 h-7" />;
      default:
        return <HeartPulse className="w-7 h-7" />;
    }
  };

  const getExternalLinkIcon = (kind: 'web' | 'maps' | 'drive' | 'email') => {
    switch (kind) {
      case 'maps':
        return <MapPin className="w-4 h-4 shrink-0" />;
      case 'drive':
        return <FolderOpen className="w-4 h-4 shrink-0" />;
      case 'email':
        return <Mail className="w-4 h-4 shrink-0" />;
      default:
        return <Globe className="w-4 h-4 shrink-0" />;
    }
  };

  // Customize captions of local fallback photos for this specific program while Drive folder is pending
  const programFallbackPhotos: DrivePhoto[] = useMemo(() => {
    return LOCAL_FALLBACK_PHOTOS.map((photo, index) => ({
      ...photo,
      id: `${program.id}-${photo.id}`,
      name: program.shortTitle,
      caption: program.galleryCaptions[index] || photo.caption,
    }));
  }, [program.id, program.shortTitle, program.galleryCaptions]);

  const hasLinkedDrive = Boolean(
    (program.driveFolderId && program.driveFolderId.trim().length >= 15) ||
      (program.driveFolderUrl && program.driveFolderUrl.includes('drive.google.com'))
  );

  return (
    <article
      id={program.id}
      className={`rounded-3xl border-2 transition-all overflow-hidden bg-white ${
        isExpanded ? palette.cardBorderOpen : palette.cardBorderIdle
      } ${isExpanded && spanFullWhenExpanded ? 'md:col-span-2' : ''}`}
    >
      {/* Large Colorful Interactive Program Button */}
      <button
        type="button"
        onClick={onToggleExpand}
        aria-expanded={isExpanded}
        className={`w-full min-h-[88px] text-left p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors cursor-pointer ${
          isExpanded ? palette.headerOpen : palette.headerIdle
        }`}
      >
        <div className="flex items-start sm:items-center gap-4 min-w-0">
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
              isExpanded ? palette.iconBoxOpen : palette.iconBoxIdle
            }`}
          >
            {getProgramIcon(program.id)}
          </div>

          <div className="min-w-0 space-y-1.5">
            <div
              className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm font-bold ${
                isExpanded ? 'text-white/90' : palette.metaIdle
              }`}
            >
              <span className="tabular-nums uppercase tracking-wide">
                Programa {program.number}
              </span>
              <span aria-hidden="true">·</span>
              <span>{program.categoryLabel}</span>
            </div>

            <h3
              className={`text-lg sm:text-xl font-extrabold tracking-tight leading-snug ${
                isExpanded ? 'text-white' : palette.titleIdle
              }`}
            >
              {program.title}
            </h3>

            <p
              className={`text-sm font-semibold leading-snug ${
                isExpanded ? 'text-white/95' : palette.scheduleIdle
              }`}
            >
              {program.scheduleMeta}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 shrink-0 self-end sm:self-center">
          <span
            className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-extrabold flex items-center gap-1.5 whitespace-nowrap transition-colors ${
              isExpanded ? palette.ctaBoxOpen : palette.ctaBoxIdle
            }`}
          >
            <span>{isExpanded ? 'Cerrar' : 'Ver info y fotos'}</span>
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </div>
      </button>

      {/* Expanded Content + Dedicated Google Drive Gallery */}
      {isExpanded && (
        <div className="border-t border-slate-200 p-5 sm:p-7 space-y-7 bg-white animate-fadeIn">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Left Column (7 cols): Official Description (text-justify) + Structured Content Blocks */}
            <div className="lg:col-span-7 space-y-6">
              {/* Highlighted Practical Info for Community */}
              <div
                className={`p-4 border rounded-2xl flex flex-wrap items-center justify-between gap-2 text-sm ${palette.summaryStrip}`}
              >
                <span className="font-extrabold">
                  Cuándo y dónde: <span className="font-semibold">{program.scheduleMeta}</span>
                </span>
                <span className="font-extrabold">Acceso público y gratuito</span>
              </div>

              {/* Main description (justified) */}
              <p className="text-base text-slate-800 leading-relaxed text-justify">
                {program.description}
              </p>

              {/* Content Blocks */}
              <div className="space-y-5">
                {program.blocks.map((block, bIdx) => (
                  <div
                    key={bIdx}
                    className="pt-4 border-t border-slate-200 space-y-3"
                  >
                    <h4 className="text-base sm:text-lg font-extrabold text-slate-950 tracking-tight">
                      {block.heading}
                    </h4>

                    {block.intro && (
                      <p className="text-sm sm:text-base text-slate-800 leading-relaxed text-justify">
                        {block.intro}
                      </p>
                    )}

                    {block.items && block.items.length > 0 && (
                      <ul className="space-y-2.5 text-sm sm:text-base text-slate-800">
                        {block.items.map((item, iIdx) => (
                          <li key={iIdx} className="flex items-start gap-2.5">
                            <CheckCircle className={`w-5 h-5 shrink-0 mt-0.5 ${palette.checkColor}`} />
                            <div className="text-justify leading-relaxed">
                              {item.label && (
                                <strong className="text-slate-950">{item.label}: </strong>
                              )}
                              {item.email ? (
                                <a
                                  href={`mailto:${item.email}`}
                                  className="font-semibold text-[#054aab] hover:underline break-all"
                                >
                                  {item.text}
                                </a>
                              ) : (
                                <span>{item.text}</span>
                              )}
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}

                    {block.warningNote && (
                      <div className="p-4 bg-amber-50 border border-amber-300 rounded-2xl flex items-start gap-2.5 text-sm text-amber-950">
                        <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                        <p className="text-justify leading-relaxed font-semibold">
                          {block.warningNote}
                        </p>
                      </div>
                    )}

                    {block.externalLink && (
                      <div className="pt-1">
                        <a
                          href={block.externalLink.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-3 min-h-[48px] rounded-xl bg-sky-50 hover:bg-sky-100 text-[#054aab] font-bold text-sm border border-sky-300 transition-colors"
                        >
                          {getExternalLinkIcon(block.externalLink.kind)}
                          <span>{block.externalLink.label}</span>
                          <ExternalLink className="w-4 h-4 shrink-0" />
                        </a>
                      </div>
                    )}

                    {block.closingHighlight && (
                      <div
                        className={`p-4 border rounded-2xl text-sm sm:text-base leading-relaxed text-justify font-semibold ${palette.highlightBox}`}
                      >
                        {block.closingHighlight}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column (5 cols): Dedicated Google Drive Photo Gallery Block */}
            <div className="lg:col-span-5 space-y-3 bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200">
              <div className="space-y-1">
                <span className="text-xs font-extrabold uppercase tracking-wider text-sky-900 block">
                  Galería fotográfica del programa
                </span>
                <p className="text-xs sm:text-sm text-slate-700 text-justify leading-relaxed">
                  {hasLinkedDrive
                    ? 'Álbum sincronizado con la carpeta oficial de Google Drive de este programa.'
                    : 'Espacio de galería preparado para vincular la carpeta de Google Drive de este programa (mostrando imágenes institucionales de respaldo).'}
                </p>
              </div>

              <DrivePhotoCarousel
                folderId={program.driveFolderId}
                driveFolderUrl={program.driveFolderUrl}
                allowEmptyPlaceholder={true}
                showThumbnailStrip={true}
                galleryLabel={program.galleryLabel}
                defaultCaption={program.galleryCaptions[0] || program.title}
                ariaLabel={`Galería de fotos de ${program.title}`}
                fallbackPhotos={programFallbackPhotos}
              />
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 flex justify-end">
            <button
              type="button"
              onClick={onToggleExpand}
              className="px-5 py-2.5 min-h-[48px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-sm flex items-center gap-2 cursor-pointer transition-colors"
            >
              <ChevronUp className="w-4 h-4" />
              <span>Cerrar este programa</span>
            </button>
          </div>
        </div>
      )}
    </article>
  );
};

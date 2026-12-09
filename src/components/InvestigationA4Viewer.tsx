import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  RefreshCw,
  ExternalLink,
  FileText,
  FolderOpen,
  X,
} from 'lucide-react';
import {
  investigationDriveConfig,
  InvestigacionSlide,
} from '../data/hospitalData';
import { extractDriveFolderId, DrivePhoto } from './DrivePhotoCarousel';

interface InvestigationA4ViewerProps {
  driveFolderUrl?: string;
  driveFolderId?: string;
  className?: string;
}

function normalizeDirectDriveImageUrl(urlOrId: string, index: number): InvestigacionSlide | null {
  const trimmed = urlOrId.trim();
  if (!trimmed) return null;

  const fileMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]{15,})/);
  const idParamMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]{15,})/);
  const extractedId = fileMatch?.[1] || idParamMatch?.[1];
  const resolvedUrl = extractedId
    ? `https://drive.google.com/thumbnail?id=${extractedId}&sz=w1600`
    : trimmed;

  return {
    id: `drive-manual-${index + 1}`,
    title: `Trabajo Epidemiológico ${String(index + 1).padStart(2, '0')}`,
    studyTopic: 'Registro Epidemiológico · Google Drive',
    scope: 'Área Operativa La Cocha',
    imageUrl: resolvedUrl,
    caption: `Lámina ${index + 1} del repositorio de trabajos epidemiológicos en La Cocha.`,
    isFallback: false,
  };
}

export const InvestigationA4Viewer: React.FC<InvestigationA4ViewerProps> = ({
  driveFolderUrl = investigationDriveConfig.driveFolderUrl,
  driveFolderId = investigationDriveConfig.driveFolderId,
  className = '',
}) => {
  const effectiveFolderId = extractDriveFolderId(driveFolderId, driveFolderUrl);
  const hasLinkedDriveFolder = Boolean(effectiveFolderId);
  const resolvedDriveFolderUrl = effectiveFolderId
    ? `https://drive.google.com/drive/folders/${effectiveFolderId}`
    : '';

  const fallbackSlides = useMemo<InvestigacionSlide[]>(() => {
    const manualLinks = investigationDriveConfig.driveImageLinks
      .map((item, idx) => normalizeDirectDriveImageUrl(item, idx))
      .filter((item): item is InvestigacionSlide => item !== null);
    return manualLinks.length > 0 ? manualLinks : investigationDriveConfig.placeholderSlides;
  }, []);

  const [slides, setSlides] = useState<InvestigacionSlide[]>(fallbackSlides);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [isDriveLoaded, setIsDriveLoaded] = useState<boolean>(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [failedStageMap, setFailedStageMap] = useState<Record<string, number>>({});

  const touchStartX = useRef<number | null>(null);

  const loadDriveSheets = useCallback(
    async (force = false) => {
      if (!effectiveFolderId) {
        setSlides(fallbackSlides);
        setIsDriveLoaded(false);
        setIsLoading(false);
        setIsRefreshing(false);
        return;
      }

      if (force) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }

      try {
        const params = new URLSearchParams({ folderId: effectiveFolderId });
        if (force) params.set('force', 'true');

        const res = await fetch(`/api/drive-photos?${params.toString()}`, {
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();
        if (data.success && Array.isArray(data.photos) && data.photos.length > 0) {
          const driveSlides: InvestigacionSlide[] = (data.photos as DrivePhoto[]).map(
            (photo, idx) => ({
              id: photo.id || `drive-sheet-${idx + 1}`,
              title: photo.name
                ? photo.name.replace(/\.[a-zA-Z0-9]+$/, '')
                : `Lámina Epidemiológica ${String(idx + 1).padStart(2, '0')}`,
              studyTopic: 'Trabajo Epidemiológico · Google Drive',
              scope: 'Área Operativa La Cocha',
              imageUrl: photo.url || photo.directUrl || '',
              caption:
                photo.caption ||
                `Lámina ${idx + 1} · Trabajo epidemiológico en el Área Operativa La Cocha.`,
              isFallback: false,
            })
          );
          setSlides(driveSlides);
          setCurrentIndex((prev) => (prev >= driveSlides.length ? 0 : prev));
          setIsDriveLoaded(true);
        } else {
          setSlides(fallbackSlides);
          setIsDriveLoaded(false);
        }
      } catch (err) {
        console.warn(
          'No se pudieron cargar las láminas epidemiológicas desde Google Drive; usando respaldo local:',
          err
        );
        setSlides((prev) => (prev.length > 0 ? prev : fallbackSlides));
        setIsDriveLoaded(false);
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [effectiveFolderId, fallbackSlides]
  );

  useEffect(() => {
    loadDriveSheets(false);
  }, [loadDriveSheets]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const goToIndex = (index: number) => {
    setCurrentIndex(index);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPrev();
    } else if (e.key === 'Escape' && isLightboxOpen) {
      setIsLightboxOpen(false);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || slides.length <= 1) return;
    const diffX = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diffX) > 45) {
      if (diffX > 0) goToNext();
      else goToPrev();
    }
    touchStartX.current = null;
  };

  const currentSlide = slides[currentIndex] || slides[0];
  const failCount = currentSlide?.id ? failedStageMap[currentSlide.id] || 0 : 0;
  const localBackup =
    investigationDriveConfig.placeholderSlides[
      currentIndex % investigationDriveConfig.placeholderSlides.length
    ];
  const resolvedImageUrl =
    failCount > 0 || !currentSlide?.imageUrl
      ? localBackup.imageUrl
      : currentSlide.imageUrl;

  const handleImageError = () => {
    if (!currentSlide?.id) return;
    setFailedStageMap((prev) => ({
      ...prev,
      [currentSlide.id]: (prev[currentSlide.id] || 0) + 1,
    }));
  };

  return (
    <div
      className={`bg-slate-50 rounded-2xl border border-slate-200 p-4 sm:p-6 space-y-4 ${className}`}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-roledescription="visor de láminas A4"
      aria-label="Visor vertical en formato hoja A4 de trabajos epidemiológicos"
    >
      {/* Encabezado del Visor */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-900">
            <FileText className="w-4 h-4 shrink-0" />
            <span>Visor Hoja A4 Vertical · Google Drive</span>
          </div>
          <p className="text-sm font-bold text-slate-950 truncate mt-0.5">
            {currentSlide?.title}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-800 bg-white border border-slate-200 px-2.5 py-1.5 rounded-lg">
            Lámina {currentIndex + 1} / {slides.length}
          </span>

          {hasLinkedDriveFolder && (
            <>
              <button
                type="button"
                onClick={() => loadDriveSheets(true)}
                disabled={isRefreshing}
                aria-label="Actualizar láminas desde Google Drive"
                className="min-h-[44px] min-w-[44px] px-3 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-800 text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Actualizar</span>
              </button>
              <a
                href={resolvedDriveFolderUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir carpeta de trabajos epidemiológicos en Google Drive"
                className="min-h-[44px] px-3 py-2 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <FolderOpen className="w-4 h-4" />
                <span>Carpeta Drive</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </>
          )}
        </div>
      </div>

      {/* Escenario Principal: Proporción estricta Hoja A4 Vertical (210 / 297) */}
      <div
        className="relative flex flex-col items-center justify-center"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="w-full max-w-[380px] sm:max-w-[430px] mx-auto aspect-[210/297] bg-white rounded-xl border border-slate-300 shadow-md overflow-hidden relative flex items-center justify-center p-2 sm:p-3">
          {isLoading && (
            <div className="absolute inset-0 z-10 bg-white/80 flex items-center justify-center text-xs font-bold text-slate-700">
              Cargando láminas desde Google Drive...
            </div>
          )}

          <img
            src={resolvedImageUrl}
            alt={currentSlide?.title || 'Lámina epidemiológica en formato A4 vertical'}
            onError={handleImageError}
            className="w-full h-full object-contain bg-white select-none"
          />

          {/* Botón de vista ampliada en formato A4 */}
          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            aria-label="Ampliar lámina en formato A4 vertical"
            className="absolute top-3 right-3 min-h-[44px] min-w-[44px] px-3 py-2 rounded-xl bg-slate-900/85 hover:bg-slate-950 text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-md cursor-pointer transition-colors"
          >
            <Maximize2 className="w-4 h-4" />
            <span className="hidden sm:inline">Ampliar A4</span>
          </button>
        </div>

        {/* Controles Anterior / Siguiente */}
        {slides.length > 1 && (
          <div className="w-full max-w-[380px] sm:max-w-[430px] mx-auto mt-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Lámina anterior"
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-900 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Anterior</span>
            </button>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Selector de láminas">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === currentIndex}
                  aria-label={`Ver lámina ${idx + 1}: ${slide.title}`}
                  onClick={() => goToIndex(idx)}
                  className={`min-h-[36px] min-w-[36px] px-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                    idx === currentIndex
                      ? 'bg-amber-700 text-white shadow-xs'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={goToNext}
              aria-label="Lámina siguiente"
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
            >
              <span>Siguiente</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Pie descriptivo de la lámina activa */}
      <div className="bg-white rounded-xl border border-slate-200 p-3.5 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700 font-semibold">
          <span>
            {currentSlide?.studyTopic} · {currentSlide?.scope}
          </span>
          <span className="text-amber-900">
            {isDriveLoaded
              ? 'Sincronizado con Google Drive'
              : hasLinkedDriveFolder
              ? 'Carpeta Drive configurada (respaldo local activo)'
              : 'Lámina de respaldo local · Lista para vincular carpeta Drive'}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed text-justify">
          {currentSlide?.caption}
        </p>
      </div>

      {/* Tira de miniaturas en proporción A4 Vertical */}
      {slides.length > 1 && (
        <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
          {slides.map((slide, idx) => {
            const isSelected = idx === currentIndex;
            const thumbBackup =
              investigationDriveConfig.placeholderSlides[
                idx % investigationDriveConfig.placeholderSlides.length
              ];
            return (
              <button
                key={`thumb-${slide.id}`}
                type="button"
                onClick={() => goToIndex(idx)}
                aria-label={`Seleccionar ${slide.title}`}
                className={`shrink-0 w-14 sm:w-16 aspect-[210/297] rounded-lg overflow-hidden border-2 bg-white p-0.5 cursor-pointer transition-all ${
                  isSelected
                    ? 'border-amber-700 shadow-sm ring-2 ring-amber-200'
                    : 'border-slate-200 opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={slide.imageUrl || thumbBackup.imageUrl}
                  alt={slide.title}
                  className="w-full h-full object-contain"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal respetando estrictamente formato Hoja A4 Vertical */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 p-4 sm:p-6 flex flex-col items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={`Vista ampliada A4: ${currentSlide?.title}`}
        >
          <div className="w-full max-w-4xl flex items-center justify-between text-white mb-3">
            <div className="min-w-0 pr-4">
              <p className="text-sm sm:text-base font-bold truncate">{currentSlide?.title}</p>
              <p className="text-xs text-slate-300">
                Lámina {currentIndex + 1} de {slides.length} · Formato Hoja A4 Vertical
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              aria-label="Cerrar vista ampliada"
              className="min-h-[44px] min-w-[44px] px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <X className="w-5 h-5" />
              <span>Cerrar</span>
            </button>
          </div>

          <div className="flex-1 w-full flex items-center justify-center min-h-0">
            <div className="h-full max-h-[78vh] max-w-[92vw] aspect-[210/297] bg-white rounded-xl p-2 sm:p-3 shadow-2xl flex items-center justify-center overflow-hidden">
              <img
                src={resolvedImageUrl}
                alt={currentSlide?.title}
                onError={handleImageError}
                className="w-full h-full object-contain bg-white"
              />
            </div>
          </div>

          {slides.length > 1 && (
            <div className="mt-4 flex items-center gap-4">
              <button
                type="button"
                onClick={goToPrev}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-white text-slate-900 font-bold text-sm inline-flex items-center gap-1.5 cursor-pointer hover:bg-slate-100"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>
              <button
                type="button"
                onClick={goToNext}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-amber-600 text-white font-bold text-sm inline-flex items-center gap-1.5 cursor-pointer hover:bg-amber-700"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  RefreshCw,
  ExternalLink,
  Play,
  Pause,
  Image as ImageIcon,
  X,
} from 'lucide-react';
import hospitalFacadeImg from '../assets/images/hospital_exterior_facade_1793059422674.jpg';
import medicalTeamImg from '../assets/images/medical_team_care_1793059423451.jpg';
import ruralHealthImg from '../assets/images/rural_health_pasantia_1793059423497.jpg';

export interface DrivePhoto {
  id: string;
  name: string;
  url: string;
  thumbnail?: string;
  directUrl?: string;
  caption?: string;
  isFallback?: boolean;
}

const DEFAULT_DRIVE_FOLDER_ID = '1dKSNumq9FMo-VAru-tJs4E2KcxP0Jykj';

// Local static fallback photos bundled directly so the UI never breaks if Drive is slow or unreachable
export const LOCAL_FALLBACK_PHOTOS: DrivePhoto[] = [
  {
    id: 'local-facade',
    name: 'Fachada institucional del Hospital Dr. Mario Víctor Stivala',
    url: hospitalFacadeImg,
    thumbnail: hospitalFacadeImg,
    caption: 'Fachada institucional y acceso principal del Hospital Dr. Mario V. Stivala en La Cocha',
    isFallback: true,
  },
  {
    id: 'local-medical-team',
    name: 'Equipo de salud asistencial en consultorios y guardia',
    url: medicalTeamImg,
    thumbnail: medicalTeamImg,
    caption: 'Equipo interdisciplinario de salud comprometido con la atención de la comunidad',
    isFallback: true,
  },
  {
    id: 'local-rural-health',
    name: 'Atención comunitaria y articulación territorial',
    url: ruralHealthImg,
    thumbnail: ruralHealthImg,
    caption: 'Trabajo territorial en el sur tucumano junto a pacientes y familias locales',
    isFallback: true,
  },
];

interface DrivePhotoCarouselProps {
  className?: string;
  folderId?: string;
  driveFolderUrl?: string;
  allowEmptyPlaceholder?: boolean;
  showThumbnailStrip?: boolean;
  autoPlayInterval?: number; // default 5000ms
  galleryLabel?: string;
  defaultCaption?: string;
  ariaLabel?: string;
  fallbackPhotos?: DrivePhoto[];
}

export function extractDriveFolderId(folderId?: string, driveFolderUrl?: string): string {
  const rawId = folderId?.trim() || '';
  if (/^[a-zA-Z0-9_-]{15,}$/.test(rawId)) {
    return rawId;
  }
  const rawUrl = driveFolderUrl?.trim() || '';
  if (rawUrl) {
    const folderMatch = rawUrl.match(/\/folders\/([a-zA-Z0-9_-]{15,})/);
    if (folderMatch?.[1]) return folderMatch[1];
    const idParamMatch = rawUrl.match(/[?&]id=([a-zA-Z0-9_-]{15,})/);
    if (idParamMatch?.[1]) return idParamMatch[1];
  }
  return '';
}

export const DrivePhotoCarousel: React.FC<DrivePhotoCarouselProps> = ({
  className = '',
  folderId,
  driveFolderUrl: customDriveFolderUrl,
  allowEmptyPlaceholder = false,
  showThumbnailStrip = false,
  autoPlayInterval = 5000,
  galleryLabel = 'Galería fotográfica',
  defaultCaption = 'Registro visual del Hospital Dr. Mario V. Stivala en La Cocha',
  ariaLabel = 'Galería fotográfica dinámica del Hospital Dr. Mario V. Stivala',
  fallbackPhotos = LOCAL_FALLBACK_PHOTOS,
}) => {
  const extractedFolderId = extractDriveFolderId(folderId, customDriveFolderUrl);
  const effectiveFolderId = allowEmptyPlaceholder
    ? extractedFolderId
    : extractedFolderId || DEFAULT_DRIVE_FOLDER_ID;
  const hasLinkedDriveFolder = Boolean(effectiveFolderId);
  const resolvedDriveFolderUrl = effectiveFolderId
    ? `https://drive.google.com/drive/folders/${effectiveFolderId}`
    : '';
  const [photos, setPhotos] = useState<DrivePhoto[]>(fallbackPhotos);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [isDriveLoaded, setIsDriveLoaded] = useState<boolean>(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [imgLoaded, setImgLoaded] = useState<boolean>(false);
  const [failedStageMap, setFailedStageMap] = useState<Record<string, number>>({});

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const carouselContainerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  // Fetch photos dynamically from the public Google Drive folder via backend proxy
  const loadPhotosFromDrive = useCallback(
    async (force = false) => {
      if (!effectiveFolderId) {
        setPhotos(fallbackPhotos);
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
        const endpoint = `/api/drive-photos?${params.toString()}`;
        const res = await fetch(endpoint, {
          headers: { Accept: 'application/json' },
        });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();
        if (data.success && Array.isArray(data.photos) && data.photos.length > 0) {
          const drivePhotos: DrivePhoto[] = data.photos;
          setPhotos(drivePhotos);
          setCurrentIndex((prev) => (prev >= drivePhotos.length ? 0 : prev));
          setIsDriveLoaded(true);
        } else {
          setPhotos(fallbackPhotos);
          setIsDriveLoaded(false);
        }
      } catch (err) {
        console.warn('No se pudo actualizar la galería desde Google Drive; usando respaldo local:', err);
        setPhotos((prev) => (prev.length > 0 ? prev : fallbackPhotos));
        setIsDriveLoaded(false);
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [fallbackPhotos, effectiveFolderId]
  );

  useEffect(() => {
    loadPhotosFromDrive(false);
  }, [loadPhotosFromDrive]);

  // Automatic slideshow timer
  useEffect(() => {
    if (!isPlaying || photos.length <= 1 || isLightboxOpen) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % photos.length);
      setImgLoaded(false);
    }, autoPlayInterval);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, photos.length, autoPlayInterval, isLightboxOpen]);

  const goToNext = useCallback(() => {
    setImgLoaded(false);
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  }, [photos.length]);

  const goToPrev = useCallback(() => {
    setImgLoaded(false);
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, [photos.length]);

  const goToIndex = (index: number) => {
    if (index === currentIndex) return;
    setImgLoaded(false);
    setCurrentIndex(index);
  };

  // Keyboard navigation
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

  // Mobile touch swipe navigation
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || photos.length <= 1) return;
    const diffX = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diffX) > 45) {
      if (diffX > 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
    touchStartX.current = null;
  };

  const currentPhoto = photos[currentIndex] || photos[0];
  const failStage = currentPhoto?.id ? failedStageMap[currentPhoto.id] || 0 : 0;

  let photoUrl = currentPhoto?.url || hospitalFacadeImg;
  if (failStage === 1 && currentPhoto?.directUrl) {
    photoUrl = currentPhoto.directUrl;
  } else if (failStage >= 2 || (failStage === 1 && !currentPhoto?.directUrl)) {
    const localFallback =
      fallbackPhotos[currentIndex % fallbackPhotos.length] || LOCAL_FALLBACK_PHOTOS[0];
    photoUrl = localFallback.url;
  }

  return (
    <div className={`space-y-2.5 ${className}`}>
      {/* Clean top controls bar */}
      <div className="flex items-center justify-between text-xs px-1 gap-2">
        <div className="flex items-center gap-2 font-medium min-w-0">
          <span className="inline-flex items-center gap-1.5 text-sky-900 font-semibold text-[11px] truncate">
            <ImageIcon className="w-3.5 h-3.5 text-sky-700 shrink-0" />
            <span className="truncate">
              {galleryLabel} · {photos.length} {photos.length === 1 ? 'foto' : 'fotos'}
            </span>
          </span>
          {isLoading && (
            <span className="text-[11px] text-slate-700 font-medium shrink-0">Sincronizando...</span>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {/* Manual refresh from Drive */}
          {hasLinkedDriveFolder && (
            <button
              type="button"
              onClick={() => loadPhotosFromDrive(true)}
              disabled={isRefreshing}
              title="Buscar fotos nuevas en Google Drive"
              className="p-1 sm:px-2 sm:py-0.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors flex items-center gap-1 cursor-pointer text-[11px] disabled:opacity-50"
            >
              <RefreshCw
                className={`w-3 h-3 text-sky-700 ${isRefreshing ? 'animate-spin' : ''}`}
              />
              <span className="hidden sm:inline">Actualizar</span>
            </button>
          )}

          {/* Autoplay toggle */}
          {photos.length > 1 && (
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              title={isPlaying ? 'Pausar transición automática' : 'Reanudar transición automática'}
              aria-label={isPlaying ? 'Pausar carrusel' : 'Reproducir carrusel'}
              className="p-1 sm:px-1.5 sm:py-0.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors flex items-center gap-1 cursor-pointer text-[11px]"
            >
              {isPlaying ? (
                <Pause className="w-3 h-3 text-slate-700" />
              ) : (
                <Play className="w-3 h-3 text-slate-700" />
              )}
            </button>
          )}

          {/* Link to Google Drive folder when configured */}
          {hasLinkedDriveFolder ? (
            <a
              href={resolvedDriveFolderUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Abrir carpeta pública en Google Drive"
              className="p-1 sm:px-2 sm:py-0.5 rounded-lg text-sky-800 hover:text-sky-950 hover:bg-sky-50 transition-colors flex items-center gap-1 text-[11px] font-semibold"
            >
              <ExternalLink className="w-3 h-3" />
              <span className="hidden md:inline">Drive</span>
            </a>
          ) : (
            <span className="text-[10px] text-slate-700 font-semibold px-1.5 py-0.5 bg-slate-100 rounded-md">
              Respaldo local
            </span>
          )}
        </div>
      </div>

      {/* Main Carousel Frame */}
      <div
        ref={carouselContainerRef}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onMouseEnter={() => setIsPlaying(false)}
        onMouseLeave={() => setIsPlaying(true)}
        className="group relative rounded-2xl overflow-hidden shadow-md aspect-16/10 bg-slate-100 border border-slate-200 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-sky-500"
        aria-label={ariaLabel}
        role="region"
      >
        {/* Active Image */}
        <div className="relative w-full h-full overflow-hidden flex items-center justify-center bg-slate-900">
          <img
            key={`${currentPhoto?.id || currentIndex}-${failStage}`}
            src={photoUrl}
            alt={currentPhoto?.caption || currentPhoto?.name || defaultCaption}
            onLoad={() => setImgLoaded(true)}
            onError={() => {
              if (currentPhoto?.id) {
                setFailedStageMap((prev) => ({
                  ...prev,
                  [currentPhoto.id]: (prev[currentPhoto.id] || 0) + 1,
                }));
              }
              setImgLoaded(true);
            }}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover transition-all duration-700 select-none ${
              imgLoaded ? 'opacity-100 scale-100' : 'opacity-65 scale-102 blur-xs'
            }`}
          />
        </div>

        {/* Gradient overlay for caption legibility */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent pointer-events-none" />

        {/* Navigation Buttons (Prev / Next) */}
        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goToPrev();
              }}
              aria-label="Foto anterior"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-900/60 hover:bg-slate-900/85 text-white backdrop-blur-sm border border-white/25 flex items-center justify-center transition-all opacity-90 sm:opacity-80 group-hover:opacity-100 cursor-pointer hover:scale-105 active:scale-95 shadow-md"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goToNext();
              }}
              aria-label="Siguiente foto"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-900/60 hover:bg-slate-900/85 text-white backdrop-blur-sm border border-white/25 flex items-center justify-center transition-all opacity-90 sm:opacity-80 group-hover:opacity-100 cursor-pointer hover:scale-105 active:scale-95 shadow-md"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Top-Right Counter & Expand Button */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
          <span className="px-2.5 py-1 rounded-full bg-slate-900/70 backdrop-blur-sm border border-white/20 text-white text-[11px] font-bold shadow-xs">
            {currentIndex + 1} / {photos.length}
          </span>

          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            title="Ver foto en pantalla completa"
            aria-label="Ampliar imagen"
            className="p-1.5 rounded-full bg-slate-900/70 hover:bg-slate-900/90 text-white backdrop-blur-sm border border-white/20 transition-all cursor-pointer hover:scale-105 shadow-xs"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom Caption & Position Dots */}
        <div className="absolute bottom-3 inset-x-3 flex flex-col gap-1.5 text-white z-10">
          <p className="text-xs sm:text-sm font-semibold text-white drop-shadow-sm line-clamp-2 leading-snug">
            {currentPhoto?.caption || currentPhoto?.name || defaultCaption}
          </p>

          {photos.length > 1 && (
            <div className="flex items-center gap-1.5 pt-0.5">
              {photos.map((p, idx) => (
                <button
                  key={p.id || idx}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  aria-label={`Ir a la foto ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    currentIndex === idx
                      ? 'w-6 bg-sky-400'
                      : 'w-1.5 bg-white/55 hover:bg-white/85'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Optional visual thumbnail strip */}
      {showThumbnailStrip && photos.length > 1 && (
        <div className="grid grid-cols-3 gap-2">
          {photos.slice(0, 6).map((p, idx) => (
            <button
              key={p.id || idx}
              type="button"
              onClick={() => goToIndex(idx)}
              className={`relative aspect-16/10 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                currentIndex === idx
                  ? 'border-sky-700 ring-2 ring-sky-500/30'
                  : 'border-slate-200 opacity-75 hover:opacity-100'
              }`}
              aria-label={`Seleccionar foto ${idx + 1}`}
            >
              <img
                src={p.thumbnail || p.url}
                alt={p.caption || `Miniatura ${idx + 1}`}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </button>
          ))}
        </div>
      )}

      {/* Caption footer under carousel */}
      <div className="flex items-center justify-between text-xs text-slate-700 px-1 gap-2">
        <p className="italic text-[11px] text-slate-700 line-clamp-1">
          {currentPhoto?.name &&
          currentPhoto.name !== currentPhoto.caption &&
          !currentPhoto.name.startsWith('AISelect') &&
          !/^(IMG|DSC|PXL|VID|WhatsApp|Photo|Foto)[-_ ]?\d+/i.test(currentPhoto.name)
            ? currentPhoto.name
            : defaultCaption}
        </p>
        {isDriveLoaded ? (
          <span className="text-[10px] text-sky-900 font-semibold shrink-0">
            Carpeta Drive sincronizada
          </span>
        ) : (
          !hasLinkedDriveFolder && (
            <span className="text-[10px] text-slate-700 font-medium shrink-0">
              Drive listo para vincular
            </span>
          )
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 animate-fadeIn"
          role="dialog"
          aria-modal="true"
        >
          {/* Lightbox Header */}
          <div className="flex items-center justify-between text-white border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 min-w-0">
              <ImageIcon className="w-4 h-4 text-sky-400 shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-white truncate">
                {currentPhoto?.caption || currentPhoto?.name || defaultCaption}
              </span>
              <span className="text-xs text-slate-200 font-medium ml-1 shrink-0">
                ({currentIndex + 1} de {photos.length})
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {hasLinkedDriveFolder && (
                <a
                  href={resolvedDriveFolderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Carpeta Drive</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Cerrar vista completa"
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Lightbox Active Image with Next / Prev */}
          <div className="relative flex-1 flex items-center justify-center p-2 sm:p-4 min-h-0">
            <img
              src={photoUrl}
              alt={currentPhoto?.caption || currentPhoto?.name || defaultCaption}
              className="max-h-full max-w-full object-contain rounded-xl shadow-2xl select-none"
              referrerPolicy="no-referrer"
            />

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goToPrev}
                  aria-label="Foto anterior"
                  className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105 active:scale-95"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Siguiente foto"
                  className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105 active:scale-95"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {/* Lightbox Footer Thumbnails Strip */}
          {photos.length > 1 && (
            <div className="flex items-center justify-center gap-2 overflow-x-auto py-2 border-t border-white/10 no-scrollbar">
              {photos.map((p, idx) => (
                <button
                  key={p.id || idx}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  className={`relative w-14 h-10 sm:w-16 sm:h-12 rounded-lg overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                    currentIndex === idx
                      ? 'border-sky-400 scale-105 shadow-md'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={p.thumbnail || p.url}
                    alt={`Miniatura ${idx + 1}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import {
  Instagram,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Video,
  PlayCircle,
  Info,
} from 'lucide-react';

export interface InstagramReelItem {
  id: string;
  titulo: string;
  tema: string;
  embedUrl: string;
  reelUrl: string;
}

export const OFFICIAL_INSTAGRAM_URL = 'https://www.instagram.com/pasantia.lacocha/';
export const OFFICIAL_INSTAGRAM_HANDLE = '@pasantia.lacocha';

/**
 * ARREGLO LOCAL DE REELS Y VIDEOS EDUCATIVOS DE INSTAGRAM (@pasantia.lacocha)
 * ---------------------------------------------------------------------------
 * Cómo agregar o actualizar un Reel real:
 * 1. Abrí el Reel en Instagram (ej: https://www.instagram.com/reel/C8xYz123Abc/).
 * 2. Copiá el código único del Reel (ej: C8xYz123Abc).
 * 3. Reemplazá `CODIGO_DEL_REEL_X` en `embedUrl` manteniendo el `/embed` al final:
 *    https://www.instagram.com/reel/C8xYz123Abc/embed
 * 4. Reemplazá también `reelUrl` para el botón de respaldo "Ver video en Instagram".
 */
export const instagramReels: InstagramReelItem[] = [
  {
    id: 'reel-dengue',
    titulo: 'Sales de Rehidratación Oral Casera',
    tema: 'Salud Ambiental y Prevención',
    embedUrl: 'https://www.instagram.com/p/De2AQG1pUoj/embed',
    reelUrl: 'https://www.instagram.com/p/De2AQG1pUoj/',
  },
  {
    id: 'reel-pap',
    titulo: 'Mes de lucha contra el Cáncer de Mama',
    tema: 'Salud Integral de la Mujer',
    embedUrl: 'https://www.instagram.com/p/Deu2zfQOoxJ/embed',
    reelUrl: 'https://www.instagram.com/p/Deu2zfQOoxJ/',
  },
  {
    id: 'reel-alacran',
    titulo: 'Picadura de Alacrán: Qué Hacer de Inmediato',
    tema: 'Urgencias y Pautas de Alarma',
    // Pegar aquí el enlace de inserción real del Reel (ej: https://www.instagram.com/reel/TU_CODIGO/embed)
    embedUrl: 'https://www.instagram.com/reel/CODIGO_DEL_REEL_3/embed',
    reelUrl: OFFICIAL_INSTAGRAM_URL,
  },
  {
    id: 'reel-its',
    titulo: 'Test Rápido de Sífilis y VIH: Gratis y Confidencial',
    tema: 'Diagnóstico Oportuno',
    embedUrl: 'https://www.instagram.com/p/DfIirrgPSiD/embed',
    reelUrl: 'https://www.instagram.com/p/DfIirrgPSiD/',
  },
];

export const InstagramComunidadCard: React.FC = () => {
  const [isSocialOpen, setIsSocialOpen] = useState<boolean>(false);

  return (
    <section
      aria-label="Redes Sociales e Instagram Oficial"
      className={`rounded-3xl border-2 transition-all overflow-hidden bg-white ${
        isSocialOpen ? 'border-fuchsia-600 shadow-lg' : 'border-fuchsia-300 hover:border-fuchsia-500 shadow-xs'
      }`}
    >
      {/* Botón grande, didáctico y llamativo para desplegar Redes Sociales */}
      <button
        type="button"
        onClick={() => setIsSocialOpen((prev) => !prev)}
        aria-expanded={isSocialOpen}
        className="w-full min-h-[88px] text-left p-5 sm:p-6 bg-linear-to-r from-rose-700 via-fuchsia-800 to-indigo-800 hover:from-rose-800 hover:via-fuchsia-900 hover:to-indigo-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all cursor-pointer"
      >
        <div className="flex items-start sm:items-center gap-4 min-w-0">
          <div className="w-14 h-14 rounded-2xl bg-white text-fuchsia-800 flex items-center justify-center shrink-0 shadow-sm">
            <Instagram className="w-8 h-8" />
          </div>

          <div className="min-w-0 space-y-1">
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-rose-100 block">
              Redes Sociales Oficiales · Videos y Consejos de Salud
            </span>
            <h3 className="text-lg sm:text-2xl font-extrabold text-white tracking-tight leading-snug">
              Nuestras Redes Sociales: Instagram {OFFICIAL_INSTAGRAM_HANDLE}
            </h3>
            <p className="text-sm font-semibold text-fuchsia-100 leading-snug">
              Videos educativos, Reels preventivos, campañas de vacunación y novedades del Hospital y CAPS
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end shrink-0 self-end sm:self-center">
          <span className="px-4 py-2.5 rounded-xl bg-white text-fuchsia-950 font-extrabold text-xs sm:text-sm flex items-center gap-2 whitespace-nowrap shadow-xs">
            <PlayCircle className="w-4 h-4 text-rose-700" />
            <span>{isSocialOpen ? 'Ocultar videos' : 'Ver videos e Instagram'}</span>
            {isSocialOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </div>
      </button>

      {/* Panel Desplegable de Instagram y Reels */}
      {isSocialOpen && (
        <div className="p-5 sm:p-7 space-y-7 bg-white animate-fadeIn">
          {/* Invitación accesible y acceso directo */}
          <div className="bg-fuchsia-50/70 border-2 border-fuchsia-200 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2 max-w-3xl">
              <span className="text-xs font-extrabold uppercase tracking-wider text-fuchsia-900 block">
                Canal Comunitario Digital · Hospital Dr. Mario V. Stivala y Pasantía UNT
              </span>
              <h4 className="text-xl font-extrabold text-slate-950">
                Seguinos en {OFFICIAL_INSTAGRAM_HANDLE} para cuidar tu salud todos los días
              </h4>
              <p className="text-base text-slate-800 leading-relaxed text-justify">
                A través de nuestro Instagram oficial compartimos con todos los vecinos de La Cocha y las zonas rurales videos educativos cortos, Reels preventivos sobre enfermedades frecuentes, fechas de operativos de vacunación barrial, controles gratuitos en el hospital y todas las novedades de los 7 CAPS del Área Operativa.
              </p>
            </div>

            <a
              href={OFFICIAL_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 min-h-[56px] rounded-2xl bg-linear-to-r from-rose-700 to-fuchsia-800 hover:from-rose-800 hover:to-fuchsia-900 text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-sm transition-all whitespace-nowrap shrink-0"
            >
              <Instagram className="w-5 h-5 shrink-0" />
              <span>Abrir {OFFICIAL_INSTAGRAM_HANDLE}</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
          </div>

          {/* Sección de Reels y Videos Educativos Destacados */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-fuchsia-900 font-extrabold text-xs uppercase tracking-wider">
                  <Video className="w-4 h-4" />
                  <span>Reproducción directa en la web</span>
                </div>
                <h4 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                  Reels y Videos Educativos Destacados
                </h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 font-medium">
                Tocá reproducir en cada video o usá el botón de respaldo para abrirlo en Instagram.
              </p>
            </div>

            <div className="p-3.5 bg-sky-50 border border-sky-200 rounded-2xl flex items-start gap-2.5 text-xs sm:text-sm text-sky-950">
              <Info className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
              <p className="text-justify leading-relaxed">
                Si tu celular o navegador bloquea la vista previa incrustada del video, tocá el botón <strong>&ldquo;Ver video en Instagram&rdquo;</strong> debajo de cada tarjeta para mirarlo directamente en la aplicación o web oficial de Instagram.
              </p>
            </div>

            {/* Grilla Responsive de Reels con iframe */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {instagramReels.map((reel) => (
                <article
                  key={reel.id}
                  className="bg-slate-50 rounded-2xl border-2 border-slate-200 overflow-hidden flex flex-col justify-between shadow-xs"
                >
                  <div className="p-4 sm:p-5 bg-white border-b border-slate-200 space-y-1">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-fuchsia-800 block">
                      {reel.tema}
                    </span>
                    <h5 className="text-base sm:text-lg font-extrabold text-slate-950 leading-snug">
                      {reel.titulo}
                    </h5>
                  </div>

                  {/* Contenedor Responsive de iframe */}
                  <div className="p-3 sm:p-4 flex justify-center bg-slate-100">
                    <div className="w-full max-w-[360px] aspect-[9/14] max-h-[520px] rounded-xl overflow-hidden bg-white border border-slate-300 shadow-xs">
                      <iframe
                        src={reel.embedUrl}
                        title={`Video educativo de Instagram: ${reel.titulo}`}
                        className="w-full h-full border-0"
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    </div>
                  </div>

                  {/* Mensaje y enlace de respaldo */}
                  <div className="p-4 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="text-xs text-slate-600 font-medium">
                      ¿No carga la vista previa externa?
                    </span>
                    <a
                      href={reel.reelUrl || OFFICIAL_INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 min-h-[44px] rounded-xl bg-fuchsia-50 hover:bg-fuchsia-100 text-fuchsia-950 font-extrabold text-xs sm:text-sm border border-fuchsia-300 flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <Instagram className="w-4 h-4 text-fuchsia-800 shrink-0" />
                      <span>Ver video en Instagram</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 flex justify-end">
            <button
              type="button"
              onClick={() => setIsSocialOpen(false)}
              className="px-5 py-2.5 min-h-[48px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-sm flex items-center gap-2 cursor-pointer transition-colors"
            >
              <ChevronUp className="w-4 h-4" />
              <span>Cerrar redes sociales e Instagram</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

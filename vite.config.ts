import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, Plugin } from 'vite';

const DEFAULT_DRIVE_FOLDER_ID = '1dKSNumq9FMo-VAru-tJs4E2KcxP0Jykj';
const INSTITUTIONAL_DRIVE_FOLDER_ID = '1oF8UPQmRI-_GGi610uBGq7PG6TywOe3O';

const folderCache = new Map<string, { data: any; lastFetch: number }>();

function sanitizeFolderId(rawId?: string): string {
  if (rawId && /^[a-zA-Z0-9_-]{15,}$/.test(rawId.trim())) {
    return rawId.trim();
  }
  return DEFAULT_DRIVE_FOLDER_ID;
}

async function getDrivePhotos(folderIdInput?: string, force = false) {
  const folderId = sanitizeFolderId(folderIdInput);
  const folderUrl = `https://drive.google.com/drive/folders/${folderId}`;
  const now = Date.now();
  const cached = folderCache.get(folderId);

  if (!force && cached && now - cached.lastFetch < 60000) {
    return cached.data;
  }

  const res = await fetch(folderUrl, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'Accept-Language': 'es-ES,es;q=0.9,en;q=0.8',
    },
  });
  if (!res.ok) throw new Error(`Google Drive HTTP ${res.status}`);
  const html = await res.text();
  const regex = /data-id="([a-zA-Z0-9_-]{25,})".*?aria-label="([^"]+)"/g;
  let m;
  const map = new Map<string, { id: string; name: string }>();
  while ((m = regex.exec(html)) !== null) {
    const id = m[1];
    let label = m[2].replace(/\s+Image\s+Shared$/i, '').replace(/\s+Shared$/i, '').trim();
    if (id !== folderId && label !== 'Shared' && label.length > 0) {
      if (!map.has(id)) map.set(id, { id, name: label });
    }
  }
  if (map.size === 0) {
    const regex2 = /data-id="([a-zA-Z0-9_-]{25,})"/g;
    let m2;
    let counter = 1;
    while ((m2 = regex2.exec(html)) !== null) {
      const id = m2[1];
      if (id !== folderId && !map.has(id)) {
        map.set(id, { id, name: `Foto_${counter++}.jpg` });
      }
    }
  }
  const defaultCaptions =
    folderId === INSTITUTIONAL_DRIVE_FOLDER_ID
      ? [
          'Instalaciones del Hospital Dr. Mario Víctor Stivala en La Cocha',
          'Atención sanitaria y espacios asistenciales de nuestra institución',
          'Infraestructura y servicios públicos de salud para la comunidad',
          'Sede hospitalaria del sistema público provincial en el sur tucumano',
        ]
      : [
          'Equipo de salud y pasantes en actividades asistenciales en La Cocha',
          'Atención comunitaria y controles de salud en terreno',
          'Instalaciones y equipo interdisciplinario del Hospital Dr. Mario V. Stivala',
          'Acompañamiento territorial en centros de salud y parajes rurales',
        ];

  const isGenericFilename = (name: string) =>
    name.startsWith('AISelect') ||
    name.includes('Instagram') ||
    /^(IMG|DSC|PXL|VID|WhatsApp|Photo|Foto)[-_ ]?\d+/i.test(name);

  const photos = Array.from(map.values()).map((item, index) => {
    let caption = defaultCaptions[index % defaultCaptions.length];
    if (!isGenericFilename(item.name)) {
      caption = item.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
    }
    return {
      id: item.id,
      name: item.name,
      url: `https://lh3.googleusercontent.com/d/${item.id}=s1600`,
      thumbnail: `https://lh3.googleusercontent.com/d/${item.id}=s600`,
      directUrl: `https://drive.google.com/uc?export=view&id=${item.id}`,
      caption,
    };
  });
  const payload = {
    success: true,
    folderId,
    folderUrl,
    count: photos.length,
    photos,
    timestamp: now,
  };
  folderCache.set(folderId, { data: payload, lastFetch: now });
  return payload;
}

function driveApiPlugin(): Plugin {
  return {
    name: 'drive-gallery-api',
    configureServer(server) {
      server.middlewares.use('/api/drive-photos', async (req, res) => {
        try {
          const urlObj = new URL(req.url || '/', 'http://localhost');
          const force = urlObj.searchParams.get('force') === 'true';
          const folderId = urlObj.searchParams.get('folderId') || undefined;
          const data = await getDrivePhotos(folderId, force);
          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Cache-Control', 'public, max-age=60');
          res.end(JSON.stringify(data));
        } catch (err: any) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ success: false, error: err.message || 'Error al conectar con Drive' }));
        }
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), driveApiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});


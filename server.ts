import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_DRIVE_FOLDER_ID = '1dKSNumq9FMo-VAru-tJs4E2KcxP0Jykj';
const INSTITUTIONAL_DRIVE_FOLDER_ID = '1oF8UPQmRI-_GGi610uBGq7PG6TywOe3O';

// In-memory cache per folderId for Drive photos
const folderCache = new Map<
  string,
  {
    photos: Array<{
      id: string;
      name: string;
      url: string;
      thumbnail: string;
      directUrl: string;
      caption?: string;
    }>;
    lastFetchTime: number;
  }
>();
const CACHE_TTL_MS = 60 * 1000; // 1 minute cache

function sanitizeFolderId(rawId?: string): string {
  if (rawId && /^[a-zA-Z0-9_-]{15,}$/.test(rawId.trim())) {
    return rawId.trim();
  }
  return DEFAULT_DRIVE_FOLDER_ID;
}

export async function fetchDrivePhotos(folderIdInput?: string, force = false) {
  const folderId = sanitizeFolderId(folderIdInput);
  const folderUrl = `https://drive.google.com/drive/folders/${folderId}`;
  const now = Date.now();
  const cachedEntry = folderCache.get(folderId);

  if (!force && cachedEntry && cachedEntry.photos.length > 0 && now - cachedEntry.lastFetchTime < CACHE_TTL_MS) {
    return { folderId, folderUrl, photos: cachedEntry.photos, cached: true, timestamp: cachedEntry.lastFetchTime };
  }

  try {
    const res = await fetch(folderUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'es-ES,es;q=0.9,en;q=0.8',
      },
    });

    if (!res.ok) {
      throw new Error(`Google Drive returned status ${res.status}`);
    }

    const html = await res.text();

    // Parse files from Google Drive folder HTML
    const regex = /data-id="([a-zA-Z0-9_-]{25,})".*?aria-label="([^"]+)"/g;
    let m;
    const foundMap = new Map<string, { id: string; name: string }>();

    while ((m = regex.exec(html)) !== null) {
      const id = m[1];
      let label = m[2].replace(/\s+Image\s+Shared$/i, '').replace(/\s+Shared$/i, '').trim();
      if (id !== folderId && label !== 'Shared' && label.length > 0) {
        if (!foundMap.has(id)) {
          foundMap.set(id, { id, name: label });
        }
      }
    }

    // Secondary fallback parse for any data-id if aria-label differed
    if (foundMap.size === 0) {
      const regex2 = /data-id="([a-zA-Z0-9_-]{25,})"/g;
      let m2;
      let counter = 1;
      while ((m2 = regex2.exec(html)) !== null) {
        const id = m2[1];
        if (id !== folderId && !foundMap.has(id)) {
          foundMap.set(id, { id, name: `Foto_${counter++}.jpg` });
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

    const photos = Array.from(foundMap.values()).map((item, index) => {
      let caption = defaultCaptions[index % defaultCaptions.length];
      if (!isGenericFilename(item.name)) {
        caption = item.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
      }
      return {
        id: item.id,
        name: item.name,
        // High quality Google usercontent CDN URL
        url: `https://lh3.googleusercontent.com/d/${item.id}=s1600`,
        thumbnail: `https://lh3.googleusercontent.com/d/${item.id}=s600`,
        directUrl: `https://drive.google.com/uc?export=view&id=${item.id}`,
        caption,
      };
    });

    if (photos.length > 0) {
      folderCache.set(folderId, { photos, lastFetchTime: now });
    }

    const latest = folderCache.get(folderId);
    return {
      folderId,
      folderUrl,
      photos: latest?.photos || photos,
      cached: false,
      timestamp: latest?.lastFetchTime || now,
    };
  } catch (err: any) {
    console.error('Error fetching Google Drive folder:', err);
    if (cachedEntry && cachedEntry.photos.length > 0) {
      return {
        folderId,
        folderUrl,
        photos: cachedEntry.photos,
        cached: true,
        error: err.message,
        timestamp: cachedEntry.lastFetchTime,
      };
    }
    throw err;
  }
}

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json());

  // API endpoint for Google Drive Folder
  app.get('/api/drive-photos', async (req, res) => {
    const requestedFolderId = typeof req.query.folderId === 'string' ? req.query.folderId : undefined;
    try {
      const force = req.query.force === 'true';
      const result = await fetchDrivePhotos(requestedFolderId, force);
      res.json({
        success: true,
        folderId: result.folderId,
        folderUrl: result.folderUrl,
        count: result.photos.length,
        photos: result.photos,
        cached: result.cached,
        timestamp: result.timestamp,
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message || 'Error al obtener fotos de Google Drive',
        folderId: sanitizeFolderId(requestedFolderId),
        photos: [],
      });
    }
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

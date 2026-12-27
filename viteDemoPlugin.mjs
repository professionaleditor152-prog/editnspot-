import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CACHE_DIR = path.resolve(__dirname, 'node_modules', '.cache', 'naveen-cms-demo');
const SNAPSHOT_FILE = path.join(CACHE_DIR, 'snapshot.json');
const BLOBS_DIR = path.join(CACHE_DIR, 'blobs');

const MIME_MAP = {
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
};

function ensureDirs() {
  fs.mkdirSync(BLOBS_DIR, { recursive: true });
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

function readRawBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

const PORTFOLIO_SRC_ROOT = 'D:/anti gravity website creation/editnspot portfolio';
const PORTFOLIO_OPT_ROOT = 'D:/anti gravity website creation/editnspot portfolio/_optimized';

function sendVideoFile(req, res, rootDir, relPath) {
  const cleaned = decodeURIComponent(relPath).replace(/^\/+/, '');
  const safeOptRoot = path.resolve(PORTFOLIO_OPT_ROOT);
  const optCandidate = path.resolve(safeOptRoot, cleaned);
  let resolved = null;
  let activeRoot = null;

  if (
    (optCandidate.startsWith(safeOptRoot + path.sep) || optCandidate === safeOptRoot) &&
    fs.existsSync(optCandidate) &&
    !fs.statSync(optCandidate).isDirectory()
  ) {
    resolved = optCandidate;
    activeRoot = safeOptRoot;
  } else {
    const safeRoot = path.resolve(rootDir);
    const rawCandidate = path.resolve(safeRoot, cleaned);
    if (!rawCandidate.startsWith(safeRoot + path.sep) && rawCandidate !== safeRoot) {
      return sendJson(res, 403, { error: 'Forbidden' });
    }
    resolved = rawCandidate;
    activeRoot = safeRoot;
  }

  if (!resolved || !fs.existsSync(resolved) || fs.statSync(resolved).isDirectory()) {
    return sendJson(res, 404, { error: 'Media file not found' });
  }
  const stat = fs.statSync(resolved);
  const ext = path.extname(resolved).toLowerCase();
  const mime = MIME_MAP[ext] || 'application/octet-stream';
  const range = req.headers.range;

  res.setHeader('Content-Type', mime);
  res.setHeader('Accept-Ranges', 'bytes');
  res.setHeader('Cache-Control', 'public, max-age=3600');

  if (range) {
    const parts = range.replace(/bytes=/, '').split('-');
    const start = parseInt(parts[0], 10) || 0;
    const end = parts[1] ? Math.min(parseInt(parts[1], 10), stat.size - 1) : stat.size - 1;
    res.statusCode = 206;
    res.setHeader('Content-Range', `bytes ${start}-${end}/${stat.size}`);
    res.setHeader('Content-Length', String(end - start + 1));
    if (req.method === 'HEAD') return res.end();
    return fs.createReadStream(resolved, { start, end }).pipe(res);
  }

  res.statusCode = 200;
  res.setHeader('Content-Length', String(stat.size));
  if (req.method === 'HEAD') return res.end();
  return fs.createReadStream(resolved).pipe(res);
}

function attachMediaMiddlewares(server) {
  server.middlewares.use(async (req, res, next) => {
    if (req.url && req.url.startsWith('/__portfolio_media/')) {
      try {
        const rel = req.url.split('?')[0].slice('/__portfolio_media/'.length);
        return sendVideoFile(req, res, PORTFOLIO_SRC_ROOT, rel);
      } catch (err) {
        return sendJson(res, 500, { error: err instanceof Error ? err.message : 'Media error' });
      }
    }

    if (!req.url || !req.url.startsWith('/__cms_api/')) {
      return next();
    }

        try {
          ensureDirs();
          const urlObj = new URL(req.url, 'http://localhost');
          const subPath = urlObj.pathname.replace(/^\/__cms_api\//, '');

          if (subPath === 'snapshot' && req.method === 'GET') {
            if (!fs.existsSync(SNAPSHOT_FILE)) {
              res.statusCode = 204;
              return res.end();
            }
            const raw = fs.readFileSync(SNAPSHOT_FILE, 'utf8');
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.setHeader('Cache-Control', 'no-store');
            return res.end(raw);
          }

          if (subPath === 'snapshot' && req.method === 'PUT') {
            const buf = await readRawBody(req);
            const text = buf.toString('utf8');
            JSON.parse(text);
            fs.writeFileSync(SNAPSHOT_FILE, text, 'utf8');
            return sendJson(res, 200, { ok: true, updatedAt: Date.now() });
          }

          if (subPath === 'snapshot' && req.method === 'DELETE') {
            if (fs.existsSync(SNAPSHOT_FILE)) fs.unlinkSync(SNAPSHOT_FILE);
            return sendJson(res, 200, { ok: true });
          }

          if (subPath === 'blob' && req.method === 'POST') {
            const origName = urlObj.searchParams.get('name') || 'upload.bin';
            const extMatch = origName.toLowerCase().match(/\.(mp4|webm|mov|webp|png|jpg|jpeg)$/);
            const ext = extMatch ? `.${extMatch[1]}` : '.bin';
            const id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}${ext}`;
            const buf = await readRawBody(req);
            fs.writeFileSync(path.join(BLOBS_DIR, id), buf);
            return sendJson(res, 200, {
              id,
              url: `/__cms_api/blob/${id}`,
              size: buf.length,
            });
          }

          if (subPath.startsWith('blob/')) {
            const safeName = path.basename(subPath.slice(5));
            const filePath = path.join(BLOBS_DIR, safeName);

            if (req.method === 'DELETE') {
              if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
              return sendJson(res, 200, { deleted: true });
            }

            if (req.method === 'GET' || req.method === 'HEAD') {
              if (!fs.existsSync(filePath)) {
                return sendJson(res, 404, { error: 'Blob not found' });
              }
              const stat = fs.statSync(filePath);
              const ext = path.extname(safeName).toLowerCase();
              const mime = MIME_MAP[ext] || 'application/octet-stream';
              const range = req.headers.range;

              res.setHeader('Content-Type', mime);
              res.setHeader('Accept-Ranges', 'bytes');
              res.setHeader('Cache-Control', 'public, max-age=3600');

              if (range) {
                const parts = range.replace(/bytes=/, '').split('-');
                const start = parseInt(parts[0], 10) || 0;
                const end = parts[1] ? Math.min(parseInt(parts[1], 10), stat.size - 1) : stat.size - 1;
                res.statusCode = 206;
                res.setHeader('Content-Range', `bytes ${start}-${end}/${stat.size}`);
                res.setHeader('Content-Length', String(end - start + 1));
                if (req.method === 'HEAD') return res.end();
                return fs.createReadStream(filePath, { start, end }).pipe(res);
              }

              res.statusCode = 200;
              res.setHeader('Content-Length', String(stat.size));
              if (req.method === 'HEAD') return res.end();
              return fs.createReadStream(filePath).pipe(res);
            }
          }

          return sendJson(res, 404, { error: 'Unknown CMS demo endpoint' });
        } catch (err) {
          return sendJson(res, 500, { error: err instanceof Error ? err.message : 'Demo bridge error' });
        }
  });
}

export function cmsDemoBridgePlugin() {
  return {
    name: 'naveen-cms-demo-bridge',
    configureServer(server) {
      attachMediaMiddlewares(server);
    },
    configurePreviewServer(server) {
      attachMediaMiddlewares(server);
    },
  };
}

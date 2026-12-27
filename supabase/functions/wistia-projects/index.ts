import {
  CORS_HEADERS,
  HttpError,
  handleError,
  jsonResponse,
  requireAdmin,
  sanitizeText,
  writeAuditLog,
} from '../_shared/wistia.ts';

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS });
  }

  try {
    const ctx = await requireAdmin(req);
    const body = req.method === 'GET' ? {} : await req.json().catch(() => ({}));
    const action = body.action || (req.method === 'POST' && body.name ? 'create' : 'list');

    if (action === 'create') {
      const name = sanitizeText(body.name, 120);
      if (!name) throw new HttpError(400, 'Project name is required.');

      const res = await fetch('https://api.wistia.com/v1/projects.json', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${ctx.wistiaToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          anonymousCanUpload: false,
          anonymousCanDownload: false,
          public: Boolean(body.public ?? true),
        }),
      });

      const payload = await res.json();
      if (!res.ok) {
        throw new HttpError(res.status, payload?.error || 'Failed to create Wistia project.');
      }

      await writeAuditLog(
        ctx.adminClient,
        ctx.userEmail,
        'create_wistia_project',
        'wistia_project',
        String(payload.hashedId || payload.id || ''),
        `Created Wistia project "${name}"`
      );

      return jsonResponse({
        project: {
          id: String(payload.hashedId || payload.id),
          numeric_id: payload.id,
          name: payload.name,
          media_count: payload.mediaCount ?? 0,
        },
      });
    }

    const res = await fetch('https://api.wistia.com/v1/projects.json?per_page=100', {
      headers: {
        Authorization: `Bearer ${ctx.wistiaToken}`,
      },
    });
    const projects = await res.json();
    if (!res.ok) {
      throw new HttpError(res.status, projects?.error || 'Failed to fetch Wistia projects.');
    }

    const normalized = Array.isArray(projects)
      ? projects.map((p) => ({
          id: String(p.hashedId || p.id),
          numeric_id: p.id,
          name: p.name,
          media_count: p.mediaCount ?? 0,
        }))
      : [];

    return jsonResponse({
      connected: true,
      projects: normalized,
    });
  } catch (err) {
    return handleError(err);
  }
});

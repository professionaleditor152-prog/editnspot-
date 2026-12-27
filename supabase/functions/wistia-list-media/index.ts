import {
  CORS_HEADERS,
  HttpError,
  handleError,
  jsonResponse,
  mapWistiaStatus,
  requireAdmin,
  sanitizeText,
} from '../_shared/wistia.ts';

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS });
  }

  try {
    const ctx = await requireAdmin(req);
    const body = req.method === 'GET' ? {} : await req.json().catch(() => ({}));

    const page = Math.max(1, Number(body.page || 1));
    const perPage = Math.min(100, Math.max(1, Number(body.per_page || 20)));
    const searchName = sanitizeText(body.search || body.name || '', 120);
    const projectId = sanitizeText(body.project_id || '', 80);

    const url = new URL('https://api.wistia.com/v1/medias.json');
    url.searchParams.set('page', String(page));
    url.searchParams.set('per_page', String(perPage));
    url.searchParams.set('sort_by', 'created');
    url.searchParams.set('sort_direction', '0');
    url.searchParams.set('type', 'Video');
    if (searchName) url.searchParams.set('name', searchName);
    if (projectId) url.searchParams.set('project_id', projectId);

    const res = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${ctx.wistiaToken}`,
      },
    });
    const list = await res.json();
    if (!res.ok) {
      throw new HttpError(res.status, list?.error || 'Failed to list Wistia media.');
    }

    const items = Array.isArray(list)
      ? list.map((m) => ({
          wistia_hashed_id: String(m.hashed_id || ''),
          title: String(m.name || 'Untitled'),
          description: String(m.description || ''),
          duration: Number(m.duration || 0),
          thumbnail_url: String(m?.thumbnail?.url || ''),
          status: mapWistiaStatus(m.status),
          project_id: String(m?.project?.hashedId || ''),
          project_name: String(m?.project?.name || ''),
          created_at: String(m.created || new Date().toISOString()),
        }))
      : [];

    return jsonResponse({
      items,
      page,
      per_page: perPage,
      has_more: items.length === perPage,
    });
  } catch (err) {
    return handleError(err);
  }
});

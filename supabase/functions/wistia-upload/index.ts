import {
  CORS_HEADERS,
  HttpError,
  handleError,
  jsonResponse,
  mapWistiaStatus,
  requireAdmin,
  sanitizeText,
  writeAuditLog,
} from '../_shared/wistia.ts';

const ALLOWED_VIDEO_TYPES = new Set([
  'video/mp4',
  'video/webm',
  'video/quicktime',
  'application/octet-stream',
]);
const ALLOWED_EXT = /\.(mp4|webm|mov)$/i;
const MAX_UPLOAD_BYTES = 500 * 1024 * 1024;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_UPLOADS_IN_WINDOW = 25;

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS });
  }

  try {
    if (req.method !== 'POST') {
      throw new HttpError(405, 'Method not allowed.');
    }

    const ctx = await requireAdmin(req);

    // Rate-limit recent uploads per admin
    const sinceIso = new Date(Date.now() - RATE_LIMIT_WINDOW_MS).toISOString();
    const { count: recentCount } = await ctx.adminClient
      .from('audit_logs')
      .select('id', { count: 'exact', head: true })
      .eq('actor_email', ctx.userEmail)
      .eq('action', 'upload_video')
      .gte('created_at', sinceIso);

    if ((recentCount ?? 0) >= MAX_UPLOADS_IN_WINDOW) {
      throw new HttpError(429, 'Upload rate limit exceeded. Wait a few minutes before uploading again.');
    }

    const contentType = req.headers.get('content-type') || '';
    const wistiaForm = new FormData();
    let title = '';
    let description = '';
    let projectId = '';

    if (contentType.includes('multipart/form-data')) {
      const form = await req.formData();
      const file = form.get('file');
      if (!(file instanceof File)) {
        throw new HttpError(400, 'Missing video file field.');
      }
      if (!ALLOWED_VIDEO_TYPES.has(file.type) && !ALLOWED_EXT.test(file.name)) {
        throw new HttpError(400, 'Unsupported video format. Allowed: MP4, WebM, MOV.');
      }
      if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
        throw new HttpError(400, 'Video size must be between 1 byte and 500 MB.');
      }
      title = sanitizeText(form.get('name') || file.name.replace(/\.[^.]+$/, ''), 160);
      description = sanitizeText(form.get('description') || '', 1000);
      projectId = sanitizeText(form.get('project_id') || '', 80);

      wistiaForm.set('file', file, file.name);
    } else {
      const body = await req.json();
      const importUrl = String(body.import_url || '').trim();
      if (!/^https?:\/\//i.test(importUrl)) {
        throw new HttpError(400, 'Valid http(s) import_url or multipart file is required.');
      }
      title = sanitizeText(body.name || 'Imported Video', 160);
      description = sanitizeText(body.description || '', 1000);
      projectId = sanitizeText(body.project_id || '', 80);
      wistiaForm.set('url', importUrl);
    }

    if (title) wistiaForm.set('name', title);
    if (description) wistiaForm.set('description', description);
    if (projectId) wistiaForm.set('project_id', projectId);

    const uploadRes = await fetch('https://upload.wistia.com', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${ctx.wistiaToken}`,
      },
      body: wistiaForm,
    });

    const uploaded = await uploadRes.json();
    if (!uploadRes.ok) {
      throw new HttpError(uploadRes.status, uploaded?.error || 'Wistia upload failed.');
    }

    const hashedId = String(uploaded.hashed_id || uploaded.hashedId || '');
    if (!hashedId) {
      throw new HttpError(502, 'Wistia did not return a hashed_id.');
    }

    const thumbUrl = uploaded?.thumbnail?.url || '';
    const status = mapWistiaStatus(uploaded.status);

    const { data: videoRow, error: dbErr } = await ctx.adminClient
      .from('videos')
      .upsert(
        {
          wistia_hashed_id: hashedId,
          title: sanitizeText(uploaded.name || title, 160),
          description,
          duration: Number(uploaded.duration || 0),
          thumbnail_url: thumbUrl,
          status,
          project_id: String(uploaded?.project?.hashedId || projectId || ''),
          project_name: String(uploaded?.project?.name || ''),
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'wistia_hashed_id' }
      )
      .select('*')
      .single();

    if (dbErr) throw new HttpError(500, dbErr.message);

    await writeAuditLog(
      ctx.adminClient,
      ctx.userEmail,
      'upload_video',
      'video',
      String(videoRow.id),
      `Uploaded video "${videoRow.title}" (${hashedId})`
    );

    return jsonResponse({
      video: videoRow,
      hashed_id: hashedId,
      name: videoRow.title,
      duration: videoRow.duration,
      thumbnail_url: videoRow.thumbnail_url,
      status: videoRow.status,
    });
  } catch (err) {
    return handleError(err);
  }
});

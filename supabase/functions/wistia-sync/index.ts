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

async function syncSingleHashedId(
  ctx: Awaited<ReturnType<typeof requireAdmin>>,
  hashedId: string
) {
  const res = await fetch(`https://api.wistia.com/v1/medias/${hashedId}.json`, {
    headers: { Authorization: `Bearer ${ctx.wistiaToken}` },
  });
  const m = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new HttpError(res.status, m?.error || `Failed to sync Wistia media ${hashedId}.`);
  }

  const patch = {
    wistia_hashed_id: String(m.hashed_id || hashedId),
    title: sanitizeText(m.name || 'Untitled', 160),
    description: sanitizeText(m.description || '', 2000),
    duration: Number(m.duration || 0),
    thumbnail_url: String(m?.thumbnail?.url || ''),
    status: mapWistiaStatus(m.status),
    project_id: String(m?.project?.hashedId || ''),
    project_name: String(m?.project?.name || ''),
    updated_at: new Date().toISOString(),
  };

  const { data, error } = await ctx.adminClient
    .from('videos')
    .upsert(patch, { onConflict: 'wistia_hashed_id' })
    .select('*')
    .single();
  if (error) throw new HttpError(500, error.message);
  return data;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS });
  }

  try {
    const ctx = await requireAdmin(req);
    const body = await req.json().catch(() => ({}));
    const syncAll = Boolean(body.sync_all);
    const hashedId = sanitizeText(body.hashed_id || '', 80);

    if (syncAll) {
      const { data: rows, error } = await ctx.adminClient
        .from('videos')
        .select('id, wistia_hashed_id');
      if (error) throw new HttpError(500, error.message);

      const synced: unknown[] = [];
      const failed: Array<{ hashed_id: string; error: string }> = [];

      for (const row of rows || []) {
        const hid = row.wistia_hashed_id;
        if (!hid || hid.startsWith('demo_')) continue;
        try {
          const updated = await syncSingleHashedId(ctx, hid);
          synced.push(updated);
        } catch (err) {
          failed.push({
            hashed_id: hid,
            error: err instanceof Error ? err.message : 'Sync failed',
          });
        }
      }

      await writeAuditLog(
        ctx.adminClient,
        ctx.userEmail,
        'sync_all_videos',
        'video',
        'batch',
        `Synced ${synced.length} videos from Wistia (${failed.length} failed)`
      );

      return jsonResponse({ synced, failed });
    }

    if (!hashedId) {
      throw new HttpError(400, 'hashed_id or sync_all=true is required.');
    }

    const video = await syncSingleHashedId(ctx, hashedId);
    return jsonResponse({ video });
  } catch (err) {
    return handleError(err);
  }
});

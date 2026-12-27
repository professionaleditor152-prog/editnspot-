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

async function findVideoReferences(adminClient: any, videoId: string) {
  const [worksRes, testRes, skillRes, pkgRes, aboutRes, secRes, setRes] = await Promise.all([
    adminClient.from('works').select('id, title').eq('video_id', videoId),
    adminClient.from('testimonials').select('id, client_name').eq('video_id', videoId),
    adminClient.from('skills').select('id, name').eq('video_id', videoId),
    adminClient.from('packages').select('id, name').eq('video_id', videoId),
    adminClient.from('about_blocks').select('id, role').eq('video_id', videoId),
    adminClient.from('sections').select('id, title, type').eq('video_id', videoId),
    adminClient.from('site_settings').select('id').eq('hero_video_id', videoId),
  ]);

  const refs: Array<{ type: string; id: string; label: string }> = [];
  for (const r of worksRes.data || []) refs.push({ type: 'work', id: r.id, label: r.title });
  for (const r of testRes.data || []) refs.push({ type: 'testimonial', id: r.id, label: r.client_name });
  for (const r of skillRes.data || []) refs.push({ type: 'skill', id: r.id, label: r.name });
  for (const r of pkgRes.data || []) refs.push({ type: 'package', id: r.id, label: r.name });
  for (const r of aboutRes.data || []) refs.push({ type: 'about', id: r.id, label: r.role });
  for (const r of secRes.data || []) refs.push({ type: 'section', id: r.id, label: r.title || r.type });
  if ((setRes.data || []).length > 0) refs.push({ type: 'hero', id: 'main', label: 'Hero Showcase Video' });
  return refs;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS });
  }

  try {
    const ctx = await requireAdmin(req);
    const body = await req.json();
    const action = String(body.action || 'update');
    const hashedId = sanitizeText(body.hashed_id || '', 80);
    const videoId = sanitizeText(body.video_id || '', 80);

    if (!hashedId && !videoId) {
      throw new HttpError(400, 'hashed_id or video_id is required.');
    }

    let resolvedRow: any = null;
    if (videoId) {
      const { data } = await ctx.adminClient.from('videos').select('*').eq('id', videoId).maybeSingle();
      resolvedRow = data;
    } else if (hashedId) {
      const { data } = await ctx.adminClient
        .from('videos')
        .select('*')
        .eq('wistia_hashed_id', hashedId)
        .maybeSingle();
      resolvedRow = data;
    }

    const effectiveHashedId = resolvedRow?.wistia_hashed_id || hashedId;

    if (action === 'check_references') {
      if (!resolvedRow?.id) return jsonResponse({ references: [] });
      const references = await findVideoReferences(ctx.adminClient, resolvedRow.id);
      return jsonResponse({ references });
    }

    if (action === 'delete') {
      if (resolvedRow?.id && !body.force) {
        const references = await findVideoReferences(ctx.adminClient, resolvedRow.id);
        if (references.length > 0) {
          return jsonResponse({ requires_confirmation: true, references }, 409);
        }
      }

      if (effectiveHashedId && !effectiveHashedId.startsWith('demo_')) {
        const delRes = await fetch(`https://api.wistia.com/v1/medias/${effectiveHashedId}.json`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${ctx.wistiaToken}` },
        });
        if (!delRes.ok && delRes.status !== 404) {
          const errPayload = await delRes.json().catch(() => ({}));
          throw new HttpError(delRes.status, errPayload?.error || 'Failed to delete Wistia media.');
        }
      }

      if (resolvedRow?.id) {
        await ctx.adminClient.from('videos').delete().eq('id', resolvedRow.id);
      }

      await writeAuditLog(
        ctx.adminClient,
        ctx.userEmail,
        'delete_video',
        'video',
        String(resolvedRow?.id || effectiveHashedId),
        `Deleted video "${resolvedRow?.title || effectiveHashedId}"`
      );

      return jsonResponse({ deleted: true, hashed_id: effectiveHashedId });
    }

    // Rename / update description / tags / player_config / custom_thumbnail_url
    const name = body.name !== undefined ? sanitizeText(body.name, 160) : undefined;
    const description = body.description !== undefined ? sanitizeText(body.description, 2000) : undefined;

    let remoteData: any = null;
    if (effectiveHashedId && !effectiveHashedId.startsWith('demo_') && (name !== undefined || description !== undefined)) {
      const updatePayload: Record<string, string> = {};
      if (name !== undefined) updatePayload.name = name;
      if (description !== undefined) updatePayload.description = description;

      const updRes = await fetch(`https://api.wistia.com/v1/medias/${effectiveHashedId}.json`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${ctx.wistiaToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatePayload),
      });
      remoteData = await updRes.json().catch(() => ({}));
      if (!updRes.ok) {
        throw new HttpError(updRes.status, remoteData?.error || 'Failed to update Wistia media.');
      }
    }

    const dbPatch: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (name !== undefined) dbPatch.title = name;
    if (description !== undefined) dbPatch.description = description;
    if (Array.isArray(body.tags)) {
      dbPatch.tags = body.tags.map((t: unknown) => sanitizeText(t, 40)).filter(Boolean);
    }
    if (body.custom_thumbnail_url !== undefined) {
      dbPatch.custom_thumbnail_url = String(body.custom_thumbnail_url || '').trim();
    }
    if (body.player_config && typeof body.player_config === 'object') {
      dbPatch.player_config = body.player_config;
    }
    if (remoteData?.status) {
      dbPatch.status = mapWistiaStatus(remoteData.status);
    }

    let updatedRow = resolvedRow;
    if (resolvedRow?.id) {
      const { data, error } = await ctx.adminClient
        .from('videos')
        .update(dbPatch)
        .eq('id', resolvedRow.id)
        .select('*')
        .single();
      if (error) throw new HttpError(500, error.message);
      updatedRow = data;
    }

    await writeAuditLog(
      ctx.adminClient,
      ctx.userEmail,
      'update_video',
      'video',
      String(updatedRow?.id || effectiveHashedId),
      `Updated video "${updatedRow?.title || effectiveHashedId}"`,
      dbPatch
    );

    return jsonResponse({ video: updatedRow });
  } catch (err) {
    return handleError(err);
  }
});

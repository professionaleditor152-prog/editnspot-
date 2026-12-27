import { createClient, type SupabaseClient } from 'https://esm.sh/@supabase/supabase-js@2.47.10';

export const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
};

export function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
  });
}

export function sanitizeText(input: unknown, maxLen = 400): string {
  return String(input ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

export function mapWistiaStatus(status?: string): 'queued' | 'processing' | 'ready' | 'failed' {
  const s = String(status || '').toLowerCase();
  if (s === 'ready') return 'ready';
  if (s === 'failed') return 'failed';
  if (s === 'queued') return 'queued';
  return 'processing';
}

export interface AdminContext {
  userEmail: string;
  userId: string;
  adminClient: SupabaseClient;
  wistiaToken: string;
}

export async function requireAdmin(req: Request): Promise<AdminContext> {
  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  const wistiaToken = Deno.env.get('WISTIA_API_TOKEN');

  if (!supabaseUrl || !serviceKey) {
    throw new HttpError(500, 'Supabase Edge Function environment is incomplete.');
  }
  if (!wistiaToken) {
    throw new HttpError(500, 'WISTIA_API_TOKEN Edge Function secret is not configured.');
  }

  const authHeader = req.headers.get('Authorization') || '';
  const jwt = authHeader.replace(/^Bearer\s+/i, '').trim();
  if (!jwt) {
    throw new HttpError(401, 'Missing Authorization bearer token.');
  }

  const adminClient = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data: userData, error: userErr } = await adminClient.auth.getUser(jwt);
  if (userErr || !userData?.user?.email) {
    throw new HttpError(401, 'Invalid or expired user session.');
  }

  const email = userData.user.email.toLowerCase();
  const { data: adminRow, error: adminErr } = await adminClient
    .from('admins')
    .select('id, role')
    .or(`user_id.eq.${userData.user.id},email.ilike.${email}`)
    .maybeSingle();

  if (adminErr || !adminRow) {
    throw new HttpError(403, 'User is not authorized in public.admins.');
  }

  return {
    userEmail: email,
    userId: userData.user.id,
    adminClient,
    wistiaToken,
  };
}

export async function writeAuditLog(
  adminClient: SupabaseClient,
  actorEmail: string,
  action: string,
  entityType: string,
  entityId: string,
  summary: string,
  diff: Record<string, unknown> = {}
) {
  await adminClient.from('audit_logs').insert({
    actor_email: actorEmail,
    action,
    entity_type: entityType,
    entity_id: entityId,
    summary,
    diff,
  });
}

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function handleError(err: unknown): Response {
  if (err instanceof HttpError) {
    return jsonResponse({ error: err.message }, err.status);
  }
  const msg = err instanceof Error ? err.message : 'Unexpected Edge Function error.';
  return jsonResponse({ error: msg }, 500);
}

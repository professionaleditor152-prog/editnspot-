import type { SupabaseClient } from '@supabase/supabase-js';

export const supabaseUrl: string;
export const supabaseAnonKey: string;
export const isSupabaseConfigured: boolean;
export function getSupabaseClient(): SupabaseClient | null;
export function createClient(): SupabaseClient;

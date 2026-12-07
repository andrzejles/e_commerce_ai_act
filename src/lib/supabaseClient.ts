import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from './supabaseConfig';

const envUrl = (import.meta.env.VITE_SUPABASE_URL ?? '').trim();
const envPublishableKey = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? '').trim();

const resolvedUrl = envUrl || SUPABASE_URL.trim();
const resolvedPublishableKey = envPublishableKey || SUPABASE_PUBLISHABLE_KEY.trim();

function validateSupabaseConfig(url: string, key: string): string | null {
  if (!url || !key) {
    return 'Brak konfiguracji Supabase. Ustaw VITE_SUPABASE_URL i VITE_SUPABASE_PUBLISHABLE_KEY lub uzupełnij plik src/lib/supabaseConfig.ts (wyłącznie Project URL oraz klucz publishable).';
  }

  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return 'Nieprawidłowy adres projektu Supabase — wymagany protokół https://.';
    }
  } catch {
    return 'Nieprawidłowy format adresu SUPABASE_URL w konfiguracji.';
  }

  if (key.startsWith('sb_secret_')) {
    return 'Wykryto klucz tajny (sb_secret_). W przeglądarce wolno używać wyłącznie klucza publishable (sb_publishable_).';
  }

  return null;
}

export const supabaseConfigError: string | null = validateSupabaseConfig(
  resolvedUrl,
  resolvedPublishableKey
);

export const isSupabaseConfigured: boolean = supabaseConfigError === null;

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(resolvedUrl, resolvedPublishableKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export function requireSupabaseClient(): SupabaseClient {
  if (!supabase) {
    throw new Error(
      supabaseConfigError ??
        'Brak konfiguracji Supabase. Uzupełnij src/lib/supabaseConfig.ts.'
    );
  }
  return supabase;
}

import { useState, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import { AlertTriangle, ArrowLeft, Lock, LogIn } from 'lucide-react';
import {
  isSupabaseConfigured,
  supabase,
  supabaseConfigError,
} from '../lib/supabaseClient';

interface LoginViewProps {
  reason: 'checkout' | 'history' | 'manual';
  onBackToCatalog: () => void;
  onLoginSuccess: (session: Session | null) => void;
}

function translateAuthError(message: string): string {
  const lower = message.toLowerCase();
  if (
    lower.includes('invalid login credentials') ||
    lower.includes('invalid_credentials') ||
    lower.includes('email not confirmed') ||
    lower.includes('invalid email or password')
  ) {
    return 'Nieprawidłowy e-mail lub hasło';
  }
  if (lower.includes('too many requests') || lower.includes('rate limit')) {
    return 'Zbyt wiele prób logowania. Odczekaj chwilę i spróbuj ponownie.';
  }
  if (lower.includes('network') || lower.includes('fetch')) {
    return 'Błąd połączenia z serwerem logowania. Sprawdź konfigurację Supabase.';
  }
  return 'Nieprawidłowy e-mail lub hasło';
}

export function LoginView({
  reason,
  onBackToCatalog,
  onLoginSuccess,
}: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const reasonCopy =
    reason === 'checkout'
      ? 'Zaloguj się, aby przejść do złożenia zamówienia. Zawartość koszyka pozostanie nienaruszona.'
      : reason === 'history'
        ? 'Zaloguj się, aby zobaczyć historię swoich zamówień zablokowanych na mocy art. 5.'
        : 'Zaloguj się danymi przekazanymi przez administratora.';

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!supabase || !isSupabaseConfigured) {
      setErrorMessage(
        supabaseConfigError ??
          'Brak konfiguracji Supabase. Uzupełnij plik src/lib/supabaseConfig.ts.'
      );
      return;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setErrorMessage('Nieprawidłowy e-mail lub hasło');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (error) {
        setErrorMessage(translateAuthError(error.message));
        return;
      }

      onLoginSuccess(data.session ?? null);
    } catch {
      setErrorMessage('Nie udało się połączyć z usługą logowania Supabase.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-12 pb-20">
      <div className="mb-6">
        <button
          type="button"
          onClick={onBackToCatalog}
          className="inline-flex items-center gap-2 py-2 pr-3 min-h-[40px] text-sm font-medium text-[#4B525C] hover:text-[#111315] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003399] rounded-sm"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Wróć do katalogu</span>
        </button>
      </div>

      <section className="rounded-xl bg-white border border-[#DCE1E8] p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#003399]">
            <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Dostęp chroniony · Supabase Auth</span>
          </div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#111315]">
            Logowanie do Outletu Artykułu 5
          </h1>
          <p className="text-sm text-[#525B68] leading-relaxed">{reasonCopy}</p>
        </div>

        {!isSupabaseConfigured && (
          <div
            role="alert"
            className="rounded-lg bg-[#FEF2F2] border border-[#FECACA] p-4 flex items-start gap-3 text-xs text-[#991B1B]"
          >
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#B91C1C]" aria-hidden="true" />
            <p className="leading-relaxed">{supabaseConfigError}</p>
          </div>
        )}

        <form onSubmit={(e) => void handleSubmit(e)} noValidate className="space-y-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#374151]">Adres e-mail</span>
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={!isSupabaseConfigured || isSubmitting}
              placeholder="uzytkownik@przyklad.pl"
              required
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#CFD6E0] bg-white text-sm text-[#111315] disabled:bg-[#F3F5F8] disabled:text-[#6B7280] focus:outline-none focus:border-[#003399] focus:ring-2 focus:ring-[#003399]/15"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#374151]">Hasło</span>
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={!isSupabaseConfigured || isSubmitting}
              placeholder="••••••••"
              required
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#CFD6E0] bg-white text-sm text-[#111315] disabled:bg-[#F3F5F8] disabled:text-[#6B7280] focus:outline-none focus:border-[#003399] focus:ring-2 focus:ring-[#003399]/15"
            />
          </label>

          {errorMessage && (
            <p
              role="alert"
              className="rounded-lg bg-[#FEF2F2] border border-[#FECACA] px-3.5 py-2.5 text-sm font-medium text-[#B91C1C]"
            >
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={!isSupabaseConfigured || isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg bg-[#003399] text-white text-sm font-semibold hover:bg-[#002673] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003399]"
          >
            <LogIn className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isSubmitting ? 'Logowanie…' : 'Zaloguj się'}</span>
          </button>
        </form>

        <p className="text-xs text-[#525B68] border-t border-[#EDF0F4] pt-4 leading-relaxed">
          Rejestracja jest wyłączona — konta testowe zakłada administrator. Katalog,
          szczegóły produktów i koszyk działają również bez logowania.
        </p>
      </section>
    </div>
  );
}

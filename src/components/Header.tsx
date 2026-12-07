import { LogIn, LogOut, ShoppingBag } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  historyCount: number;
  activeView: 'catalog' | 'detail' | 'checkout' | 'confirmation' | 'history' | 'login';
  userEmail: string | null;
  onNavigateHome: () => void;
  onNavigateCatalog: () => void;
  onNavigateHistory: () => void;
  onNavigateLegal: () => void;
  onOpenLogin: () => void;
  onLogout: () => void;
  onOpenCart: () => void;
}

export function Header({
  cartCount,
  historyCount,
  activeView,
  userEmail,
  onNavigateHome,
  onNavigateCatalog,
  onNavigateHistory,
  onNavigateLegal,
  onOpenLogin,
  onLogout,
  onOpenCart,
}: HeaderProps) {
  return (
    <>
      {/* Slim non-sticky simulation notice banner (keeps mobile sticky height <= 15%) */}
      <div
        role="note"
        className="bg-[#111315] text-[#F1F5F9] text-xs px-4 py-2 text-center leading-snug border-b border-[#262A30]"
      >
        <div className="max-w-7xl mx-auto">
          <span className="font-mono font-semibold text-[#FACC15] mr-1.5">SYMULACJA.</span>
          <span>
            Żaden produkt nie istnieje i nie może zostać legalnie wprowadzony do obrotu w
            UE (art. 5 AI Act).
          </span>
        </div>
      </div>

      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#F7F8FA]/95 backdrop-blur-sm border-b border-[#DCE1E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={onNavigateHome}
            className="font-display text-lg font-bold tracking-tight text-[#111315] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#003399] rounded-sm"
          >
            Outlet Artykułu 5
          </button>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Nawigacja główna"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B525C]"
          >
            <button
              type="button"
              onClick={onNavigateCatalog}
              className={`hover:text-[#111315] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#003399] rounded-sm ${
                activeView === 'catalog' || activeView === 'detail'
                  ? 'text-[#111315]'
                  : ''
              }`}
            >
              Katalog
            </button>
            <button
              type="button"
              onClick={onNavigateHistory}
              className={`hover:text-[#111315] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#003399] rounded-sm ${
                activeView === 'history' ? 'text-[#003399] font-semibold' : ''
              }`}
            >
              {userEmail && historyCount > 0 ? `Historia (${historyCount})` : 'Historia'}
            </button>
            <button
              type="button"
              onClick={onNavigateLegal}
              className="hover:text-[#111315] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#003399] rounded-sm"
            >
              Podstawa prawna
            </button>
          </nav>

          {/* Zone 3: Auth state + Cart action */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {userEmail ? (
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <span
                  title={userEmail}
                  className="hidden sm:inline-block text-xs font-medium text-[#4B525C] truncate max-w-[180px]"
                >
                  {userEmail}
                </span>
                <button
                  type="button"
                  onClick={onLogout}
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border border-[#CFD6E0] bg-white text-xs font-medium text-[#111315] hover:bg-[#F3F5F8] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003399]"
                >
                  <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Wyloguj</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenLogin}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-[#CFD6E0] bg-white text-xs font-medium text-[#111315] hover:bg-[#F3F5F8] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003399]"
              >
                <LogIn className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Zaloguj</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Otwórz koszyk, liczba sztuk: ${cartCount}`}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#003399] text-white text-sm font-medium hover:bg-[#002673] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003399]"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Koszyk</span>
              <span className="font-mono text-xs tabular-nums text-[#D6E2FF]">
                ({cartCount})
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

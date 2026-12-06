interface FooterProps {
  onNavigateCatalog: () => void;
  onNavigateHistory: () => void;
  onOpenCart: () => void;
}

export function Footer({
  onNavigateCatalog,
  onNavigateHistory,
  onOpenCart,
}: FooterProps) {
  return (
    <footer className="border-t border-[#DCE1E8] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#525B68]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-display font-semibold text-[#111315]">
            Outlet Artykułu 5
          </span>
          <span aria-hidden="true">·</span>
          <span>Satyryczny symulator sklepu · Art. 5 ust. 1 lit. a–h AI Act</span>
        </div>

        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={onNavigateCatalog}
            className="hover:text-[#111315] transition-colors cursor-pointer"
          >
            Katalog
          </button>
          <button
            type="button"
            onClick={onNavigateHistory}
            className="hover:text-[#111315] transition-colors cursor-pointer"
          >
            Historia
          </button>
          <button
            type="button"
            onClick={onOpenCart}
            className="hover:text-[#111315] transition-colors cursor-pointer"
          >
            Koszyk
          </button>
        </div>
      </div>
    </footer>
  );
}

import { useMemo, useState } from 'react';
import { ArrowRight, Check, Plus, RefreshCw } from 'lucide-react';
import type { Product, ProductCategory } from '../types/store';
import { formatPlnFromGrosze, formatProductCount } from '../utils/formatters';
import { ProductImage } from './ProductImage';

type CategoryFilter = 'Wszystkie' | ProductCategory;
type SortOption = 'article' | 'price-asc' | 'price-desc' | 'name-asc';

const CATEGORIES: CategoryFilter[] = [
  'Wszystkie',
  'Manipulacja',
  'Scoring i profilowanie',
  'Biometria i wizerunek',
  'Edukacja i nadzór',
];

interface CatalogSectionProps {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  activeCategory: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, quantity?: number) => void;
  onRetryLoad: () => void;
  cartQuantities: Record<string, number>;
}

export function CatalogSection({
  products,
  isLoading,
  error,
  activeCategory,
  onCategoryChange,
  onSelectProduct,
  onAddToCart,
  onRetryLoad,
  cartQuantities,
}: CatalogSectionProps) {
  const [sortBy, setSortBy] = useState<SortOption>('article');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const heroProduct = useMemo(
    () => products.find((p) => p.articleLetter === 'f') ?? products[0] ?? null,
    [products]
  );

  const starterProduct = useMemo(
    () =>
      products.find((p) => p.priceGrosze === 1000) ??
      products.find((p) => p.articleLetter === 'a') ??
      products[0] ??
      null,
    [products]
  );

  const filteredProducts = useMemo(() => {
    const base =
      activeCategory === 'Wszystkie'
        ? [...products]
        : products.filter((p) => p.category === activeCategory);

    switch (sortBy) {
      case 'price-asc':
        return base.sort((a, b) => a.priceGrosze - b.priceGrosze);
      case 'price-desc':
        return base.sort((a, b) => b.priceGrosze - a.priceGrosze);
      case 'name-asc':
        return base.sort((a, b) => a.name.localeCompare(b.name, 'pl'));
      default:
        return base.sort((a, b) => a.articleLetter.localeCompare(b.articleLetter));
    }
  }, [products, activeCategory, sortBy]);

  const handleQuickAdd = (product: Product) => {
    if (product.stock <= 0) return;
    onAddToCart(product, 1);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current));
    }, 900);
  };

  const scrollToCatalog = () => {
    const el = document.getElementById('katalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-20 pb-20">
      {/* Storefront Hero */}
      <section className="border-b border-[#DCE1E8] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <p className="text-xs font-medium text-[#525B68]">
                  Rozporządzenie (UE) AI Act · Art. 5 ust. 1 lit. a–h
                </p>
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#111315] text-balance">
                  Satyryczny outlet systemów AI zakazanych w Unii Europejskiej.
                </h1>
                <p className="text-base text-[#4B525C] leading-relaxed max-w-xl">
                  Osiem pierwotnych zakazów z art. 5 AI Act (obowiązujących od 2 lutego
                  2025 r.) zamienionych w osiem fikcyjnych produktów. Każdy zakup kończy się
                  blokadą i przekazaniem do organu nadzoru rynku.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={scrollToCatalog}
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-[#003399] text-white text-sm font-semibold hover:bg-[#002673] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003399]"
                >
                  <span>Przeglądaj 8 zakazów</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                {starterProduct && (
                  <button
                    type="button"
                    onClick={() => onSelectProduct(starterProduct)}
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg border border-[#CFD6E0] bg-white text-[#111315] text-sm font-medium hover:bg-[#F3F5F8] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003399]"
                  >
                    <span>
                      {starterProduct.name} —{' '}
                      {formatPlnFromGrosze(starterProduct.priceGrosze)}
                    </span>
                  </button>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              {heroProduct ? (
                <button
                  type="button"
                  onClick={() => onSelectProduct(heroProduct)}
                  className="group relative block w-full h-full min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden bg-[#ECEFF3] border border-[#DCE1E8] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003399]"
                >
                  <ProductImage
                    src={heroProduct.imageUrl}
                    visualVariant={heroProduct.visualVariant}
                    alt={heroProduct.name}
                    priority
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 pt-16 flex items-end justify-between gap-4">
                    <div className="text-white">
                      <p className="font-mono text-xs text-white/85">
                        {heroProduct.legalArticleShort} · Wyróżniony przypadek
                      </p>
                      <p className="font-display text-lg font-semibold leading-snug mt-0.5">
                        {heroProduct.name}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-medium text-white tabular-nums whitespace-nowrap shrink-0">
                      {formatPlnFromGrosze(heroProduct.priceGrosze)}
                    </span>
                  </div>
                </button>
              ) : isLoading ? (
                <div className="w-full h-full min-h-[320px] rounded-xl bg-[#ECEFF3] animate-pulse" />
              ) : (
                <div className="w-full h-full min-h-[280px] rounded-xl bg-[#F1F3F6] border border-[#DCE1E8] p-8 flex flex-col justify-center gap-2 text-sm text-[#525B68]">
                  <p className="font-display font-semibold text-[#111315]">
                    Katalog zasilany przez Supabase
                  </p>
                  <p>
                    {error
                      ? 'Uzupełnij konfigurację Supabase, aby pobrać osiem produktów z bazy.'
                      : 'Brak produktów w outlecie.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Product Catalog Grid */}
      <section id="katalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DCE1E8]">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]">
              Katalog artykułu 5 (lit. a–h)
            </h2>
            <p className="text-sm text-[#525B68]">
              {isLoading
                ? 'Wczytywanie katalogu…'
                : error
                  ? 'Błąd odczytu katalogu z bazy danych'
                  : products.length === 0
                    ? 'Brak produktów w outlecie'
                    : `${formatProductCount(filteredProducts.length)} w wybranym widoku`}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Interactive category filter controls */}
            <div
              role="group"
              aria-label="Filtruj według obszaru zakazu"
              className="inline-flex items-center gap-1 p-1 bg-[#ECEFF4] rounded-lg overflow-x-auto max-w-full"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => onCategoryChange(category)}
                    aria-pressed={isActive}
                    className={`px-3 py-2 min-h-[36px] text-xs font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#003399] ${
                      isActive
                        ? 'bg-white text-[#111315] shadow-xs'
                        : 'text-[#4B525C] hover:text-[#111315]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Sort select */}
            <label className="inline-flex items-center gap-2 shrink-0">
              <span className="sr-only">Sortowanie produktów</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="min-h-[42px] px-3.5 py-2 rounded-lg border border-[#CFD6E0] bg-white text-xs font-medium text-[#111315] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#003399]"
              >
                <option value="article">Kolejność art. 5 (lit. a–h)</option>
                <option value="price-asc">Cena: od najniższej</option>
                <option value="price-desc">Cena: od najwyższej</option>
                <option value="name-asc">Nazwa: A–Z</option>
              </select>
            </label>
          </div>
        </div>

        {/* State 1: Loading */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 pt-8">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-white border border-[#DCE1E8] overflow-hidden"
              >
                <div className="aspect-[4/3] bg-[#ECEFF3] animate-pulse" />
                <div className="p-5 space-y-3">
                  <div className="h-4 w-32 bg-[#ECEFF3] rounded animate-pulse" />
                  <div className="h-5 w-3/4 bg-[#ECEFF3] rounded animate-pulse" />
                  <div className="h-4 w-full bg-[#ECEFF3] rounded animate-pulse" />
                  <div className="h-9 w-full bg-[#ECEFF3] rounded animate-pulse mt-4" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* State 2: Error reading from Supabase or missing config */}
        {!isLoading && error && (
          <div
            role="alert"
            className="mt-10 rounded-xl bg-white border border-[#FECACA] p-8 text-center space-y-4"
          >
            <p className="font-display text-base font-semibold text-[#991B1B]">
              Nie udało się wczytać katalogu z bazy danych
            </p>
            <p className="text-sm text-[#525B68] max-w-lg mx-auto leading-relaxed">
              {error}
            </p>
            <button
              type="button"
              onClick={onRetryLoad}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-lg bg-[#111315] text-white text-sm font-medium hover:bg-[#23272D] transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              <span>Spróbuj ponownie</span>
            </button>
          </div>
        )}

        {/* State 3: Empty catalog from DB */}
        {!isLoading && !error && products.length === 0 && (
          <div className="mt-10 rounded-xl bg-white border border-[#DCE1E8] p-10 text-center space-y-3">
            <p className="font-display text-base font-semibold text-[#111315]">
              Brak produktów w outlecie
            </p>
            <p className="text-sm text-[#525B68] max-w-md mx-auto">
              W tabeli produktów nie ma obecnie żadnych aktywnych pozycji do wyświetlenia.
            </p>
            <button
              type="button"
              onClick={onRetryLoad}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg border border-[#CFD6E0] text-sm font-medium text-[#111315] hover:bg-[#F3F5F8] transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              <span>Odśwież katalog</span>
            </button>
          </div>
        )}

        {/* Empty Category Filter State */}
        {!isLoading && !error && products.length > 0 && filteredProducts.length === 0 && (
          <div className="mt-10 rounded-xl bg-white border border-[#DCE1E8] p-10 text-center space-y-3">
            <p className="text-base font-semibold text-[#111315]">
              Brak zakazanych systemów w tej kategorii
            </p>
            <button
              type="button"
              onClick={() => onCategoryChange('Wszystkie')}
              className="inline-flex items-center px-4 py-2 min-h-[40px] rounded-lg border border-[#CFD6E0] text-sm font-medium text-[#111315] hover:bg-[#F3F5F8] transition-colors cursor-pointer"
            >
              Pokaż cały katalog (lit. a–h)
            </button>
          </div>
        )}

        {/* 3-column Product Grid */}
        {!isLoading && !error && filteredProducts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 pt-8">
            {filteredProducts.map((product) => {
              const inCartQty = cartQuantities[product.id] ?? 0;
              const isJustAdded = recentlyAddedId === product.id;
              const isOutOfStock = product.stock <= 0;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col rounded-xl bg-white border border-[#DCE1E8] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-sm"
                >
                  {/* Product Visual (4:3 uniform) */}
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="block relative aspect-[4/3] w-full overflow-hidden bg-[#ECEFF3] cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#003399]"
                  >
                    <ProductImage
                      src={product.imageUrl}
                      visualVariant={product.visualVariant}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  {/* Product Card Body */}
                  <div className="flex flex-1 flex-col p-5">
                    {/* Required legal basis placard on card */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block font-mono text-[11px] font-semibold tracking-tight text-[#003399] bg-[#EEF2FA] border border-[#C9D6F0] px-2 py-0.5 rounded">
                        {product.legalArticleShort}
                      </span>
                      <span className="text-xs text-[#525B68] truncate">
                        {product.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="mt-3 font-display text-[17px] font-semibold leading-snug text-[#111315]">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-left hover:text-[#003399] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003399] rounded-sm"
                      >
                        {product.name}
                      </button>
                    </h3>

                    {/* Exact satirical description */}
                    <p className="mt-2 text-sm text-[#4B525C] leading-relaxed flex-1">
                      {product.shortDescription}
                    </p>

                    {/* Aligned Price & Actions Footer */}
                    <div className="mt-5 pt-4 border-t border-[#EDF0F4] flex items-center justify-between gap-3">
                      <div className="flex flex-col">
                        <span className="font-mono text-[15px] font-semibold text-[#111315] tabular-nums">
                          {formatPlnFromGrosze(product.priceGrosze)}
                        </span>
                        {inCartQty > 0 ? (
                          <span className="text-[11px] text-[#525B68] tabular-nums">
                            W koszyku: {inCartQty} szt.
                          </span>
                        ) : (
                          <span className="text-[11px] text-[#525B68] tabular-nums">
                            Stan: {product.stock} szt.
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="px-3 py-2 min-h-[40px] rounded-lg text-xs font-medium text-[#4B525C] hover:text-[#111315] hover:bg-[#F3F5F8] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#003399]"
                        >
                          Szczegóły
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuickAdd(product)}
                          disabled={isOutOfStock}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#003399] ${
                            isJustAdded
                              ? 'bg-[#15803D] text-white'
                              : 'bg-[#003399] text-white hover:bg-[#002673]'
                          }`}
                        >
                          {isOutOfStock ? (
                            <span>Brak</span>
                          ) : isJustAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>Dodano</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>Do koszyka</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Legal Background Section */}
      <section
        id="podstawa-prawna"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 scroll-mt-24"
      >
        <div className="border-t border-[#DCE1E8] pt-14 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          <div className="space-y-2.5">
            <h3 className="font-display text-base font-semibold text-[#111315]">
              01. Osiem pierwotnych zakazów (2 lutego 2025 r.)
            </h3>
            <p className="text-sm text-[#525B68] leading-relaxed">
              Katalog obejmuje wyłącznie osiem pierwotnych liter (a–h) art. 5 ust. 1 AI
              Act. Każdej literze odpowiada jeden satyryczny produkt, w tym SubliminalCart™
              za 10,00 zł do szybkiego testu przeliczania koszyka (2 × 10 zł = 20 zł).
            </p>
          </div>
          <div className="space-y-2.5">
            <h3 className="font-display text-base font-semibold text-[#111315]">
              02. Sankcje do 35 mln EUR lub 7% obrotu
            </h3>
            <p className="text-sm text-[#525B68] leading-relaxed">
              Za wprowadzenie do obrotu lub oddanie do użytku zakazanych praktyk AI grozi
              administracyjna kara pieniężna do 35 mln EUR albo do 7% światowego rocznego
              obrotu — w zależności od tego, która kwota jest wyższa.
            </p>
          </div>
          <div className="space-y-2.5">
            <h3 className="font-display text-base font-semibold text-[#111315]">
              03. Celowo pominięte zakazy z 2 grudnia 2026 r.
            </h3>
            <p className="text-sm text-[#525B68] leading-relaxed">
              Dwa dodatkowe zakazy dodane w ramach Digital Omnibus — dotyczące aplikacji do
              „rozbierania” zdjęć oraz materiałów CSAM generowanych przez AI — zostały
              świadomie pominięte. Szczegóły prawne znajdują się w pliku README.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

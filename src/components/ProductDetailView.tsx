import { useEffect, useState } from 'react';
import { ArrowLeft, Check, Minus, Plus, Scale, ShoppingBag } from 'lucide-react';
import { fetchProductById } from '../services/catalogService';
import type { Product } from '../types/store';
import { formatPlnFromGrosze } from '../utils/formatters';
import { ProductImage } from './ProductImage';

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
  quantityInCart: number;
  onBack: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onAddAndOpenCart: (product: Product, quantity: number) => void;
}

export function ProductDetailView({
  product,
  relatedProducts,
  quantityInCart,
  onBack,
  onSelectProduct,
  onAddToCart,
  onAddAndOpenCart,
}: ProductDetailViewProps) {
  const [freshProduct, setFreshProduct] = useState<Product>(product);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setFreshProduct(product);
    setQuantity(1);

    let cancelled = false;
    void fetchProductById(product.id)
      .then((row) => {
        if (!cancelled && row) {
          setFreshProduct(row);
        }
      })
      .catch(() => {
        // Zachowujemy produkt z już pobranego katalogu
      });

    return () => {
      cancelled = true;
    };
  }, [product]);

  const activeProduct = freshProduct;
  const isOutOfStock = activeProduct.stock <= 0;

  const handleDecrease = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncrease = () => {
    setQuantity((prev) => Math.min(Math.max(1, activeProduct.stock), prev + 1));
  };

  const handleAdd = () => {
    if (isOutOfStock) return;
    onAddToCart(activeProduct, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
      {/* Breadcrumb Back Action */}
      <div className="mb-8 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 py-2 pr-3 min-h-[40px] text-sm font-medium text-[#4B525C] hover:text-[#111315] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003399] rounded-sm"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Wróć do katalogu</span>
        </button>

        <span className="font-mono text-xs text-[#525B68] tabular-nums">
          {activeProduct.sku}
        </span>
      </div>

      {/* Contiguous Purchase Module (PDP) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#ECEFF3] border border-[#DCE1E8]">
            <ProductImage
              src={activeProduct.imageUrl}
              visualVariant={activeProduct.visualVariant}
              alt={activeProduct.name}
              priority
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-xs text-[#525B68]">
            Status regulacyjny: {activeProduct.origin}
          </p>
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="lg:col-span-5 lg:sticky lg:top-20 space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-block font-mono text-xs font-semibold tracking-tight text-[#003399] bg-[#EEF2FA] border border-[#C9D6F0] px-2.5 py-0.5 rounded">
                {activeProduct.legalArticleShort}
              </span>
              <span className="text-xs text-[#525B68]">
                {activeProduct.category} · Stan: {activeProduct.stock} szt.
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111315] text-balance leading-tight">
              {activeProduct.name}
            </h1>

            <p className="text-xs font-medium text-[#4B525C] inline-flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5 text-[#003399] shrink-0" aria-hidden="true" />
              <span>Podstawa prawna: {activeProduct.legalBasisFull}</span>
            </p>

            <p className="font-mono text-2xl font-semibold text-[#111315] tabular-nums pt-1">
              {formatPlnFromGrosze(activeProduct.priceGrosze)}
            </p>
          </div>

          <p className="text-[15px] text-[#464D57] leading-relaxed">
            {activeProduct.description}
          </p>

          {/* Quantity & Primary Purchase Controls */}
          <div className="pt-2 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <div
                aria-label="Wybierz ilość"
                className="inline-flex items-center rounded-lg border border-[#CFD6E0] bg-white"
              >
                <button
                  type="button"
                  onClick={handleDecrease}
                  disabled={quantity <= 1 || isOutOfStock}
                  aria-label="Zmniejsz ilość"
                  className="w-11 h-11 inline-flex items-center justify-center text-[#111315] hover:bg-[#F3F5F8] disabled:opacity-40 disabled:cursor-not-allowed transition-colors rounded-l-lg cursor-pointer"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="w-12 text-center font-mono text-sm font-semibold text-[#111315] tabular-nums select-none">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={handleIncrease}
                  disabled={quantity >= activeProduct.stock || isOutOfStock}
                  aria-label="Zwiększ ilość"
                  className="w-11 h-11 inline-flex items-center justify-center text-[#111315] hover:bg-[#F3F5F8] disabled:opacity-40 disabled:cursor-not-allowed transition-colors rounded-r-lg cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                disabled={isOutOfStock}
                className={`flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-lg text-sm font-semibold transition-all duration-150 whitespace-nowrap disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003399] ${
                  justAdded
                    ? 'bg-[#15803D] text-white'
                    : 'bg-[#003399] text-white hover:bg-[#002673]'
                }`}
              >
                {isOutOfStock ? (
                  <span>Brak w magazynie</span>
                ) : justAdded ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Dodano do koszyka</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      Dodaj do koszyka ·{' '}
                      {formatPlnFromGrosze(activeProduct.priceGrosze * quantity)}
                    </span>
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => onAddAndOpenCart(activeProduct, quantity)}
              disabled={isOutOfStock}
              className="w-full inline-flex items-center justify-center px-5 py-2.5 min-h-[42px] rounded-lg border border-[#CFD6E0] bg-white text-sm font-medium text-[#111315] hover:bg-[#F3F5F8] disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003399]"
            >
              Dodaj i otwórz koszyk
            </button>

            <p className="text-xs text-[#525B68]">
              Gratis do zamówienia: kara do 35 mln EUR lub 7% światowego obrotu.
            </p>

            {quantityInCart > 0 && (
              <p className="text-xs text-[#003399] font-medium tabular-nums">
                W koszyku znajduje się obecnie {quantityInCart} szt. tego produktu.
              </p>
            )}
          </div>

          {/* Hairline-separated Specifications */}
          <div className="pt-6 border-t border-[#DCE1E8] space-y-3">
            <h2 className="font-display text-sm font-semibold text-[#111315]">
              Karta katalogowa i parametry zakazu
            </h2>
            <dl className="divide-y divide-[#EDF0F4]">
              {activeProduct.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="py-2.5 flex items-baseline justify-between gap-4 text-sm"
                >
                  <dt className="text-[#525B68] shrink-0">{spec.label}</dt>
                  <dd className="text-[#111315] font-medium text-right tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 pt-12 border-t border-[#DCE1E8]">
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <h2 className="font-display text-xl font-bold text-[#111315]">
              Pozostałe zakazy z artykułu 5
            </h2>
            <button
              type="button"
              onClick={onBack}
              className="text-sm font-medium text-[#003399] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
            >
              Zobacz wszystkie 8
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setQuantity(1);
                  onSelectProduct(item);
                }}
                className="group text-left rounded-xl bg-white border border-[#DCE1E8] overflow-hidden hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003399]"
              >
                <div className="aspect-[4/3] bg-[#ECEFF3] overflow-hidden">
                  <ProductImage
                    src={item.imageUrl}
                    visualVariant={item.visualVariant}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4 flex items-baseline justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-semibold text-[#003399]">
                      {item.legalArticleShort}
                    </p>
                    <p className="font-display text-sm font-semibold text-[#111315] truncate mt-0.5 group-hover:text-[#003399] transition-colors">
                      {item.name}
                    </p>
                  </div>
                  <span className="font-mono text-sm font-semibold text-[#111315] tabular-nums whitespace-nowrap shrink-0">
                    {formatPlnFromGrosze(item.priceGrosze)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

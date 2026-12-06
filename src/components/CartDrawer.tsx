import { useEffect } from 'react';
import { ArrowRight, Minus, Plus, Scale, ShoppingBag, Trash2, X } from 'lucide-react';
import type { CartItem, Product } from '../types/store';
import { formatPiecesCount, formatPln } from '../utils/formatters';
import { ProductImage } from './ProductImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  subtotalPln: number;
  totalPieces: number;
  onClose: () => void;
  onUpdateQuantity: (productId: string, nextQuantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onSelectProduct: (product: Product) => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  subtotalPln,
  totalPieces,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onSelectProduct,
  onProceedToCheckout,
}: CartDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Koszyk zakupowy"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#111315]/45 backdrop-blur-[1px] transition-opacity"
        aria-hidden="true"
      />

      {/* Slide-over Panel */}
      <aside className="relative z-10 flex flex-col w-full max-w-md bg-white h-full shadow-2xl border-l border-[#DCE1E8]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#DCE1E8] flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-2.5">
            <h2 className="font-display text-lg font-bold text-[#111315]">Koszyk</h2>
            <span className="text-xs text-[#525B68] tabular-nums">
              {formatPiecesCount(totalPieces)}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij koszyk"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#4B525C] hover:text-[#111315] hover:bg-[#F3F5F8] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#003399]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Cart Content */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-xl bg-[#F1F3F6] flex items-center justify-center text-[#525B68]">
              <ShoppingBag className="w-6 h-6 stroke-[1.5]" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <p className="font-display text-base font-semibold text-[#111315]">
                Twój koszyk jest pusty
              </p>
              <p className="text-sm text-[#525B68] max-w-xs">
                Dodaj wybrany system z katalogu artykułu 5 (np. 2 × SubliminalCart™ po
                10,00 zł), aby przetestować koszyk i symulację zamówienia.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 px-5 py-2.5 min-h-[42px] rounded-lg bg-[#111315] text-white text-sm font-medium hover:bg-[#23272D] transition-colors cursor-pointer"
            >
              Wróć do katalogu
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 divide-y divide-[#EDF0F4]">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="py-5 flex gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProduct(product);
                      onClose();
                    }}
                    className="w-20 h-16 rounded-lg overflow-hidden bg-[#ECEFF3] border border-[#DCE1E8] shrink-0 cursor-pointer"
                  >
                    <ProductImage
                      src={product.imageUrl}
                      visualVariant={product.visualVariant}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col justify-between gap-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] font-semibold text-[#003399]">
                          {product.legalArticleShort}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectProduct(product);
                            onClose();
                          }}
                          className="text-left font-display text-sm font-semibold text-[#111315] hover:text-[#003399] transition-colors leading-snug line-clamp-2 cursor-pointer"
                        >
                          {product.name}
                        </button>
                        <p className="font-mono text-xs text-[#525B68] tabular-nums mt-0.5">
                          {formatPln(product.pricePln)} / szt.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        aria-label={`Usuń ${product.name} z koszyka`}
                        className="w-8 h-8 inline-flex items-center justify-center rounded-md text-[#525B68] hover:text-[#B91C1C] hover:bg-[#FEF2F2] transition-colors shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      {/* Quantity Stepper */}
                      <div className="inline-flex items-center rounded-md border border-[#CFD6E0] bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                          aria-label={`Zmniejsz ilość produktu ${product.name}`}
                          className="w-9 h-9 inline-flex items-center justify-center text-[#111315] hover:bg-[#F3F5F8] transition-colors rounded-l-md cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-9 text-center font-mono text-xs font-semibold text-[#111315] tabular-nums select-none">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(
                              product.id,
                              Math.min(product.stock, quantity + 1)
                            )
                          }
                          disabled={quantity >= product.stock}
                          aria-label={`Zwiększ ilość produktu ${product.name}`}
                          className="w-9 h-9 inline-flex items-center justify-center text-[#111315] hover:bg-[#F3F5F8] disabled:opacity-40 disabled:cursor-not-allowed transition-colors rounded-r-md cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      {/* Line Total */}
                      <span className="font-mono text-sm font-semibold text-[#111315] tabular-nums">
                        {formatPln(product.pricePln * quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary Footer */}
            <div className="px-6 py-5 border-t border-[#DCE1E8] bg-[#F7F8FA] space-y-4">
              {/* Required Satirical Cart Bonus */}
              <div className="rounded-lg bg-[#EEF2FA] border border-[#C9D6F0] px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-[#1E3A8A]">
                <Scale className="w-4 h-4 shrink-0 mt-0.5 text-[#003399]" aria-hidden="true" />
                <p className="leading-snug">
                  <span className="font-semibold">Gratis do zamówienia:</span> kara do 35
                  mln EUR lub 7% światowego obrotu
                </p>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between text-[#4B525C]">
                  <span>Wartość produktów</span>
                  <span className="font-mono tabular-nums">{formatPln(subtotalPln)}</span>
                </div>
                <div className="flex items-center justify-between text-[#4B525C]">
                  <span>Przekazanie do nadzoru</span>
                  <span className="font-mono tabular-nums">{formatPln(0)}</span>
                </div>
                <div className="pt-2.5 border-t border-[#DCE1E8] flex items-baseline justify-between">
                  <span className="font-display font-semibold text-[#111315]">Suma</span>
                  <span className="font-mono text-lg font-bold text-[#111315] tabular-nums">
                    {formatPln(subtotalPln)}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={onProceedToCheckout}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg bg-[#003399] text-white text-sm font-semibold hover:bg-[#002673] active:scale-[0.99] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003399]"
                >
                  <span>Przejdź do podsumowania</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onClearCart}
                  className="w-full py-2 min-h-[38px] text-xs font-medium text-[#525B68] hover:text-[#B91C1C] transition-colors cursor-pointer"
                >
                  Wyczyść koszyk
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

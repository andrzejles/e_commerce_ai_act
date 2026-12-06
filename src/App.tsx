import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { OrderHistoryView } from './components/OrderHistoryView';
import { ProductDetailView } from './components/ProductDetailView';
import { SimulationCheckoutView } from './components/SimulationCheckoutView';
import { SimulationConfirmationView } from './components/SimulationConfirmationView';
import {
  clearOrderHistory,
  fetchCatalog,
  loadOrderHistory,
  submitSimulatedOrder,
} from './services/catalogService';
import type {
  CartItem,
  DeliveryOption,
  Product,
  ProductCategory,
  SimulationOrder,
} from './types/store';
import { formatPln } from './utils/formatters';

type ActiveView = 'catalog' | 'detail' | 'checkout' | 'confirmation' | 'history';
type CategoryFilter = 'Wszystkie' | ProductCategory;

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingCatalog, setIsLoadingCatalog] = useState(true);
  const [catalogError, setCatalogError] = useState<string | null>(null);

  const [activeView, setActiveView] = useState<ActiveView>('catalog');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('Wszystkie');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [orderHistory, setOrderHistory] = useState<SimulationOrder[]>(() =>
    loadOrderHistory()
  );
  const [confirmedOrder, setConfirmedOrder] = useState<SimulationOrder | null>(null);
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);
  const [submitOrderError, setSubmitOrderError] = useState<string | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const loadCatalog = useCallback(async () => {
    setIsLoadingCatalog(true);
    setCatalogError(null);
    try {
      const data = await fetchCatalog();
      setProducts(data);
    } catch (err) {
      setCatalogError(
        err instanceof Error
          ? err.message
          : 'Wystąpił nieoczekiwany błąd podczas pobierania katalogu.'
      );
    } finally {
      setIsLoadingCatalog(false);
    }
  }, []);

  useEffect(() => {
    void loadCatalog();
  }, [loadCatalog]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showAddedToast = useCallback((productName: string, quantity: number) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastMessage(`Dodano do koszyka: ${productName} (${quantity} szt.)`);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  }, []);

  const selectedProduct = useMemo(
    () => products.find((p) => p.id === selectedProductId) ?? null,
    [products, selectedProductId]
  );

  const relatedProducts = useMemo(() => {
    if (!selectedProduct) return [];
    return products.filter((p) => p.id !== selectedProduct.id).slice(0, 3);
  }, [products, selectedProduct]);

  const totalPieces = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.quantity, 0),
    [cartItems]
  );

  const subtotalPln = useMemo(
    () =>
      cartItems.reduce(
        (acc, item) => acc + item.product.pricePln * item.quantity,
        0
      ),
    [cartItems]
  );

  const cartQuantities = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of cartItems) {
      map[item.product.id] = item.quantity;
    }
    return map;
  }, [cartItems]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = useCallback(
    (product: Product, quantity = 1) => {
      setCartItems((prev) => {
        const existing = prev.find((item) => item.product.id === product.id);
        if (existing) {
          const nextQty = Math.min(product.stock, existing.quantity + quantity);
          return prev.map((item) =>
            item.product.id === product.id ? { ...item, quantity: nextQty } : item
          );
        }
        return [
          ...prev,
          { product, quantity: Math.min(product.stock, Math.max(1, quantity)) },
        ];
      });
      showAddedToast(product.name, quantity);
    },
    [showAddedToast]
  );

  const handleUpdateQuantity = useCallback((productId: string, nextQuantity: number) => {
    if (nextQuantity <= 0) {
      setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: Math.min(item.product.stock, nextQuantity) }
          : item
      )
    );
  }, []);

  const handleRemoveItem = useCallback((productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const handleSelectProduct = useCallback((product: Product) => {
    setSelectedProductId(product.id);
    setActiveView('detail');
    scrollToTop();
  }, []);

  const handleNavigateHome = useCallback(() => {
    setActiveCategory('Wszystkie');
    setActiveView('catalog');
    scrollToTop();
  }, []);

  const handleNavigateCatalog = useCallback(() => {
    setActiveCategory('Wszystkie');
    setActiveView('catalog');
    window.setTimeout(() => {
      const el = document.getElementById('katalog');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 40);
  }, []);

  const handleNavigateLegal = useCallback(() => {
    setActiveView('catalog');
    window.setTimeout(() => {
      const el = document.getElementById('podstawa-prawna');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 40);
  }, []);

  const handleNavigateHistory = useCallback(() => {
    setActiveView('history');
    scrollToTop();
  }, []);

  const handleProceedToCheckout = useCallback(() => {
    setIsCartOpen(false);
    setSubmitOrderError(null);
    setActiveView('checkout');
    scrollToTop();
  }, []);

  const handleConfirmSimulation = useCallback(
    async ({
      customerName,
      customerEmail,
      deliveryMethod,
      simulateFail,
    }: {
      customerName: string;
      customerEmail: string;
      deliveryMethod: DeliveryOption;
      simulateFail: boolean;
    }) => {
      setIsSubmittingOrder(true);
      setSubmitOrderError(null);
      try {
        const order = await submitSimulatedOrder(
          {
            customerName,
            customerEmail,
            deliveryMethod,
            items: cartItems,
            subtotalPln,
          },
          { forceFail: simulateFail }
        );
        setConfirmedOrder(order);
        setOrderHistory((prev) => [order, ...prev]);
        setCartItems([]);
        setActiveView('confirmation');
        scrollToTop();
      } catch (err) {
        setSubmitOrderError(
          err instanceof Error
            ? err.message
            : 'Transakcja wycofana. Przynajmniej baza danych przestrzega zasad'
        );
      } finally {
        setIsSubmittingOrder(false);
      }
    },
    [cartItems, subtotalPln]
  );

  const handleStartNewSimulation = useCallback(() => {
    setConfirmedOrder(null);
    setActiveCategory('Wszystkie');
    setActiveView('catalog');
    scrollToTop();
  }, []);

  const handleClearHistory = useCallback(() => {
    clearOrderHistory();
    setOrderHistory([]);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#111315]">
      <Header
        cartCount={totalPieces}
        historyCount={orderHistory.length}
        activeView={activeView}
        onNavigateHome={handleNavigateHome}
        onNavigateCatalog={handleNavigateCatalog}
        onNavigateHistory={handleNavigateHistory}
        onNavigateLegal={handleNavigateLegal}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        {activeView === 'catalog' && (
          <CatalogSection
            products={products}
            isLoading={isLoadingCatalog}
            error={catalogError}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            onRetryLoad={() => void loadCatalog()}
            cartQuantities={cartQuantities}
          />
        )}

        {activeView === 'detail' && selectedProduct && (
          <ProductDetailView
            product={selectedProduct}
            relatedProducts={relatedProducts}
            quantityInCart={cartQuantities[selectedProduct.id] ?? 0}
            onBack={() => {
              setActiveView('catalog');
              scrollToTop();
            }}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            onAddAndOpenCart={(product, qty) => {
              handleAddToCart(product, qty);
              setIsCartOpen(true);
            }}
          />
        )}

        {activeView === 'checkout' && (
          <SimulationCheckoutView
            items={cartItems}
            subtotalPln={subtotalPln}
            isSubmitting={isSubmittingOrder}
            submitError={submitOrderError}
            onClearSubmitError={() => setSubmitOrderError(null)}
            onBackToCatalog={() => {
              setActiveView('catalog');
              scrollToTop();
            }}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onConfirmSimulation={(payload) => void handleConfirmSimulation(payload)}
          />
        )}

        {activeView === 'confirmation' && confirmedOrder && (
          <SimulationConfirmationView
            order={confirmedOrder}
            onStartNewSimulation={handleStartNewSimulation}
            onOpenHistory={handleNavigateHistory}
          />
        )}

        {activeView === 'history' && (
          <OrderHistoryView
            orders={orderHistory}
            onBackToCatalog={handleNavigateHome}
            onClearHistory={handleClearHistory}
          />
        )}
      </main>

      <Footer
        onNavigateCatalog={handleNavigateCatalog}
        onNavigateHistory={handleNavigateHistory}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        subtotalPln={subtotalPln}
        totalPieces={totalPieces}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onSelectProduct={handleSelectProduct}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {/* Non-intrusive Cart Feedback Toast */}
      {toastMessage && !isCartOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 max-w-sm rounded-xl bg-[#111315] text-white px-4 py-3 shadow-lg flex items-center gap-3 text-sm"
        >
          <Check className="w-4 h-4 text-[#4ADE80] shrink-0" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{toastMessage}</p>
            <p className="font-mono text-xs text-[#C4CCD6] tabular-nums">
              Razem w koszyku: {formatPln(subtotalPln)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/15 hover:bg-white/25 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Koszyk</span>
          </button>
        </div>
      )}
    </div>
  );
}

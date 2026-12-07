import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { Check, ShoppingBag } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LoginView } from './components/LoginView';
import { OrderHistoryView } from './components/OrderHistoryView';
import { ProductDetailView } from './components/ProductDetailView';
import { SimulationCheckoutView } from './components/SimulationCheckoutView';
import { SimulationConfirmationView } from './components/SimulationConfirmationView';
import { supabase } from './lib/supabaseClient';
import {
  clearStoredCartEntries,
  fetchCatalog,
  fetchOrderHistory,
  loadStoredCartEntries,
  placeOrder,
  reconcileCartWithCatalog,
  saveStoredCartEntries,
} from './services/catalogService';
import type {
  CartItem,
  DeliveryMethodId,
  Product,
  ProductCategory,
  SimulationOrder,
} from './types/store';
import { formatPlnFromGrosze } from './utils/formatters';

type ActiveView =
  | 'catalog'
  | 'detail'
  | 'checkout'
  | 'confirmation'
  | 'history'
  | 'login';
type CategoryFilter = 'Wszystkie' | ProductCategory;
type LoginReason = 'checkout' | 'history' | 'manual';

export default function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingCatalog, setIsLoadingCatalog] = useState(true);
  const [catalogError, setCatalogError] = useState<string | null>(null);

  const [activeView, setActiveView] = useState<ActiveView>('catalog');
  const [loginReason, setLoginReason] = useState<LoginReason>('manual');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('Wszystkie');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [hasReconciledCart, setHasReconciledCart] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [orderHistory, setOrderHistory] = useState<SimulationOrder[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [historyError, setHistoryError] = useState<string | null>(null);

  const [confirmedOrder, setConfirmedOrder] = useState<SimulationOrder | null>(null);
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);
  const [submitOrderError, setSubmitOrderError] = useState<string | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const userEmail = session?.user?.email ?? null;

  const loadHistory = useCallback(async () => {
    setIsLoadingHistory(true);
    setHistoryError(null);
    try {
      const orders = await fetchOrderHistory();
      setOrderHistory(orders);
    } catch (err) {
      setHistoryError(
        err instanceof Error
          ? err.message
          : 'Wystąpił błąd podczas pobierania historii zamówień.'
      );
    } finally {
      setIsLoadingHistory(false);
    }
  }, []);

  // Restore Supabase Auth session and listen for sign-in / sign-out changes
  useEffect(() => {
    if (!supabase) {
      setIsAuthReady(true);
      return;
    }

    let isMounted = true;

    void supabase.auth.getSession().then(({ data }) => {
      if (!isMounted) return;
      setSession(data.session ?? null);
      setIsAuthReady(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!isMounted) return;
      setSession(nextSession ?? null);
      if (!nextSession) {
        setOrderHistory([]);
        setConfirmedOrder(null);
        setHistoryError(null);
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // Load order history automatically once user session is present
  useEffect(() => {
    if (!isAuthReady) return;
    if (session) {
      void loadHistory();
    } else {
      setOrderHistory([]);
      setHistoryError(null);
    }
  }, [isAuthReady, session, loadHistory]);

  const loadCatalog = useCallback(async () => {
    setIsLoadingCatalog(true);
    setCatalogError(null);
    try {
      const data = await fetchCatalog();
      setProducts(data);

      // Reconcile stored cart entries against fresh DB catalog (prunes legacy IDs like art5-a)
      setCartItems((prev) => {
        const sourceEntries =
          prev.length > 0
            ? prev.map((item) => ({
                productId: item.product.id,
                quantity: item.quantity,
              }))
            : loadStoredCartEntries();

        const reconciled = reconcileCartWithCatalog(sourceEntries, data);
        saveStoredCartEntries(reconciled);
        return reconciled;
      });
      setHasReconciledCart(true);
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

  // Persist cart changes to localStorage after initial reconciliation
  useEffect(() => {
    if (!hasReconciledCart) return;
    saveStoredCartEntries(cartItems);
  }, [cartItems, hasReconciledCart]);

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

  const subtotalGrosze = useMemo(
    () =>
      cartItems.reduce(
        (acc, item) => acc + item.product.priceGrosze * item.quantity,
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
      if (product.stock <= 0) return;
      setCartItems((prev) => {
        const existing = prev.find((item) => item.product.id === product.id);
        if (existing) {
          const nextQty = Math.min(product.stock, existing.quantity + quantity);
          return prev.map((item) =>
            item.product.id === product.id
              ? { product, quantity: nextQty }
              : item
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
    clearStoredCartEntries();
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

  const handleOpenLogin = useCallback((reason: LoginReason = 'manual') => {
    setLoginReason(reason);
    setActiveView('login');
    scrollToTop();
  }, []);

  const handleNavigateHistory = useCallback(() => {
    if (!session) {
      handleOpenLogin('history');
      return;
    }
    setActiveView('history');
    void loadHistory();
    scrollToTop();
  }, [session, handleOpenLogin, loadHistory]);

  const handleProceedToCheckout = useCallback(() => {
    if (cartItems.length === 0) return;
    setIsCartOpen(false);
    setSubmitOrderError(null);

    if (!session) {
      handleOpenLogin('checkout');
      return;
    }

    setActiveView('checkout');
    scrollToTop();
  }, [cartItems.length, session, handleOpenLogin]);

  const handleLoginSuccess = useCallback(
    (nextSession: Session | null) => {
      if (nextSession) {
        setSession(nextSession);
      }
      if (loginReason === 'checkout') {
        setSubmitOrderError(null);
        setActiveView('checkout');
      } else if (loginReason === 'history') {
        setActiveView('history');
        void loadHistory();
      } else {
        setActiveView('catalog');
      }
      setLoginReason('manual');
      scrollToTop();
    },
    [loginReason, loadHistory]
  );

  const handleLogout = useCallback(async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setSession(null);
    setOrderHistory([]);
    setConfirmedOrder(null);
    setHistoryError(null);
    setSubmitOrderError(null);
    setActiveView((current) =>
      current === 'checkout' || current === 'history' || current === 'confirmation'
        ? 'catalog'
        : current
    );
    scrollToTop();
  }, []);

  const handleConfirmSimulation = useCallback(
    async (deliveryMethodId: DeliveryMethodId) => {
      if (!session) {
        handleOpenLogin('checkout');
        return;
      }

      setIsSubmittingOrder(true);
      setSubmitOrderError(null);

      try {
        const order = await placeOrder(cartItems, deliveryMethodId);
        setConfirmedOrder(order);
        setCartItems([]);
        clearStoredCartEntries();
        setActiveView('confirmation');
        scrollToTop();

        // Odśwież katalog (zmienił się stan magazynowy) oraz historię zamówień
        void loadCatalog();
        void loadHistory();
      } catch (err) {
        setSubmitOrderError(
          err instanceof Error
            ? err.message
            : 'Nie udało się zapisać zamówienia w bazie danych.'
        );
      } finally {
        setIsSubmittingOrder(false);
      }
    },
    [session, cartItems, handleOpenLogin, loadCatalog, loadHistory]
  );

  const handleStartNewSimulation = useCallback(() => {
    setConfirmedOrder(null);
    setActiveCategory('Wszystkie');
    setActiveView('catalog');
    scrollToTop();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#111315]">
      <Header
        cartCount={totalPieces}
        historyCount={orderHistory.length}
        activeView={activeView}
        userEmail={userEmail}
        onNavigateHome={handleNavigateHome}
        onNavigateCatalog={handleNavigateCatalog}
        onNavigateHistory={handleNavigateHistory}
        onNavigateLegal={handleNavigateLegal}
        onOpenLogin={() => handleOpenLogin('manual')}
        onLogout={() => void handleLogout()}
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

        {activeView === 'login' && (
          <LoginView
            reason={loginReason}
            onBackToCatalog={handleNavigateHome}
            onLoginSuccess={handleLoginSuccess}
          />
        )}

        {activeView === 'checkout' && userEmail && (
          <SimulationCheckoutView
            userEmail={userEmail}
            items={cartItems}
            subtotalGrosze={subtotalGrosze}
            isSubmitting={isSubmittingOrder}
            submitError={submitOrderError}
            onBackToCatalog={() => {
              setActiveView('catalog');
              scrollToTop();
            }}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onConfirmSimulation={(deliveryId) =>
              void handleConfirmSimulation(deliveryId)
            }
          />
        )}

        {activeView === 'confirmation' && confirmedOrder && (
          <SimulationConfirmationView
            order={confirmedOrder}
            userEmail={userEmail}
            onStartNewSimulation={handleStartNewSimulation}
            onOpenHistory={handleNavigateHistory}
          />
        )}

        {activeView === 'history' && userEmail && (
          <OrderHistoryView
            orders={orderHistory}
            isLoading={isLoadingHistory}
            error={historyError}
            userEmail={userEmail}
            onRetry={() => void loadHistory()}
            onBackToCatalog={handleNavigateHome}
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
        subtotalGrosze={subtotalGrosze}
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
              Razem w koszyku: {formatPlnFromGrosze(subtotalGrosze)}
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

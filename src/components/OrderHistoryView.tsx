import { ArrowLeft, RefreshCw, ShieldAlert } from 'lucide-react';
import type { SimulationOrder } from '../types/store';
import { formatPlnFromGrosze } from '../utils/formatters';

interface OrderHistoryViewProps {
  orders: SimulationOrder[];
  isLoading: boolean;
  error: string | null;
  userEmail: string | null;
  onRetry: () => void;
  onBackToCatalog: () => void;
}

export function OrderHistoryView({
  orders,
  isLoading,
  error,
  userEmail,
  onRetry,
  onBackToCatalog,
}: OrderHistoryViewProps) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DCE1E8] pb-6">
        <div className="space-y-3">
          <button
            type="button"
            onClick={onBackToCatalog}
            className="inline-flex items-center gap-2 py-1 pr-3 text-sm font-medium text-[#4B525C] hover:text-[#111315] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Wróć do katalogu</span>
          </button>

          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-[#111315]">
              Historia zamówień symulowanych
            </h1>
            <p className="text-sm text-[#525B68] mt-1">
              Rejestr zamówień zapisanych w bazie dla konta{' '}
              <span className="font-mono text-[#111315]">{userEmail}</span>. Zamówień nie
              można usuwać.
            </p>
          </div>
        </div>
      </div>

      {/* State 1: Loading */}
      {isLoading && (
        <div className="space-y-4">
          {Array.from({ length: 2 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-white border border-[#DCE1E8] p-6 space-y-4 animate-pulse"
            >
              <div className="flex justify-between gap-4">
                <div className="h-5 w-44 bg-[#ECEFF3] rounded" />
                <div className="h-5 w-36 bg-[#ECEFF3] rounded" />
              </div>
              <div className="h-4 w-full bg-[#ECEFF3] rounded" />
              <div className="h-4 w-2/3 bg-[#ECEFF3] rounded" />
            </div>
          ))}
        </div>
      )}

      {/* State 2: Error */}
      {!isLoading && error && (
        <div
          role="alert"
          className="rounded-xl bg-white border border-[#FECACA] p-8 text-center space-y-4"
        >
          <p className="font-display text-base font-semibold text-[#991B1B]">
            Nie udało się pobrać historii zamówień
          </p>
          <p className="text-sm text-[#525B68] max-w-md mx-auto">{error}</p>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-lg bg-[#111315] text-white text-sm font-medium hover:bg-[#23272D] transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>Spróbuj ponownie</span>
          </button>
        </div>
      )}

      {/* State 3: Empty */}
      {!isLoading && !error && orders.length === 0 && (
        <div className="rounded-xl bg-white border border-[#DCE1E8] p-12 text-center space-y-4">
          <p className="font-display text-lg font-semibold text-[#111315]">
            Brak zarejestrowanych zamówień
          </p>
          <p className="text-sm text-[#525B68] max-w-md mx-auto">
            Złóż pierwsze zamówienie testowe w katalogu, aby zobaczyć je w rejestrze ze
            statusem „Zablokowane — art. 5”.
          </p>
          <button
            type="button"
            onClick={onBackToCatalog}
            className="inline-flex items-center px-5 py-2.5 min-h-[42px] rounded-lg bg-[#003399] text-white text-sm font-semibold hover:bg-[#002673] transition-colors cursor-pointer"
          >
            Przejdź do katalogu
          </button>
        </div>
      )}

      {/* Order List */}
      {!isLoading && !error && orders.length > 0 && (
        <div className="space-y-6">
          {orders.map((order) => (
            <article
              key={order.id}
              className="rounded-xl bg-white border border-[#DCE1E8] p-6 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#EDF0F4]">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5 text-sm">
                    <span className="font-mono font-semibold text-[#111315] tabular-nums">
                      {order.orderNumber}
                    </span>
                    <span aria-hidden="true" className="text-[#9CA3AF]">
                      ·
                    </span>
                    <span className="text-xs text-[#525B68] tabular-nums">
                      {order.createdAtFormatted}
                    </span>
                  </div>
                  <p className="text-xs text-[#525B68]">{order.deliveryMethodLabel}</p>
                </div>

                {/* Status: Zablokowane — art. 5 (Icon + explicit text label) */}
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B91C1C] shrink-0">
                  <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{order.status}</span>
                </div>
              </div>

              <div className="divide-y divide-[#EDF0F4]">
                {order.items.map((item) => (
                  <div
                    key={`${order.id}-${item.productId}-${item.productName}`}
                    className="py-2.5 flex items-baseline justify-between gap-4 text-sm"
                  >
                    <div className="min-w-0">
                      <span className="font-medium text-[#111315]">
                        {item.productName}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-4 shrink-0 font-mono text-xs sm:text-sm tabular-nums">
                      <span className="text-[#525B68]">
                        {item.quantity} × {formatPlnFromGrosze(item.unitPriceGrosze)}
                      </span>
                      <span className="font-semibold text-[#111315]">
                        {formatPlnFromGrosze(item.lineTotalGrosze)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#DCE1E8] flex items-baseline justify-between gap-4 text-sm">
                <span className="text-xs text-[#525B68]">
                  Przekazano do krajowego organu nadzoru rynku
                </span>
                <span className="font-mono text-base font-bold text-[#111315] tabular-nums">
                  Suma: {formatPlnFromGrosze(order.totalGrosze)}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

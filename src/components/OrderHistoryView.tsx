import { ArrowLeft, ShieldAlert, Trash2 } from 'lucide-react';
import type { SimulationOrder } from '../types/store';
import { formatPln } from '../utils/formatters';

interface OrderHistoryViewProps {
  orders: SimulationOrder[];
  onBackToCatalog: () => void;
  onClearHistory: () => void;
}

export function OrderHistoryView({
  orders,
  onBackToCatalog,
  onClearHistory,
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
              Rejestr lokalnych zamówień testowych przekazanych do krajowego organu
              nadzoru rynku.
            </p>
          </div>
        </div>

        {orders.length > 0 && (
          <button
            type="button"
            onClick={onClearHistory}
            className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg border border-[#CFD6E0] bg-white text-xs font-medium text-[#4B525C] hover:text-[#B91C1C] hover:border-[#FCA5A5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Wyczyść historię</span>
          </button>
        )}
      </div>

      {orders.length === 0 ? (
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
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <article
              key={order.orderNumber}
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
                      {order.createdAt}
                    </span>
                  </div>
                  <p className="text-xs text-[#525B68]">
                    Zamawiający: {order.customerName} ({order.customerEmail})
                  </p>
                </div>

                {/* Required Status: Zablokowane — art. 5 (Icon + explicit text label) */}
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B91C1C] shrink-0">
                  <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{order.status}</span>
                </div>
              </div>

              <div className="divide-y divide-[#EDF0F4]">
                {order.items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="py-2.5 flex items-baseline justify-between gap-4 text-sm"
                  >
                    <div className="min-w-0">
                      <span className="font-medium text-[#111315]">{product.name}</span>
                      <span className="ml-2 font-mono text-xs text-[#003399]">
                        {product.legalArticleShort}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-4 shrink-0 font-mono text-xs sm:text-sm tabular-nums">
                      <span className="text-[#525B68]">
                        {quantity} × {formatPln(product.pricePln)}
                      </span>
                      <span className="font-semibold text-[#111315]">
                        {formatPln(product.pricePln * quantity)}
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
                  Suma: {formatPln(order.totalPln)}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

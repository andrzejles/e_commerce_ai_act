import { ArrowLeft, ClipboardList, ShieldAlert } from 'lucide-react';
import type { SimulationOrder } from '../types/store';
import { formatPlnFromGrosze } from '../utils/formatters';

interface SimulationConfirmationViewProps {
  order: SimulationOrder;
  userEmail: string | null;
  onStartNewSimulation: () => void;
  onOpenHistory: () => void;
}

export function SimulationConfirmationView({
  order,
  userEmail,
  onStartNewSimulation,
  onOpenHistory,
}: SimulationConfirmationViewProps) {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-20">
      <section className="rounded-xl bg-white border border-[#DCE1E8] p-6 sm:p-10 space-y-8">
        {/* Confirmation Header */}
        <div className="space-y-4 border-b border-[#DCE1E8] pb-8">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#B91C1C]">
            <ShieldAlert className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Status: {order.status}</span>
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315] text-balance leading-snug">
            Zamówienie nr{' '}
            <span className="font-mono text-[#003399]">{order.orderNumber}</span> zostało
            przekazane do krajowego organu nadzoru rynku
          </h1>

          <p className="text-sm text-[#4B525C] leading-relaxed max-w-2xl">
            Żaden produkt z katalogu nie istnieje i nie może zostać legalnie wprowadzony
            do obrotu w UE — nie pobrano żadnych środków finansowych.
            {userEmail ? (
              <>
                {' '}
                Zapisano na koncie{' '}
                <span className="font-mono font-medium text-[#111315]">{userEmail}</span>.
              </>
            ) : null}
          </p>

          {/* Clean unboxed order metadata */}
          <dl className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div>
              <dt className="text-xs text-[#525B68]">Numer zamówienia</dt>
              <dd className="font-mono font-semibold text-[#111315] tabular-nums mt-0.5">
                {order.orderNumber}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#525B68]">Data rejestracji</dt>
              <dd className="font-medium text-[#111315] tabular-nums mt-0.5">
                {order.createdAtFormatted}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#525B68]">Status regulacyjny</dt>
              <dd className="font-semibold text-[#B91C1C] mt-0.5">{order.status}</dd>
            </div>
          </dl>
        </div>

        {/* Itemized Receipt Table from DB order_items */}
        <div className="space-y-4">
          <h2 className="font-display text-base font-semibold text-[#111315]">
            Wykaz zablokowanych pozycji
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#DCE1E8] text-xs text-[#525B68]">
                  <th className="py-2.5 pr-4 font-medium">System AI</th>
                  <th className="py-2.5 px-3 font-medium text-right">Ilość</th>
                  <th className="py-2.5 px-3 font-medium text-right">Cena jedn.</th>
                  <th className="py-2.5 pl-3 font-medium text-right">Wartość</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF0F4] text-sm">
                {order.items.map((item) => (
                  <tr key={`${item.productId}-${item.productName}`}>
                    <td className="py-3.5 pr-4">
                      <p className="font-medium text-[#111315]">{item.productName}</p>
                    </td>
                    <td className="py-3.5 px-3 text-right font-mono text-[#111315] tabular-nums whitespace-nowrap">
                      {item.quantity} szt.
                    </td>
                    <td className="py-3.5 px-3 text-right font-mono text-[#4B525C] tabular-nums whitespace-nowrap">
                      {formatPlnFromGrosze(item.unitPriceGrosze)}
                    </td>
                    <td className="py-3.5 pl-3 text-right font-mono font-semibold text-[#111315] tabular-nums whitespace-nowrap">
                      {formatPlnFromGrosze(item.lineTotalGrosze)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pt-4 border-t border-[#DCE1E8] space-y-2 text-sm">
            <div className="flex items-center justify-between text-[#4B525C]">
              <span>Sposób realizacji</span>
              <span className="text-right font-medium text-[#111315]">
                {order.deliveryMethodLabel}
              </span>
            </div>
            <div className="flex items-center justify-between text-[#4B525C]">
              <span>Gratis do zamówienia</span>
              <span className="text-xs font-medium text-[#1E3A8A] text-right">
                kara do 35 mln EUR lub 7% światowego obrotu
              </span>
            </div>
            <div className="pt-3 border-t border-[#DCE1E8] flex items-baseline justify-between">
              <span className="font-display text-base font-semibold text-[#111315]">
                Łączna kwota symulacji
              </span>
              <span className="font-mono text-xl font-bold text-[#111315] tabular-nums">
                {formatPlnFromGrosze(order.totalGrosze)}
              </span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-[#DCE1E8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={onOpenHistory}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg border border-[#CFD6E0] bg-white text-sm font-medium text-[#111315] hover:bg-[#F3F5F8] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003399]"
          >
            <ClipboardList className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Zobacz historię zamówień</span>
          </button>

          <button
            type="button"
            onClick={onStartNewSimulation}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-[#003399] text-white text-sm font-semibold hover:bg-[#002673] active:scale-[0.99] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003399]"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Wróć do katalogu</span>
          </button>
        </div>
      </section>
    </div>
  );
}

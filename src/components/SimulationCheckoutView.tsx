import { useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  Scale,
  Trash2,
} from 'lucide-react';
import { DELIVERY_OPTIONS } from '../data/products';
import { isFailQueryActive } from '../services/catalogService';
import type { CartItem, DeliveryMethodId, DeliveryOption } from '../types/store';
import { formatPln } from '../utils/formatters';
import { ProductImage } from './ProductImage';

interface SimulationCheckoutViewProps {
  items: CartItem[];
  subtotalPln: number;
  isSubmitting: boolean;
  submitError: string | null;
  onClearSubmitError: () => void;
  onBackToCatalog: () => void;
  onUpdateQuantity: (productId: string, nextQuantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onConfirmSimulation: (payload: {
    customerName: string;
    customerEmail: string;
    deliveryMethod: DeliveryOption;
    simulateFail: boolean;
  }) => void;
}

export function SimulationCheckoutView({
  items,
  subtotalPln,
  isSubmitting,
  submitError,
  onClearSubmitError,
  onBackToCatalog,
  onUpdateQuantity,
  onRemoveItem,
  onConfirmSimulation,
}: SimulationCheckoutViewProps) {
  const urlFailActive = isFailQueryActive();
  const [customerName, setCustomerName] = useState('Jan Kowalski');
  const [customerEmail, setCustomerEmail] = useState('jan.kowalski@przyklad.pl');
  const [selectedDeliveryId, setSelectedDeliveryId] =
    useState<DeliveryMethodId>('kurier-nadzor');
  const [simulateFail, setSimulateFail] = useState<boolean>(urlFailActive);
  const [formError, setFormError] = useState<string | null>(null);

  const selectedDelivery =
    DELIVERY_OPTIONS.find((option) => option.id === selectedDeliveryId) ??
    DELIVERY_OPTIONS[0];

  const totalPln = subtotalPln + selectedDelivery.pricePln;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = customerName.trim();
    const trimmedEmail = customerEmail.trim();

    if (!trimmedName) {
      setFormError('Podaj imię i nazwisko do podsumowania symulacji.');
      return;
    }

    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setFormError('Podaj poprawny adres e-mail do symulacji potwierdzenia.');
      return;
    }

    setFormError(null);
    onConfirmSimulation({
      customerName: trimmedName,
      customerEmail: trimmedEmail,
      deliveryMethod: selectedDelivery,
      simulateFail,
    });
  };

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center space-y-5">
        <h1 className="font-display text-2xl font-bold text-[#111315]">
          Koszyk jest pusty
        </h1>
        <p className="text-sm text-[#525B68]">
          Dodaj co najmniej jeden produkt z katalogu artykułu 5, aby przejść do symulacji
          zamówienia.
        </p>
        <button
          type="button"
          onClick={onBackToCatalog}
          className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-lg bg-[#111315] text-white text-sm font-medium hover:bg-[#23272D] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Wróć do katalogu</span>
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
      <div className="mb-8">
        <button
          type="button"
          onClick={onBackToCatalog}
          className="inline-flex items-center gap-2 py-2 pr-3 min-h-[40px] text-sm font-medium text-[#4B525C] hover:text-[#111315] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003399] rounded-sm"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Wróć do katalogu</span>
        </button>

        <div className="mt-4 space-y-1.5">
          <p className="text-xs font-medium text-[#525B68]">
            Symulacja zamówienia · Brak rzeczywistej płatności
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#111315]">
            Podsumowanie zamówienia testowego
          </h1>
        </div>
      </div>

      {/* Rollback / Database Failure Error Banner (?fail=1) */}
      {submitError && (
        <div
          role="alert"
          className="mb-8 rounded-xl bg-[#FEF2F2] border border-[#FECACA] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="font-display text-base font-semibold text-[#991B1B]">
                {submitError}
              </p>
              <p className="text-xs text-[#7F1D1D]">
                Zawartość koszyka została zachowana bez zmian (błąd zapisu w trybie
                testowym <span className="font-mono">?fail=1</span>).
              </p>
            </div>
          </div>

          {!urlFailActive && (
            <button
              type="button"
              onClick={() => {
                setSimulateFail(false);
                onClearSubmitError();
              }}
              className="px-4 py-2 min-h-[38px] rounded-lg bg-white border border-[#FCA5A5] text-xs font-semibold text-[#991B1B] hover:bg-[#FEE2E2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Wyłącz symulację błędu
            </button>
          )}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
      >
        {/* Left: Test Customer Details, Delivery Method & Rollback Toggle */}
        <div className="lg:col-span-7 space-y-8">
          <section className="rounded-xl bg-white border border-[#DCE1E8] p-6 sm:p-8 space-y-5">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#111315]">
                Dane do symulowanego zgłoszenia
              </h2>
              <p className="text-sm text-[#525B68] mt-1">
                Dane służą wyłącznie do wygenerowania lokalnego potwierdzenia symulacji.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#374151]">
                  Imię i nazwisko
                </span>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#CFD6E0] bg-white text-sm text-[#111315] focus:outline-none focus:border-[#003399] focus:ring-2 focus:ring-[#003399]/15"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#374151]">
                  Adres e-mail
                </span>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  required
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#CFD6E0] bg-white text-sm text-[#111315] focus:outline-none focus:border-[#003399] focus:ring-2 focus:ring-[#003399]/15"
                />
              </label>
            </div>

            {formError && (
              <p role="alert" className="text-sm font-medium text-[#B91C1C]">
                {formError}
              </p>
            )}
          </section>

          <section className="rounded-xl bg-white border border-[#DCE1E8] p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-lg font-semibold text-[#111315]">
              Sposób realizacji symulacji
            </h2>

            <div className="divide-y divide-[#EDF0F4] border-t border-b border-[#EDF0F4]">
              {DELIVERY_OPTIONS.map((option) => {
                const isSelected = option.id === selectedDeliveryId;
                return (
                  <label
                    key={option.id}
                    className="py-4 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value={option.id}
                        checked={isSelected}
                        onChange={() => setSelectedDeliveryId(option.id)}
                        className="mt-1 h-4 w-4 accent-[#003399] cursor-pointer"
                      />
                      <div>
                        <p className="text-sm font-medium text-[#111315]">
                          {option.label}
                        </p>
                        <p className="text-xs text-[#525B68] mt-0.5">{option.eta}</p>
                      </div>
                    </div>
                    <span className="font-mono text-sm font-medium text-[#111315] tabular-nums shrink-0">
                      {formatPln(option.pricePln)}
                    </span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Test Rollback Option (?fail=1) */}
          <section className="rounded-xl bg-white border border-[#DCE1E8] p-6 sm:p-8">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={simulateFail}
                disabled={urlFailActive}
                onChange={(e) => {
                  setSimulateFail(e.target.checked);
                  onClearSubmitError();
                }}
                className="mt-1 h-4 w-4 accent-[#B91C1C] cursor-pointer disabled:cursor-not-allowed"
              />
              <div className="space-y-1">
                <p className="text-sm font-medium text-[#111315]">
                  Symuluj błąd zapisu do bazy (<span className="font-mono text-xs">?fail=1</span>)
                </p>
                <p className="text-xs text-[#525B68]">
                  {urlFailActive
                    ? 'Aktywowano automatycznie przez parametr ?fail=1 w adresie URL.'
                    : 'Zaznacz, aby przetestować wycofanie transakcji i zachowanie koszyka bez zmiany adresu URL.'}
                </p>
              </div>
            </label>
          </section>
        </div>

        {/* Right: Editable Order Summary */}
        <aside className="lg:col-span-5 lg:sticky lg:top-20 rounded-xl bg-white border border-[#DCE1E8] p-6 sm:p-8 space-y-6">
          <h2 className="font-display text-lg font-semibold text-[#111315]">
            Zawartość koszyka
          </h2>

          <div className="divide-y divide-[#EDF0F4]">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="py-4 first:pt-0 flex gap-3.5">
                <div className="w-16 h-12 rounded-md overflow-hidden bg-[#ECEFF3] border border-[#DCE1E8] shrink-0">
                  <ProductImage
                    src={product.imageUrl}
                    visualVariant={product.visualVariant}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] font-semibold text-[#003399]">
                        {product.legalArticleShort}
                      </p>
                      <p className="text-sm font-medium text-[#111315] leading-snug line-clamp-2">
                        {product.name}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(product.id)}
                      aria-label={`Usuń ${product.name}`}
                      className="p-1 text-[#525B68] hover:text-[#B91C1C] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center rounded border border-[#CFD6E0]">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                        aria-label={`Zmniejsz ilość ${product.name}`}
                        className="w-7 h-7 inline-flex items-center justify-center hover:bg-[#F3F5F8] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" aria-hidden="true" />
                      </button>
                      <span className="w-7 text-center font-mono text-xs font-semibold tabular-nums">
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
                        aria-label={`Zwiększ ilość ${product.name}`}
                        className="w-7 h-7 inline-flex items-center justify-center hover:bg-[#F3F5F8] disabled:opacity-40 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </div>

                    <span className="font-mono text-sm font-semibold text-[#111315] tabular-nums">
                      {formatPln(product.pricePln * quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-lg bg-[#EEF2FA] border border-[#C9D6F0] px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-[#1E3A8A]">
            <Scale className="w-4 h-4 shrink-0 mt-0.5 text-[#003399]" aria-hidden="true" />
            <p className="leading-snug">
              <span className="font-semibold">Gratis do zamówienia:</span> kara do 35 mln
              EUR lub 7% światowego obrotu
            </p>
          </div>

          <div className="pt-4 border-t border-[#DCE1E8] space-y-2.5 text-sm">
            <div className="flex items-center justify-between text-[#4B525C]">
              <span>Wartość produktów</span>
              <span className="font-mono tabular-nums">{formatPln(subtotalPln)}</span>
            </div>
            <div className="flex items-center justify-between text-[#4B525C]">
              <span>Przekazanie do nadzoru</span>
              <span className="font-mono tabular-nums">
                {formatPln(selectedDelivery.pricePln)}
              </span>
            </div>
            <div className="pt-3 border-t border-[#DCE1E8] flex items-baseline justify-between">
              <span className="font-display text-base font-semibold text-[#111315]">
                Suma (symulacja)
              </span>
              <span className="font-mono text-xl font-bold text-[#111315] tabular-nums">
                {formatPln(totalPln)}
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-lg bg-[#003399] text-white text-sm font-semibold hover:bg-[#002673] active:scale-[0.99] disabled:opacity-60 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003399]"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {isSubmitting
                ? 'Przetwarzanie symulacji…'
                : 'Potwierdź symulację zamówienia'}
            </span>
          </button>
        </aside>
      </form>
    </div>
  );
}

import type { DeliveryOption } from '../types/store';

export const DELIVERY_OPTIONS: DeliveryOption[] = [
  {
    id: 'kurier-nadzor',
    label: 'Konwój do krajowego organu nadzoru rynku (symulacja)',
    eta: 'Natychmiastowe zatrzymanie na granicy koszyka',
    pricePln: 0,
    priceGrosze: 0,
  },
  {
    id: 'paczkomat-urzedowy',
    label: 'Skrytka dowodów rzeczowych (symulacja)',
    eta: 'Zablokowane przed nadaniem',
    pricePln: 0,
    priceGrosze: 0,
  },
  {
    id: 'odbior-uodo',
    label: 'Odbiór osobisty z pouczeniem prawnym (symulacja)',
    eta: 'Tylko w trybie symulacji',
    pricePln: 0,
    priceGrosze: 0,
  },
];

export function getDeliveryOptionLabel(deliveryMethodId: string): string {
  const match = DELIVERY_OPTIONS.find((option) => option.id === deliveryMethodId);
  return match ? match.label : deliveryMethodId;
}

const plnFormatter = new Intl.NumberFormat('pl-PL', {
  style: 'currency',
  currency: 'PLN',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatPln(amount: number): string {
  return plnFormatter.format(amount);
}

export function formatProductCount(count: number): string {
  if (count === 1) return '1 zakazany system';
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} zakazane systemy`;
  }
  return `${count} zakazanych systemów`;
}

export function formatPiecesCount(count: number): string {
  return `${count} szt.`;
}

export function generateSimulationOrderNumber(): string {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `ART5-2026-${randomPart}`;
}

export function formatOrderTimestamp(date: Date): string {
  return new Intl.DateTimeFormat('pl-PL', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

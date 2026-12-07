const plnFormatter = new Intl.NumberFormat('pl-PL', {
  style: 'currency',
  currency: 'PLN',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function toGrosze(amount: number | string): number {
  if (typeof amount === 'number') {
    if (!Number.isFinite(amount)) return 0;
    return Math.round(amount * 100);
  }
  const normalized = amount.trim().replace(/\s+/g, '').replace(',', '.');
  const parsed = Number(normalized);
  if (!Number.isFinite(parsed)) return 0;
  return Math.round(parsed * 100);
}

export function fromGrosze(grosze: number): number {
  return Math.round(grosze) / 100;
}

export function formatPln(amount: number): string {
  return plnFormatter.format(amount);
}

export function formatPlnFromGrosze(grosze: number): string {
  return plnFormatter.format(fromGrosze(grosze));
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

export function formatOrderNumber(orderNo: string | number): string {
  const raw = String(orderNo).trim();
  if (raw.startsWith('ART5-')) return raw;
  return `ART5-${raw}`;
}

export function formatOrderIsoTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return iso;
  }
  return new Intl.DateTimeFormat('pl-PL', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

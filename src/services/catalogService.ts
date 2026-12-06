import { LOCAL_PRODUCTS } from '../data/products';
import type {
  ArticleLetter,
  CartItem,
  CustomVisualVariant,
  DeliveryOption,
  Product,
  ProductCategory,
  SimulationOrder,
} from '../types/store';
import {
  formatOrderTimestamp,
  generateSimulationOrderNumber,
} from '../utils/formatters';

const ORDER_HISTORY_STORAGE_KEY = 'outlet_art5_order_history_v1';

/**
 * Struktura wiersza odpowiadająca przyszłej tabeli `products` w Supabase.
 * Ułatwia późniejsze przełączenie źródła danych bez zmian w komponentach UI.
 */
export interface CatalogProductRow {
  id: string;
  slug: string;
  sku: string;
  article_letter: ArticleLetter;
  legal_article_short: string;
  legal_basis_full: string;
  name: string;
  category: ProductCategory;
  price_pln: number;
  short_description: string;
  description: string;
  image_url?: string | null;
  visual_variant?: CustomVisualVariant | null;
  stock: number;
  origin: string;
  specs: { label: string; value: string }[];
  note?: string | null;
}

/**
 * Mapuje rekord zwrócony przez Supabase (snake_case) na model aplikacji (camelCase).
 */
export function mapCatalogRowToProduct(row: CatalogProductRow): Product {
  return {
    id: row.id,
    slug: row.slug,
    sku: row.sku,
    articleLetter: row.article_letter,
    legalArticleShort: row.legal_article_short,
    legalBasisFull: row.legal_basis_full,
    name: row.name,
    category: row.category,
    pricePln: Number(row.price_pln),
    shortDescription: row.short_description,
    description: row.description,
    imageUrl: row.image_url ?? undefined,
    visualVariant: row.visual_variant ?? undefined,
    stock: Number(row.stock),
    origin: row.origin,
    specs: Array.isArray(row.specs) ? row.specs : [],
    note: row.note ?? undefined,
  };
}

/**
 * Dedykowana funkcja pobierająca katalog produktów.
 *
 * Obecnie zwraca osiem produktów zapisanych lokalnie w kodzie (`LOCAL_PRODUCTS`).
 * Aby podłączyć Supabase, wystarczy zastąpić ciało funkcji poniższym zapytaniem:
 *
 * ```ts
 * const { data, error } = await supabase
 *   .from('products')
 *   .select('*')
 *   .order('article_letter', { ascending: true });
 *
 * if (error) throw new Error(error.message);
 * return (data as CatalogProductRow[]).map(mapCatalogRowToProduct);
 * ```
 */
export async function fetchCatalog(): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, 120));
  return LOCAL_PRODUCTS.map((product) => ({ ...product }));
}

/**
 * Pobiera pojedynczy produkt po identyfikatorze.
 * Gotowe do zamiany na `.from('products').select('*').eq('id', productId).single()`.
 */
export async function fetchProductById(productId: string): Promise<Product | null> {
  const catalog = await fetchCatalog();
  return catalog.find((item) => item.id === productId) ?? null;
}

export interface SubmitOrderInput {
  customerName: string;
  customerEmail: string;
  deliveryMethod: DeliveryOption;
  items: CartItem[];
  subtotalPln: number;
}

/**
 * Sprawdza, czy adres URL zawiera parametr testowy `?fail=1`.
 */
export function isFailQueryActive(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('fail') === '1';
}

/**
 * Zapisuje symulowane zamówienie (przygotowane pod przyszły zapis w tabeli `orders` w Supabase).
 * Gdy aktywny jest tryb `?fail=1` (lub `forceFail: true`), symuluje wycofanie transakcji w bazie.
 */
export async function submitSimulatedOrder(
  input: SubmitOrderInput,
  options: { forceFail?: boolean } = {}
): Promise<SimulationOrder> {
  await new Promise((resolve) => setTimeout(resolve, 180));

  if (options.forceFail || isFailQueryActive()) {
    throw new Error(
      'Transakcja wycofana. Przynajmniej baza danych przestrzega zasad'
    );
  }

  const order: SimulationOrder = {
    orderNumber: generateSimulationOrderNumber(),
    createdAt: formatOrderTimestamp(new Date()),
    status: 'Zablokowane — art. 5',
    customerName: input.customerName,
    customerEmail: input.customerEmail,
    deliveryMethod: input.deliveryMethod,
    items: input.items.map((item) => ({ ...item })),
    subtotalPln: input.subtotalPln,
    shippingPln: input.deliveryMethod.pricePln,
    totalPln: input.subtotalPln + input.deliveryMethod.pricePln,
  };

  // Przechowywanie historii lokalnie (gotowe do zamiany na `supabase.from('orders').insert(...)`)
  const existing = loadOrderHistory();
  saveOrderHistory([order, ...existing]);

  return order;
}

export function loadOrderHistory(): SimulationOrder[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(ORDER_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SimulationOrder[]) : [];
  } catch {
    return [];
  }
}

function saveOrderHistory(orders: SimulationOrder[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ORDER_HISTORY_STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Pomijamy błędy zapisu w trybie ograniczonym przeglądarki
  }
}

export function clearOrderHistory(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(ORDER_HISTORY_STORAGE_KEY);
  } catch {
    // Pomijamy błędy czyszczenia pamięci lokalnej
  }
}

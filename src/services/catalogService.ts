import { getDeliveryOptionLabel } from '../data/products';
import { requireSupabaseClient } from '../lib/supabaseClient';
import type {
  ArticleLetter,
  CartItem,
  CustomVisualVariant,
  DeliveryMethodId,
  OrderItemRecord,
  Product,
  ProductCategory,
  SimulationOrder,
} from '../types/store';
import {
  formatOrderIsoTimestamp,
  formatOrderNumber,
  fromGrosze,
  toGrosze,
} from '../utils/formatters';

const CART_STORAGE_KEY = 'outlet_art5_cart_v1';

const ORDER_SELECT_COLUMNS =
  'id, order_no, delivery_method, status, total_pln, created_at, order_items(product_id, product_name, quantity, unit_price_pln)';

/**
 * Struktura wiersza odpowiadająca tabeli `products` w Supabase.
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
  price_pln: number | string;
  short_description: string;
  description: string;
  image_url?: string | null;
  visual_variant?: CustomVisualVariant | null;
  stock: number | string;
  origin: string;
  specs: { label: string; value: string }[] | null;
  note?: string | null;
  active?: boolean;
  created_at?: string;
}

interface OrderItemRow {
  product_id: string;
  product_name: string;
  quantity: number | string;
  unit_price_pln: number | string;
}

interface OrderRow {
  id: string;
  order_no: string | number;
  delivery_method: string;
  status: string;
  total_pln: number | string;
  created_at: string;
  order_items?: OrderItemRow[] | null;
}

function resolveProductImageUrl(imageUrl?: string | null): string | undefined {
  if (!imageUrl) return undefined;
  const trimmed = imageUrl.trim();
  if (!trimmed) return undefined;

  try {
    const base =
      typeof document !== 'undefined' && document.baseURI
        ? document.baseURI
        : 'http://localhost/';
    const resolved = new URL(trimmed, base);
    if (resolved.protocol !== 'http:' && resolved.protocol !== 'https:') {
      return undefined;
    }
    return resolved.href;
  } catch {
    return undefined;
  }
}

/**
 * Mapuje rekord zwrócony przez Supabase (snake_case) na model aplikacji (camelCase).
 */
export function mapCatalogRowToProduct(row: CatalogProductRow): Product {
  const priceGrosze = toGrosze(row.price_pln);
  const parsedStock = Number(row.stock);

  return {
    id: String(row.id),
    slug: row.slug,
    sku: row.sku,
    articleLetter: row.article_letter,
    legalArticleShort: row.legal_article_short,
    legalBasisFull: row.legal_basis_full,
    name: row.name,
    category: row.category,
    pricePln: fromGrosze(priceGrosze),
    priceGrosze,
    shortDescription: row.short_description,
    description: row.description,
    imageUrl: resolveProductImageUrl(row.image_url),
    visualVariant: row.visual_variant ?? undefined,
    stock: Number.isFinite(parsedStock) ? Math.max(0, Math.floor(parsedStock)) : 0,
    origin: row.origin,
    specs: Array.isArray(row.specs) ? row.specs : [],
    note: row.note ?? undefined,
    active: row.active,
    createdAt: row.created_at,
  };
}

function mapOrderRowToSimulationOrder(row: OrderRow): SimulationOrder {
  const rawItems = Array.isArray(row.order_items) ? row.order_items : [];
  const items: OrderItemRecord[] = rawItems.map((item) => {
    const quantity = Math.max(1, Math.floor(Number(item.quantity) || 1));
    const unitPriceGrosze = toGrosze(item.unit_price_pln);
    return {
      productId: String(item.product_id),
      productName: item.product_name,
      quantity,
      unitPricePln: fromGrosze(unitPriceGrosze),
      unitPriceGrosze,
      lineTotalGrosze: unitPriceGrosze * quantity,
    };
  });

  const totalGrosze = toGrosze(row.total_pln);

  return {
    id: String(row.id),
    orderNo: String(row.order_no),
    orderNumber: formatOrderNumber(row.order_no),
    createdAt: row.created_at,
    createdAtFormatted: formatOrderIsoTimestamp(row.created_at),
    status: row.status || 'Zablokowane — art. 5',
    deliveryMethodId: row.delivery_method,
    deliveryMethodLabel: getDeliveryOptionLabel(row.delivery_method),
    totalPln: fromGrosze(totalGrosze),
    totalGrosze,
    items,
  };
}

/**
 * Pobiera aktywne produkty z tabeli `products` w Supabase, posortowane po `article_letter`.
 */
export async function fetchCatalog(): Promise<Product[]> {
  const client = requireSupabaseClient();
  const { data, error } = await client
    .from('products')
    .select('*')
    .eq('active', true)
    .order('article_letter');

  if (error) {
    throw new Error(error.message);
  }

  return ((data ?? []) as CatalogProductRow[]).map(mapCatalogRowToProduct);
}

/**
 * Pobiera pojedynczy produkt z tabeli `products` w Supabase po jego identyfikatorze UUID.
 */
export async function fetchProductById(productId: string): Promise<Product | null> {
  const client = requireSupabaseClient();
  const { data, error } = await client
    .from('products')
    .select('*')
    .eq('id', productId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) return null;
  return mapCatalogRowToProduct(data as CatalogProductRow);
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
 * Składa zamówienie wyłącznie przez funkcję RPC `place_order` w bazie danych,
 * a następnie pobiera utworzone zamówienie wraz z pozycjami z tabeli `orders`.
 */
export async function placeOrder(
  items: CartItem[],
  deliveryMethodId: DeliveryMethodId
): Promise<SimulationOrder> {
  const client = requireSupabaseClient();

  const payloadItems = items.map((item) => ({
    product_id: item.product.id,
    quantity: item.quantity,
  }));

  const { data: rpcData, error: rpcError } = await client.rpc('place_order', {
    p_items: payloadItems,
    p_delivery_method: deliveryMethodId,
    p_simulate_failure: isFailQueryActive(),
  });

  if (rpcError) {
    throw new Error(rpcError.message);
  }

  const orderId =
    typeof rpcData === 'string'
      ? rpcData
      : typeof rpcData === 'object' && rpcData !== null && 'id' in rpcData
        ? String((rpcData as { id: unknown }).id)
        : Array.isArray(rpcData) && rpcData.length > 0
          ? String(rpcData[0]?.id ?? rpcData[0])
          : '';

  if (!orderId) {
    throw new Error('Funkcja bazy danych nie zwróciła identyfikatora zamówienia.');
  }

  const { data: orderData, error: orderError } = await client
    .from('orders')
    .select(ORDER_SELECT_COLUMNS)
    .eq('id', orderId)
    .single();

  if (orderError) {
    throw new Error(orderError.message);
  }

  return mapOrderRowToSimulationOrder(orderData as OrderRow);
}

/**
 * Pobiera historię zamówień zalogowanego użytkownika z bazy Supabase (od najnowszych).
 */
export async function fetchOrderHistory(): Promise<SimulationOrder[]> {
  const client = requireSupabaseClient();

  const { data, error } = await client
    .from('orders')
    .select(ORDER_SELECT_COLUMNS)
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return ((data ?? []) as OrderRow[]).map(mapOrderRowToSimulationOrder);
}

export interface StoredCartEntry {
  productId: string;
  quantity: number;
}

export function loadStoredCartEntries(): StoredCartEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const entries: StoredCartEntry[] = [];
    for (const item of parsed) {
      const productId =
        typeof item?.productId === 'string'
          ? item.productId
          : typeof item?.product?.id === 'string'
            ? item.product.id
            : null;
      const quantity = Number(item?.quantity);
      if (productId && Number.isInteger(quantity) && quantity > 0) {
        entries.push({ productId, quantity });
      }
    }
    return entries;
  } catch {
    return [];
  }
}

export function saveStoredCartEntries(items: CartItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    const serialized: StoredCartEntry[] = items.map((item) => ({
      productId: item.product.id,
      quantity: item.quantity,
    }));
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(serialized));
  } catch {
    // Pomijamy błędy zapisu w trybie ograniczonym przeglądarki
  }
}

export function clearStoredCartEntries(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(CART_STORAGE_KEY);
  } catch {
    // Pomijamy błędy czyszczenia pamięci lokalnej
  }
}

/**
 * Uzgadnia koszyk z localStorage z bieżącym katalogiem z bazy:
 * usuwa nieistniejące identyfikatory (np. dawne `art5-a`) i aktualizuje ceny/stany magazynowe.
 */
export function reconcileCartWithCatalog(
  entries: StoredCartEntry[],
  catalogProducts: Product[]
): CartItem[] {
  const byId = new Map(catalogProducts.map((product) => [product.id, product]));
  const nextItems: CartItem[] = [];

  for (const entry of entries) {
    const product = byId.get(entry.productId);
    if (!product || product.stock <= 0) continue;
    const clampedQuantity = Math.min(product.stock, Math.max(1, entry.quantity));
    nextItems.push({ product, quantity: clampedQuantity });
  }

  return nextItems;
}

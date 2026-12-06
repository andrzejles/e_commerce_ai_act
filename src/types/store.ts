export type ProductCategory =
  | 'Manipulacja'
  | 'Scoring i profilowanie'
  | 'Biometria i wizerunek'
  | 'Edukacja i nadzór';

export type ArticleLetter = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h';

export type CustomVisualVariant = 'pogladoskop' | 'tramwaj17';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  articleLetter: ArticleLetter;
  legalArticleShort: string;
  legalBasisFull: string;
  name: string;
  category: ProductCategory;
  pricePln: number;
  shortDescription: string;
  description: string;
  imageUrl?: string;
  visualVariant?: CustomVisualVariant;
  stock: number;
  origin: string;
  specs: ProductSpec[];
  note?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type DeliveryMethodId = 'kurier-nadzor' | 'paczkomat-urzedowy' | 'odbior-uodo';

export interface DeliveryOption {
  id: DeliveryMethodId;
  label: string;
  eta: string;
  pricePln: number;
}

export type OrderStatus = 'Zablokowane — art. 5';

export interface SimulationOrder {
  orderNumber: string;
  createdAt: string;
  status: OrderStatus;
  customerName: string;
  customerEmail: string;
  deliveryMethod: DeliveryOption;
  items: CartItem[];
  subtotalPln: number;
  shippingPln: number;
  totalPln: number;
}

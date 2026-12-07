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
  priceGrosze: number;
  shortDescription: string;
  description: string;
  imageUrl?: string;
  visualVariant?: CustomVisualVariant;
  stock: number;
  origin: string;
  specs: ProductSpec[];
  note?: string;
  active?: boolean;
  createdAt?: string;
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
  priceGrosze: number;
}

export interface OrderItemRecord {
  productId: string;
  productName: string;
  quantity: number;
  unitPricePln: number;
  unitPriceGrosze: number;
  lineTotalGrosze: number;
}

export interface SimulationOrder {
  id: string;
  orderNo: string;
  orderNumber: string;
  createdAt: string;
  createdAtFormatted: string;
  status: string;
  deliveryMethodId: string;
  deliveryMethodLabel: string;
  totalPln: number;
  totalGrosze: number;
  items: OrderItemRecord[];
}

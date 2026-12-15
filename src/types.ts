export type ActivePage = 'print' | 'tools';

export type ServiceId = 'cards' | 'signage' | 'brochures' | 'binding';

export interface SizeOption {
  label: string;
  mult: number;
}

export interface StockOption {
  label: string;
  add: number;
}

export interface QtyOption {
  qty: number;
  basePrice: number;
}

export interface SpeedOption {
  label: string;
  shortLabel: string;
  rushMult: number;
  isRush?: boolean;
}

export interface ServiceCategory {
  id: ServiceId;
  name: string;
  subtitle: string;
  startingPrice: string;
  icon: string;
  sizes: SizeOption[];
  stocks: StockOption[];
  quantities: QtyOption[];
}

export interface AdvertisingPackage {
  id: string;
  title: string;
  specs: string;
  price: number;
  serviceId: ServiceId;
  sizeLabel: string;
  stockLabel: string;
  qty: number;
}

export interface ArtworkFile {
  name: string;
  sizeLabel: string;
}

export interface SavedQuote {
  id: string;
  serviceName: string;
  size: string;
  stock: string;
  qty: number;
  speed: string;
  total: number;
  unitPrice: number;
  email: string;
  notes: string;
  artworkName: string | null;
  createdAt: string;
}

export type ToolCategory =
  | 'All Tools'
  | 'Cutting & Trimming'
  | 'Binding & Finishing'
  | 'Color & Prepress'
  | 'Bulk Paper & Packs';

export interface OfficeTool {
  id: string;
  sku: string;
  name: string;
  category: Exclude<ToolCategory, 'All Tools'>;
  specLine: string;
  description: string;
  price: number;
  inStock: boolean;
  leadTime: string;
  image?: string;
  fallbackIcon: string;
  highlights: string[];
}

export interface CartItem {
  id: string;
  kind: 'print' | 'tool';
  title: string;
  subtitle: string;
  unitPrice: number;
  quantity: number;
  specs?: string[];
  image?: string;
}

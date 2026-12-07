export type Language = 'ar' | 'en' | 'fr';

export type LocalizedText = Record<Language, string>;

export type ToolTab = 'freight' | 'oem' | 'catalog';

export type OriginHub = 'china' | 'turkey' | 'europe' | 'vietnam' | 'bangladesh';

export type ShippingMode = 'sea_lcl' | 'container_20' | 'container_40hc' | 'air';

export type ServiceCategory = 'freight' | 'parts' | 'apparel' | 'inspection';

export type OemSystemCategory =
  | 'engine'
  | 'braking'
  | 'suspension'
  | 'electrical'
  | 'hydraulics';

export type OemGrade = 'genuine' | 'aftermarket';

export interface OemLineItem {
  id: string;
  oemNumber: string;
  vehicleOrMachine: string;
  category: OemSystemCategory;
  grade: OemGrade;
  quantity: number;
}

export interface CatalogItem {
  id: string;
  category: 'footwear' | 'apparel';
  origin: OriginHub;
  moq: LocalizedText;
  sizeRange: LocalizedText;
  packaging: LocalizedText;
  incoterms: string;
  image: string;
  name: LocalizedText;
  description: LocalizedText;
  originLabel: LocalizedText;
}

export interface FreightEstimate {
  origin: OriginHub;
  mode: ShippingMode;
  billableUnitLabel: string;
  billableUnits: number;
  chargeableWeightKg: number | null;
  transitDaysMin: number;
  transitDaysMax: number;
  includeInspection: boolean;
  includesCustomsClearance: boolean;
  pricingMode: 'private_quote';
}

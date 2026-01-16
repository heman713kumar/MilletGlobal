export interface Farmer {
  id: string;
  name: string;
  location: string;
  state: string;
  rating: number;
  verified: boolean;
  organic: boolean;
  products: Product[];
  imageUrl: string;
}

export interface Product {
  id: string;
  type: MilletType;
  variety: string;
  grade: 'Export A' | 'Export B' | 'Standard';
  pricePerKg: number;
  currency: string;
  availableQuantity: number; // in Tons
  harvestDate: string;
  certifications: string[];
  imageUrl: string;
}

export enum MilletType {
  Pearl = "Pearl Millet",
  Finger = "Finger Millet",
  Foxtail = "Foxtail Millet",
  Sorghum = "Sorghum",
  Little = "Little Millet"
}

export interface Partner {
  id: string;
  name: string;
  type: 'Logistics' | 'Inspection' | 'Customs' | 'Legal';
  locations: string[];
  rating: number;
  logoUrl: string;
}

export enum ServiceTier {
  SelfService = "Self-Service",
  FullService = "Full-Service"
}
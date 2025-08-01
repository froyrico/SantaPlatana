export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: 'anillos' | 'collares' | 'pulseras' | 'aretes';
  images: string[];
  isNew?: boolean;
  rating?: number;
  reviews?: number;
  dateAdded?: string;
}
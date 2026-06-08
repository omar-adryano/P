export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  originalPrice?: number;
  images: string[];
  sizes: string[];
  colors: string[];
  rating: number;
  reviews: number;
  category: string;
  isNew?: boolean;
  isBestSeller?: boolean;
  isTrending?: boolean;
  description: string;
  details: string[];
}

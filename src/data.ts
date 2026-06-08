import { Product } from './types';
import tshirt1 from './assets/images/tshirt_1_1780883834483.png';
import pants1 from './assets/images/pants_1_1780883850179.png';
import tshirt2 from './assets/images/tshirt_2_1780883867398.png';
import pants2 from './assets/images/pants_2_1780883880425.png';

const sharedDescription = "Crafted with precision using premium materials. Designed for the modern man who values both comfort and an immaculate silhouette. This piece seamlessly bridges the gap between contemporary streetwear and timeless luxury, offering versatility for your daily rotation.";
const sharedDetails = [
  "100% Premium Material",
  "Tailored, modern fit",
  "Pre-shrunk to minimize shrinkage",
  "Machine wash cold, air dry recommended",
  "Designed and tailored strictly by Pucci artisans"
];

const generateProducts = (baseProduct: Product, count: number): Product[] => {
  return Array.from({ length: count }).map((_, i) => ({
    ...baseProduct,
    id: `${baseProduct.id}-${i}`,
    name: `${baseProduct.name} ${i > 0 ? `V${i+1}` : ''}`.trim(),
    price: baseProduct.price + (i * 50),
    stock: baseProduct.stock + (i * 5),
    images: i % 2 === 0 ? baseProduct.images : [...baseProduct.images].reverse(), // Alternate images
  }));
};

const baseTShirt: Product = {
  id: "ts",
  name: "Monochrome Cotton Tee",
  price: 950,
  stock: 45,
  images: [
    tshirt1,
    tshirt2
  ],
  sizes: ["S", "M", "L", "XL"],
  colors: ["Black", "White"],
  rating: 4.8,
  reviews: 32,
  category: "T-Shirts",
  description: sharedDescription,
  details: sharedDetails
};

const basePants: Product = {
  id: "pa",
  name: "Essential Casual Chinos",
  price: 3200,
  stock: 20,
  images: [
    pants1,
    pants2
  ],
  sizes: ["30", "32", "34", "36"],
  colors: ["Khaki", "Navy", "Black"],
  rating: 4.9,
  reviews: 156,
  category: "Pants",
  description: sharedDescription,
  details: sharedDetails
};

export const PRODUCTS: Product[] = [
  ...generateProducts(baseTShirt, 8),
  ...generateProducts(basePants, 8)
];

export const getProductsByCategory = (category: string, all: boolean = false) => {
  const filtered = PRODUCTS.filter(p => p.category === category);
  return all ? filtered : filtered.slice(0, 4);
};

export const getProductById = (id: string) => PRODUCTS.find(p => p.id === id);

export const CATEGORY_BANNERS = [
  {
    category: "T-Shirts",
    title: "Premium T-Shirts",
    subtitle: "Modern Essentials",
    buttonText: "Shop Collection",
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=2000&auto=format&fit=crop"
  },
  {
    category: "Pants",
    title: "Premium Pants",
    subtitle: "Modern Fit",
    buttonText: "Shop Collection",
    image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=2000&auto=format&fit=crop"
  }
];


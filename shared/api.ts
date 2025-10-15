/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

// E-commerce domain models
export interface Product {
  id: string;
  title: string;
  description: string;
  price: number; // in smallest currency unit? here use standard number
  currency: string; // e.g., "IRR" or "IRT"
  image: string;
  category: string;
  rating: number; // 0..5
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface ProductSearchMeta {
  categories: string[];
  priceRange: { min: number; max: number };
  ratingRange: { min: number; max: number };
}

export interface ProductSearchParams {
  q?: string;
  categories?: string[];
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  sort?: "price-asc" | "price-desc" | "rating-desc" | "rating-asc" | "title-asc" | "title-desc";
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  meta: ProductSearchMeta;
}

export interface CategoriesResponse {
  categories: Category[];
}

export interface AdminSummaryResponse {
  revenue: number;
  orders: number;
  customers: number;
  products: number;
}

import type { ProductSearchMeta } from "@shared/api";

export type ProductSortOption =
  | "rating-desc"
  | "rating-asc"
  | "price-asc"
  | "price-desc"
  | "title-asc"
  | "title-desc";

export interface ProductFilterState {
  search: string;
  categories: string[];
  priceRange: [number, number] | null;
  minRating: number | null;
  sort: ProductSortOption;
}

export interface ProductFiltersProps {
  state: ProductFilterState;
  meta?: ProductSearchMeta;
  categories: string[];
  onChange(state: ProductFilterState): void;
  onReset(): void;
}

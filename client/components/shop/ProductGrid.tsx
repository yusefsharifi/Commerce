import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { ProductsResponse, Product, CategoriesResponse } from "@shared/api";
import ProductCard from "./ProductCard";
import { ProductFiltersPanel } from "./ProductFiltersPanel";
import type { ProductFilterState } from "./product-search-types";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

const numberFormatter = new Intl.NumberFormat("fa-IR");

const buildQueryString = (state: ProductFilterState): string => {
  const params = new URLSearchParams();
  if (state.search.trim()) params.set("q", state.search.trim());
  if (state.categories.length) params.set("category", state.categories.join(","));
  if (state.priceRange) {
    const [min, max] = state.priceRange;
    params.set("minPrice", String(Math.round(min)));
    params.set("maxPrice", String(Math.round(max)));
  }
  if (state.minRating !== null) params.set("minRating", state.minRating.toString());
  if (state.sort) params.set("sort", state.sort);
  return params.toString();
};

const initialFilters: ProductFilterState = {
  search: "",
  categories: [],
  priceRange: null,
  minRating: null,
  sort: "rating-desc",
};

export default function ProductGrid() {
  const [filters, setFilters] = useState<ProductFilterState>(initialFilters);

  const productsQuery = useQuery<ProductsResponse>({
    queryKey: ["products", filters],
    queryFn: async () => {
      const queryString = buildQueryString(filters);
      const url = queryString ? `/api/products?${queryString}` : "/api/products";
      const res = await fetch(url);
      if (!res.ok) throw new Error("products_fetch_failed");
      return (await res.json()) as ProductsResponse;
    },
    keepPreviousData: true,
  });

  const categoriesQuery = useQuery<CategoriesResponse>({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await fetch("/api/categories");
      if (!res.ok) throw new Error("categories_fetch_failed");
      return (await res.json()) as CategoriesResponse;
    },
    staleTime: 1000 * 60 * 5,
  });

  const categories = useMemo(
    () => (categoriesQuery.data?.categories ?? []).map((category) => category.name),
    [categoriesQuery.data]
  );

  const products = (productsQuery.data?.products ?? []) as Product[];
  const total = productsQuery.data?.total ?? 0;
  const meta = productsQuery.data?.meta;

  useEffect(() => {
    if (!meta) return;
    setFilters((prev) => {
      const next = { ...prev };
      if (!prev.priceRange) {
        next.priceRange = [meta.priceRange.min, meta.priceRange.max];
      }
      if (prev.minRating === null) {
        next.minRating = meta.ratingRange.min;
      }
      return next;
    });
  }, [meta]);

  const handleFiltersChange = (nextState: ProductFilterState) => {
    setFilters(nextState);
  };

  const handleResetFilters = () => {
    setFilters({
      search: "",
      categories: [],
      priceRange: meta ? [meta.priceRange.min, meta.priceRange.max] : null,
      minRating: meta?.ratingRange.min ?? null,
      sort: "rating-desc",
    });
  };

  const isLoading = productsQuery.isLoading || !meta;
  const isEmpty = !isLoading && products.length === 0;

  return (
    <div className="space-y-6">
      <ProductFiltersPanel
        state={filters}
        meta={meta}
        categories={categories}
        onChange={handleFiltersChange}
        onReset={handleResetFilters}
      />

      <div className="flex flex-col items-stretch justify-between gap-2 md:flex-row md:items-center">
        <div className="text-right">
          <h2 className="text-2xl font-bold">نتایج محصولات</h2>
          <p className="text-sm text-muted-foreground">
            {productsQuery.isFetching ? "در حال به‌روزرسانی نتایج..." : `${numberFormatter.format(total)} محصول یافت شد`}
          </p>
        </div>
        {filters.categories.length > 0 && (
          <div className="flex flex-wrap items-center justify-end gap-2">
            {filters.categories.map((category) => (
              <Badge key={category} variant="secondary" className="rounded-full">
                {category}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <Skeleton key={index} className="aspect-[3/4] w-full" />
          ))}
        </div>
      ) : isEmpty ? (
        <div className="rounded-2xl border border-dashed bg-secondary/40 p-12 text-center">
          <h3 className="text-lg font-semibold">محصولی مطابق فیلترها پیدا نشد.</h3>
          <p className="mt-2 text-sm text-muted-foreground">با تغییر فیلترها یا حذف آن‌ها دوباره تلاش کنید.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

import { useQuery } from "@tanstack/react-query";
import type { ProductsResponse, Product, CategoriesResponse } from "@shared/api";
import ProductCard from "./ProductCard";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function ProductGrid() {
  const { data: productsData } = useQuery<ProductsResponse>({ queryKey: ["products"], queryFn: async () => (await fetch("/api/products")).json() });
  const { data: categoriesData } = useQuery<CategoriesResponse>({ queryKey: ["categories"], queryFn: async () => (await fetch("/api/categories")).json() });
  const [active, setActive] = useState<string>("همه");

  const products = (productsData?.products ?? []) as Product[];
  const categories = categoriesData?.categories ?? [];
  const filtered = active === "همه" ? products : products.filter((p) => p.category === active);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-end gap-2">
        {categories.map((c) => (
          <Button key={c.id} variant={active === c.name ? "default" : "outline"} onClick={() => setActive(c.name)} className="rounded-full">
            {c.name}
          </Button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

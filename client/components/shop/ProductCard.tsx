import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/cart";
import type { Product } from "@shared/api";
import { Star } from "lucide-react";
import { formatPrice } from "./CartSheet";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <div className="group relative rounded-xl border bg-card p-3 shadow-sm transition hover:shadow-md">
      {product.badge && (
        <span className="absolute left-3 top-3 rounded-full bg-brand px-2 py-0.5 text-xs font-semibold text-brand-foreground">
          {product.badge}
        </span>
      )}
      <div className="aspect-square w-full overflow-hidden rounded-lg bg-muted">
        <img src={product.image} alt={product.title} className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" />
      </div>
      <div className="mt-3 space-y-1 text-right">
        <h3 className="line-clamp-1 font-semibold">{product.title}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1 text-amber-500">
            <Star size={16} className="fill-amber-400" />
            <span className="text-xs">{product.rating.toFixed(1)}</span>
          </div>
          <div className="font-bold">{formatPrice(product.price)}</div>
        </div>
        <div className="pt-2">
          <Button className="w-full" onClick={() => add(product)}>
            افزودن به سبد خرید
          </Button>
        </div>
      </div>
    </div>
  );
}

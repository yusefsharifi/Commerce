import { useMemo } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/cart";

export function formatPrice(irr: number) {
  try {
    return new Intl.NumberFormat("fa-IR").format(irr) + " ریال";
  } catch {
    return irr.toString();
  }
}

export default function CartSheet({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const { items, remove, total, clear } = useCart();
  const hasItems = items.length > 0;
  const subtotal = useMemo(() => total, [total]);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-[92vw] sm:w-[480px]">
        <SheetHeader>
          <SheetTitle className="text-right">سبد خرید</SheetTitle>
        </SheetHeader>
        <div className="mt-6 space-y-6">
          {!hasItems ? (
            <div className="text-right text-muted-foreground">سبد شما خالی است.</div>
          ) : (
            <div className="space-y-4">
              {items.map((i) => (
                <div key={i.product.id} className="flex items-center gap-4">
                  <img src={i.product.image} alt={i.product.title} className="h-16 w-16 rounded-md object-cover" />
                  <div className="flex-1 text-right">
                    <div className="font-medium">{i.product.title}</div>
                    <div className="text-sm text-muted-foreground">{i.qty} × {formatPrice(i.product.price)}</div>
                  </div>
                  <Button variant="ghost" onClick={() => remove(i.product.id)} className="text-destructive">حذف</Button>
                </div>
              ))}
            </div>
          )}
          <div className="flex items-center justify-between border-t pt-4">
            <div className="font-medium">مجموع</div>
            <div className="font-bold">{formatPrice(subtotal)}</div>
          </div>
          <div className="flex gap-3">
            <Button className="flex-1" disabled={!hasItems}>تسویه حساب</Button>
            <Button variant="outline" onClick={clear} disabled={!hasItems} className="flex-1">خالی کردن</Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

import ProductGrid from "@/components/shop/ProductGrid";
import { Button } from "@/components/ui/button";

export default function Index() {
  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand via-primary to-accent p-1">
        <div className="rounded-2xl bg-background/60 p-8 backdrop-blur">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div className="order-2 text-right md:order-1">
              <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                فروشگاه اینترنتی کامل با معماری اصولی
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                فرانت‌اند مدرن، ب��‌اند امن و سریع، و پنل مدیریت کامل — همه در یک
                پکیج تولیدی و قابل توسعه.
              </p>
              <div className="mt-6 flex items-center justify-end gap-3">
                <Button size="lg">مشاهده محصولات</Button>
                <a className="text-sm underline" href="/admin">ورود به پنل مدیریت</a>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <img
                src="https://images.unsplash.com/photo-1545235617-9465d2a55698?w=1200&auto=format&fit=crop&q=60"
                alt="Hero visual"
                className="mx-auto w-full max-w-md rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">محصولات منتخب</h2>
        </div>
        <ProductGrid />
      </section>

      <section className="rounded-2xl bg-secondary/50 p-8 text-right">
        <h3 className="text-xl font-bold">چرا نورا شاپ؟</h3>
        <ul className="mt-3 list-disc space-y-1 pr-5 text-muted-foreground">
          <li>زیرساخت بهینه با Express + React و کشینگ مناسب</li>
          <li>فرانت‌اند واکنش‌گرا با Tailwind و تجربه کاربری سریع</li>
          <li>پنل مدیریت برای مدیریت سفارش‌ها، محصولات و کاربران</li>
        </ul>
      </section>
    </div>
  );
}

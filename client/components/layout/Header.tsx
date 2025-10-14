import { Link, NavLink, useLocation } from "react-router-dom";
import { ShoppingBag, ShoppingCart, PanelsTopLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import HeaderAuth from "./HeaderAuth";

export default function Header({ onOpenCart }: { onOpenCart: () => void }) {
  const location = useLocation();
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2 text-xl font-extrabold">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-brand-foreground">
              <ShoppingBag size={18} />
            </span>
            نورا شاپ
          </Link>
        </div>
        <div className="hidden flex-1 items-center justify-center md:flex">
          <div className="w-full max-w-xl">
            <Input dir="rtl" placeholder="جستجو در محصولات..." />
          </div>
        </div>
        <nav className="flex items-center gap-2">
          <NavItem to="/" label="خانه" active={location.pathname === "/"} />
          <NavItem to="/admin" label="مدیریت" active={location.pathname.startsWith("/admin")} icon={<PanelsTopLeft size={16} />} />
          <Button variant="secondary" onClick={onOpenCart} className="flex items-center gap-2">
            <ShoppingCart size={16} />
            سبد خرید
          </Button>
          <HeaderAuth />
        </nav>
      </div>
    </header>
  );
}

function NavItem({ to, label, active, icon }: { to: string; label: string; active?: boolean; icon?: React.ReactNode }) {
  return (
    <NavLink to={to} className={cn("rounded-md px-3 py-2 text-sm font-medium transition", active ? "bg-secondary" : "hover:bg-accent")}>{icon}{icon ? <span className="ml-2" /> : null}{label}</NavLink>
  );
}

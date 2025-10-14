import { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import CartSheet from "@/components/shop/CartSheet";
import { CartProvider } from "@/contexts/cart";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <CartProvider>
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30">
        <Header onOpenCart={() => setOpen(true)} />
        <main className="container mx-auto py-8">{children}</main>
        <Footer />
        <CartSheet open={open} onOpenChange={setOpen} />
      </div>
    </CartProvider>
  );
}

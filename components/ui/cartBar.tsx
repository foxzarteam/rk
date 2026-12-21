"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ShoppingCart } from "lucide-react";

import { useCartProductsStore } from "@/stores/zustand";
import { useMounted } from "@/hooks/useMounted";

export default function CartBar() {
  const pathname = usePathname();
  const mounted = useMounted();
  const hydrated = useCartProductsStore((state) => state.hydrated);
  const count = useCartProductsStore((state) =>
    state.products.reduce((sum, product) => sum + product.quantity, 0),
  );

  const onCartPage = pathname === "/cart" || pathname.startsWith("/cart/");
  const visible = mounted && hydrated && count > 0 && !onCartPage;

  useEffect(() => {
    document.body.classList.toggle("has-cart-bar", visible);
    return () => document.body.classList.remove("has-cart-bar");
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cart summary"
      className="fixed inset-x-0 bottom-0 z-[80] border-t-[3px] border-[#FFDE21] bg-white shadow-[0_-4px_14px_rgba(0,0,0,0.12)]"
    >
      <div className="mx-auto flex h-12 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-8">
        <p className="flex items-center gap-2 font-inter text-sm font-semibold text-[#141718] sm:text-base">
          <ShoppingCart className="h-5 w-5" aria-hidden="true" />
          <span>
            {count} {count === 1 ? "item" : "items"}
          </span>
        </p>
        <Link
          href="/cart"
          className="inline-flex items-center justify-center rounded-md bg-[#0B3D91] px-4 py-1.5 font-inter text-sm font-semibold text-white transition-colors duration-100 hover:bg-[#082F73]"
        >
          View cart
        </Link>
      </div>
    </div>
  );
}

"use client";

// package
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

// ui
import Logo from "@/ui/assets/logo";
import {
  CartIcon,
  HamburgerMenu,
  NotificationCount,
  SearchIcon,
  UserIcon,
} from "@/ui/assets/svg";
import NavLinks from "@/ui/navbar/navLinks";
import NavMobile from "@/ui/navbar/navMobile";

// lib
import { COMPANY_PHONE } from "@/lib/company";
import { useCartProductsStore, useWishlistStore } from "@/stores/zustand";
import { useMounted } from "@/hooks/useMounted";
import { WishlistIcon } from "@/ui/assets/svg";

interface NavbarProps {}

const Navbar: React.FC<NavbarProps> = () => {
  const pathname = usePathname();
  const headerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<boolean>(false);
  const [headerHeight, setHeaderHeight] = useState<number>(72);
  const mounted = useMounted();
  const cartCount = useCartProductsStore((state) =>
    mounted && state.hydrated
      ? state.products.reduce((sum, product) => sum + product.quantity, 0)
      : 0,
  );
  const wishlistCount = useWishlistStore((state) =>
    mounted && state.hydrated ? state.products.length : 0,
  );

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const updateHeight = () => setHeaderHeight(header.offsetHeight);
    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);

    return () => observer.disconnect();
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div
        ref={headerRef}
        className="fixed inset-x-0 top-0 z-[100] border-b-4 border-[#0B3D91] bg-white shadow-sm"
      >
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between bg-white px-4 py-3 sm:px-6 sm:py-4 lg:justify-normal lg:px-8">
          <div className="flex min-w-0 items-center gap-2 lg:basis-1/4">
            <button
              className="shrink-0 lg:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <HamburgerMenu className="w-6" />
            </button>

            <Logo priority />
          </div>

          <div className="hidden basis-2/4 lg:block">
            <NavLinks />
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3 lg:basis-1/4 lg:justify-end lg:gap-4">
            <Link
              href={`tel:${COMPANY_PHONE}`}
              className="hidden border-b-2 border-[#0B3D91] font-inter text-sm font-medium text-[#141718] md:block"
            >
              {COMPANY_PHONE}
            </Link>
            <Link
              href="/shop"
              aria-label="Search products"
              className="hidden md:block"
            >
              <SearchIcon />
            </Link>
            <Link href="/sign-in" aria-label="Sign in" className="hidden">
              <UserIcon />
            </Link>
            <Link
              href="/wishlist"
              aria-label={`Wishlist, ${wishlistCount} ${wishlistCount === 1 ? "item" : "items"}`}
              className="hidden items-center gap-1 md:flex"
            >
              <WishlistIcon className="w-6" />
              <NotificationCount count={wishlistCount} />
            </Link>
            <Link
              href="/cart"
              aria-label={`Cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
              className="flex items-center gap-1"
            >
              <CartIcon className="w-6" />
              <NotificationCount count={cartCount} />
            </Link>
          </div>
        </nav>
      </div>

      <div style={{ height: headerHeight }} aria-hidden="true" />

      <NavMobile open={open} onClick={() => setOpen(false)} />
    </>
  );
};

export default Navbar;

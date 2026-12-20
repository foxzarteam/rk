// package
import { useState } from "react";
import Link from "next/link";

// ui
import Logo from "@/ui/assets/logo";
import Button from "@/ui/button";
import {
  CartIcon,
  CloseIcon,
  DropdownIcon,
  FacebookIcon,
  InstagramIcon,
  NotificationCount,
  SearchIcon,
  WishlistIcon,
  YoutubeIcon,
} from "@/ui/assets/svg";

// lib
import { categories } from "@/lib/categories";
import { COMPANY_PHONE } from "@/lib/company";
import { cn } from "@/lib/utils";
import { useCartProductsStore, useWishlistStore } from "@/stores/zustand";
import { useMounted } from "@/hooks/useMounted";

const linksBeforeShop = [
  {
    id: "home",
    path: "/",
    name: "Home",
  },
];

const shopCategories = [
  {
    id: "all-categories",
    path: "/shop",
    name: "All Categories",
  },
  ...categories.map((category) => ({
    id: category.id,
    path: `/shop?category=${category.slug}`,
    name: category.name,
  })),
];

const linksAfterShop = [
  {
    id: "about",
    path: "/about",
    name: "About",
  },
  {
    id: "blog",
    path: "/blog",
    name: "Blog",
  },
  {
    id: "contact-us",
    path: "/contact-us",
    name: "Contact Us",
  },
];

function MobileLink({
  href,
  name,
  onClick,
}: {
  href: string;
  name: string;
  onClick: () => void;
}) {
  return (
    <li className="border-b border-[#E8ECEF]">
      <Link
        href={href}
        onClick={onClick}
        className="block py-4 font-inter text-sm font-medium text-[#141718]"
      >
        {name}
      </Link>
    </li>
  );
}

export default function NavMobile({
  onClick,
  open,
}: {
  onClick: () => void;
  open: boolean;
}) {
  const [shopOpen, setShopOpen] = useState(false);
  const mounted = useMounted();
  const cartCount = useCartProductsStore((state) =>
    mounted && state.hydrated
      ? state.products.reduce((sum, product) => sum + product.quantity, 0)
      : 0,
  );
  const wishlistCount = useWishlistStore((state) =>
    mounted && state.hydrated ? state.products.length : 0,
  );

  const closeMenu = () => {
    setShopOpen(false);
    onClick();
  };

  return (
    <div
      className={cn(
        "fixed inset-0 z-[120] grid grid-cols-[minmax(0,1fr)_48px] transition-transform duration-200 ease-out lg:hidden",
        open ? "translate-x-0" : "-translate-x-full pointer-events-none",
      )}
    >
      <div className="flex h-full flex-col justify-between overflow-y-auto bg-white p-4 sm:p-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <Logo variant="menu" />

            <button onClick={closeMenu} aria-label="Close menu">
              <CloseIcon className="w-6" />
            </button>
          </div>

          <div className="flex h-12 items-center gap-2 rounded-md border border-[#6C7275] px-4">
            <label htmlFor="search" className="cursor-pointer">
              <SearchIcon />
            </label>
            <input
              id="search"
              name="search"
              className="w-full font-inter text-sm font-normal text-[#141718] outline-none placeholder:opacity-70"
              placeholder="Search"
            />
          </div>
          <ul className="grid grid-cols-1">
            {linksBeforeShop.map((link) => (
              <MobileLink
                key={link.id}
                href={link.path}
                name={link.name}
                onClick={closeMenu}
              />
            ))}

            <li className="border-b border-[#E8ECEF]">
              <div className="flex items-center">
                <Link
                  href="/shop"
                  onClick={closeMenu}
                  className="flex-1 py-4 font-inter text-sm font-medium text-[#141718]"
                >
                  Shop
                </Link>
                <button
                  type="button"
                  onClick={() => setShopOpen((value) => !value)}
                  aria-label={shopOpen ? "Hide shop categories" : "Show shop categories"}
                  aria-expanded={shopOpen}
                  aria-controls="mobile-shop-categories"
                  className="flex h-12 w-12 items-center justify-center"
                >
                  <DropdownIcon
                    className={cn(
                      "h-[18px] w-[18px] transition-transform duration-200",
                      shopOpen && "rotate-180",
                    )}
                  />
                </button>
              </div>

              <ul
                id="mobile-shop-categories"
                hidden={!shopOpen}
                className="mb-3 ml-3 border-l border-[#E8ECEF] pl-4"
              >
                {shopCategories.map((category) => (
                  <li key={category.id}>
                    <Link
                      href={category.path}
                      onClick={closeMenu}
                      className="block py-2.5 font-inter text-sm text-[#141718] hover:text-[#0B3D91]"
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>

            {linksAfterShop.map((link) => (
              <MobileLink
                key={link.id}
                href={link.path}
                name={link.name}
                onClick={closeMenu}
              />
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-5 pt-6">
          <ul>
            <li>
              <Link
                href="/cart"
                onClick={closeMenu}
                className="flex items-center justify-between border-b border-[#E8ECEF] py-4"
              >
                <span className="font-inter text-sm font-medium text-[#141718]">
                  Cart
                </span>

                <div className="flex items-center gap-1.5">
                  <CartIcon className="w-6" />
                  <NotificationCount count={cartCount} />
                </div>
              </Link>
            </li>
            <li>
              <Link
                href="/wishlist"
                onClick={closeMenu}
                className="flex items-center justify-between border-b border-[#E8ECEF] py-4"
              >
                <span className="font-inter text-sm font-medium text-[#141718]">
                  Wishlist
                </span>

                <div className="flex items-center gap-1.5">
                  <WishlistIcon className="w-6" />
                  <NotificationCount count={wishlistCount} />
                </div>
              </Link>
            </li>
          </ul>

          <Link
            href={`tel:${COMPANY_PHONE}`}
            onClick={closeMenu}
            className="border-b-2 border-[#0B3D91] pb-1 font-inter text-sm font-medium text-[#141718]"
          >
            Call {COMPANY_PHONE}
          </Link>

          <Link href="/sign-in" onClick={closeMenu} className="hidden">
            <Button width="full" fontSize="lg" className="py-2.5">
              Sign In
            </Button>
          </Link>

          <div className="flex items-center gap-6">
            <InstagramIcon className="w-6" />
            <FacebookIcon className="w-6" />
            <YoutubeIcon className="w-6" />
          </div>
        </div>
      </div>

      <div className="h-full bg-black/30" onClick={closeMenu}></div>
    </div>
  );
}

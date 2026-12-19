// package
import Link from "next/link";

// ui
import Logo from "@/ui/assets/logo";
import Button from "@/ui/button";
import {
  CartIcon,
  CloseIcon,
  FacebookIcon,
  InstagramIcon,
  NotificationCount,
  SearchIcon,
  WishlistIcon,
  YoutubeIcon,
} from "@/ui/assets/svg";

// lib
import { COMPANY_PHONE } from "@/lib/company";
import { cn } from "@/lib/utils";

const links = [
  {
    id: "home",
    path: "/",
    name: "Home",
  },
  {
    id: "shop",
    path: "/shop",
    name: "Shop",
  },
  {
    id: "cement",
    path: "/shop?category=cement",
    name: "Cement",
  },
  {
    id: "steel",
    path: "/shop?category=steel",
    name: "Steel & Metal",
  },
  {
    id: "paints",
    path: "/shop?category=paints",
    name: "Paints & Finishes",
  },
  {
    id: "electrical",
    path: "/shop?category=electrical",
    name: "Electrical & Lighting",
  },
  {
    id: "tiles",
    path: "/shop?category=tiles",
    name: "Tiles",
  },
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

export default function NavMobile({
  onClick,
  open,
}: {
  onClick: () => void;
  open: boolean;
}) {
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

            <button onClick={onClick} aria-label="Close menu">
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
            {links.map((link) => (
              <li
                key={link.id}
                className="border-b border-[#E8ECEF] first:pt-0"
              >
                <Link
                  href={link.path}
                  onClick={onClick}
                  className="block py-4 font-inter text-sm font-medium text-[#141718]"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-5 pt-6">
          <ul>
            <li>
              <Link
                href="/cart"
                onClick={onClick}
                className="flex items-center justify-between border-b border-[#E8ECEF] py-4"
              >
                <span className="font-inter text-sm font-medium text-[#141718]">
                  Cart
                </span>

                <div className="flex items-center gap-1.5">
                  <CartIcon className="w-6" />
                  <NotificationCount count={6} />
                </div>
              </Link>
            </li>
            <li>
              <Link
                href="/cart"
                onClick={onClick}
                className="flex items-center justify-between border-b border-[#E8ECEF] py-4"
              >
                <span className="font-inter text-sm font-medium text-[#141718]">
                  Wishlist
                </span>

                <div className="flex items-center gap-1.5">
                  <WishlistIcon className="w-6" />
                  <NotificationCount count={12} />
                </div>
              </Link>
            </li>
          </ul>

          <Link
            href={`tel:${COMPANY_PHONE}`}
            onClick={onClick}
            className="border-b-2 border-[#0B3D91] pb-1 font-inter text-sm font-medium text-[#141718]"
          >
            Call {COMPANY_PHONE}
          </Link>

          <Link href="/sign-in" onClick={onClick}>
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

      <div className="h-full bg-black/30" onClick={onClick}></div>
    </div>
  );
}

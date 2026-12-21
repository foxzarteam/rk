// package
import Link from "next/link";
import { usePathname } from "next/navigation";

// ui
import NavDropdown from "@/ui/navbar/navDropdown";
import { NavLinkProps } from "@/ui/navbar/definition";

// lib
import { cn } from "@/lib/utils";
import { categories } from "@/lib/categories";
import { categoryIcons } from "@/ui/navbar/categoryIcons";

const links: NavLinkProps[] = [
  {
    id: "home",
    path: "/",
    name: "Home",
  },
  {
    id: "shop",
    path: "/shop",
    name: "Shop",
    subLinks: [
      {
        id: "all-categories",
        path: "/shop",
        name: "All Categories",
        icon: categoryIcons["all-categories"],
      },
      ...categories.map((category) => ({
        id: category.id,
        path: `/shop?category=${category.slug}`,
        name: category.name,
        icon: categoryIcons[category.id],
      })),
    ],
  },
  {
    id: "about",
    path: "/about",
    name: "About",
  },
  {
    id: "contact-us",
    path: "/contact-us",
    name: "Contact Us",
  },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="flex lg:justify-center lg:gap-6 xl:gap-10">
      {links.map((link) => {
        const isActive =
          link.path === "/"
            ? pathname === "/"
            : link.id === "shop"
              ? pathname.startsWith("/shop")
              : pathname === link.path;

        return (
          <li
            key={link.id}
            className={cn(
              "border-b-2 font-inter text-sm font-medium text-[#141718] hover:opacity-100",
              isActive
                ? "border-[#0B3D91] opacity-100"
                : "border-transparent opacity-70",
            )}
          >
            {link.subLinks ? (
              <NavDropdown link={link} />
            ) : (
              <Link href={link.path}>{link.name}</Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

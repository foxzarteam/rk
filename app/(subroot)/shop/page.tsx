// packages
import { Suspense } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

// layouts
import SectionLayout from "@/layouts/sectionLayout";

// ui
import Text from "@/ui/text";
import Heading from "@/ui/head";
// ui
import {
  Select,
  SelectContent,
  SelectIcon,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/ui/select";

// lib
import { cn } from "@/lib/utils";
import CatalogToggle from "@/app/(subroot)/shop/catalogToggle";
import CatalogProduct from "@/app/(subroot)/shop/catalogProduct";
import ShopCategorySelect from "@/app/(subroot)/shop/shopCategorySelect";
import { categories } from "@/lib/categories";

const prices = [
  {
    value: "all-price",
    text: "All Price",
  },
  {
    value: "0-500",
    text: "₹0 - ₹500",
  },
  {
    value: "500-1000",
    text: "₹500 - ₹1,000",
  },
  {
    value: "1000-3000",
    text: "₹1,000 - ₹3,000",
  },
  {
    value: "3000+",
    text: "₹3,000 +",
  },
];

const sorts = [
  {
    value: "related-products",
    text: "Related Products",
  },
  {
    value: "price-low-to-high",
    text: "Price Low to High",
  },
  {
    value: "price-high-to-low",
    text: "Price High to Low",
  },
  {
    value: "newest-products",
    text: "Newest Products",
  },
  {
    value: "best-ratings",
    text: "Best Ratings",
  },
  {
    value: "largest-discount",
    text: "Largest Discount",
  },
  {
    value: "most-viewed",
    text: "Most Viewed",
  },
  {
    value: "best-sellers",
    text: "Best Sellers",
  },
  {
    value: "most-reviews",
    text: "Most Reviews",
  },
  {
    value: "available-stock",
    text: "Available Stock",
  },
];

export default function Page({
  searchParams,
}: {
  searchParams: { category?: string; q?: string };
}) {
  const query = (searchParams.q ?? "").trim();
  const activeCategory = categories.find(
    (category) => category.slug === searchParams.category,
  );

  return (
    <>
      {searchParams.category ? (
        <h1 className="sr-only">
          {activeCategory ? activeCategory.name : "Shop Hardware"}
        </h1>
      ) : (
        <section className="relative w-full overflow-hidden border-b-4 border-[#0B3D91]">
          <div className="relative h-[154px] w-full bg-white sm:h-[224px]">
            <Image
              src="/images/promo.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              aria-hidden="true"
              className="scale-110 object-cover blur-md"
            />
            <div className="absolute inset-0 bg-black/50" />
            <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
              <Heading as="h1" intent="shop-page" className="text-white">
                Shop Hardware
              </Heading>
            </div>
          </div>
        </section>
      )}

      <SectionLayout>
        <div className="px-4 sm:px-8">
        <div className="grid gap-8 py-8 lg:grid-cols-[2fr_1fr_2fr] lg:items-end lg:gap-4">
          {/* filter select menu */}
          <div className="flex flex-col gap-6 md:flex-row lg:col-span-1 lg:items-center lg:gap-4">
            <Suspense fallback={<div className="h-[72px] w-full" />}>
              <ShopCategorySelect />
            </Suspense>
            {/* price */}
            <div className="w-full space-y-2">
              <Text size="sm" weight={600} color="gray" transform="uppercase">
                price
              </Text>

              <Select defaultValue={prices[0].value}>
                <SelectTrigger
                  className={cn(
                    "group",
                    "h-auto",
                    "rounded-lg",
                    "border-2 border-[#6C7275]",
                    "p-2 pl-4",
                    "font-inter font-semibold",
                    "text-sm text-[#141718]",
                    "focus:ring-0 focus:ring-offset-0",
                  )}
                >
                  <SelectValue />

                  <SelectIcon asChild>
                    <ChevronDown
                      color="#6C7275"
                      className="h-6 w-6 transition-transform duration-200 group-data-[state=open]:rotate-180"
                    />
                  </SelectIcon>
                </SelectTrigger>

                <SelectContent className="rounded-xl">
                  {prices.map((category) => (
                    <SelectItem
                      key={category.value}
                      value={category.value}
                      className={cn(
                        "cursor-pointer",
                        "rounded-lg",
                        "p-2",
                        "font-inter font-normal",
                        "text-sm text-[#6C7275]",
                        "focus:bg-[#F3F5F7] focus:text-[#141718]",
                        "data-[state=checked]:font-semibold data-[state=checked]:text-[#141718]",
                      )}
                    >
                      {category.text}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between border-y border-[#EAEAEA] py-2 lg:col-start-3 lg:justify-end lg:gap-8 lg:border-y-0 lg:py-0">
            {/* sort by */}
            <Select>
              <SelectTrigger
                className={cn(
                  "group",
                  "h-auto",
                  "p-0",
                  "gap-1",
                  "max-w-[120px] md:max-w-[150px]",
                  "justify-start lg:justify-end",
                  "border-none outline-none",
                  "font-inter font-semibold",
                  "text-sm text-[#121212]",
                  "focus:ring-0 focus:ring-offset-0",
                )}
              >
                <SelectValue placeholder="sort by" />

                <SelectIcon asChild>
                  <ChevronDown
                    color="#121212"
                    className="h-5 w-5 transition-transform duration-200 group-data-[state=open]:rotate-180"
                  />
                </SelectIcon>
              </SelectTrigger>

              <SelectContent className="w-[200px] rounded-xl">
                {sorts.map((sort) => (
                  <SelectItem
                    key={sort.value}
                    value={sort.value}
                    className={cn(
                      "cursor-pointer",
                      "rounded-lg",
                      "p-2",
                      "font-inter font-normal",
                      "text-sm text-[#6C7275]",
                      "focus:bg-[#F3F5F7] focus:text-[#141718]",
                      "data-[state=checked]:font-semibold data-[state=checked]:text-[#141718]",
                    )}
                  >
                    {sort.text}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* product card shape */}
            <CatalogToggle />
          </div>
        </div>

        {query && (
          <p className="font-inter text-base text-[#141718]">
            Search results for <span className="font-semibold">“{query}”</span>
          </p>
        )}
        <CatalogProduct category={searchParams.category} query={query} />
        </div>
      </SectionLayout>
    </>
  );
}

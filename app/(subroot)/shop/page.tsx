// packages
import { Suspense } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

// layouts
import SectionLayout from "@/layouts/sectionLayout";

// ui
import Text from "@/ui/text";
import Heading from "@/ui/head";
import { DropdownIcon } from "@/ui/assets/svg";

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
  searchParams: { category?: string };
}) {
  const activeCategory = categories.find(
    (category) => category.slug === searchParams.category,
  );

  return (
    <>
      <section className="relative w-full overflow-hidden border-b-4 border-[#0B3D91]">
        {activeCategory ? (
          <div className="relative flex min-h-[220px] w-full flex-col items-center justify-center gap-4 px-4 py-10 text-center sm:h-[320px] sm:py-0">
            <Image
              src={activeCategory.image}
              alt={activeCategory.name}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
            <div className="relative z-10 flex items-center gap-4">
              <Text
                size="sm"
                color="white"
                weight={500}
                className="flex items-center gap-1 text-white"
              >
                Home{" "}
                <DropdownIcon stroke="#ffffff" className="h-3 w-3 -rotate-90" />
              </Text>
              <Text size="sm" weight={500} className="text-white">
                Shop
              </Text>
            </div>
            <Heading as="h1" intent="shop-page" className="relative z-10 text-white">
              {activeCategory.name}
            </Heading>
            <Text className="relative z-10 max-w-[640px] text-white lg:text-lg">
              {activeCategory.blurb}
            </Text>
          </div>
        ) : (
          <div className="relative w-full bg-[#FFDE21]">
            <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-3 px-4 pt-5 sm:px-8 lg:flex-row lg:items-stretch lg:justify-between lg:gap-6 lg:pt-5">
              <div className="flex w-full flex-col items-center gap-2 pb-5 text-center lg:items-start lg:justify-center lg:text-left">
                <div className="flex items-center gap-4">
                  <Text
                    size="sm"
                    weight={500}
                    className="flex items-center gap-1 text-[#141718]"
                  >
                    Home{" "}
                    <DropdownIcon stroke="#141718" className="h-3 w-3 -rotate-90" />
                  </Text>
                  <Text size="sm" weight={500} className="text-[#141718]">
                    Shop
                  </Text>
                </div>
                <Heading as="h1" intent="shop-page">
                  Shop Hardware
                </Heading>
                <Text className="max-w-[640px] lg:text-lg">
                  Cement, steel, paints, electricals, and tiles for construction
                  work.
                </Text>
              </div>
              <Image
                src="/images/hero.jpg"
                width={1114}
                height={1412}
                alt="Hardware and paints"
                priority
                sizes="(max-width: 640px) 170px, (max-width: 1024px) 200px, 230px"
                className="h-auto w-44 shrink-0 self-center object-contain object-bottom sm:w-52 lg:w-56 lg:self-end"
              />
            </div>
          </div>
        )}
      </section>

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

        <CatalogProduct category={searchParams.category} />
        </div>
      </SectionLayout>
    </>
  );
}

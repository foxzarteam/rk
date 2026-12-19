"use client";

// package
import Link from "next/link";

// ui
import { WishlistIcon } from "@/ui/assets/svg";
import * as ProductCard from "@/ui/card/productCard";

// stores
import { useProductDetail } from "@/stores/zustand";

// data
import products from "@/data/product.json";

// lib
import { cn } from "@/lib/utils";

const CatalogProduct = ({ category }: { category?: string }) => {
  const showDetail = useProductDetail((state) => state.showDetail);
  const visibleProducts =
    category && category !== "all"
      ? products.filter((product) => product.category === category)
      : products;

  return (
    <div className="space-y-8 py-20 pt-8 lg:space-y-20">
      <div
        className={cn(
          "grid gap-x-2 gap-y-4 lg:gap-x-4 lg:gap-y-8",
          showDetail
            ? "grid-cols-1 lg:grid-cols-2"
            : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5",
        )}
      >
        {visibleProducts.map((product) => (
          <ProductCard.Root
            key={product.id}
            data={product}
            className={
              showDetail ? "sm:grid-cols-2 sm:place-items-center" : undefined
            }
          >
            {/* product card thumbnail */}
            <ProductCard.Thumbnail>
              {/* badge */}
              <ProductCard.ThumbnailBadge>
                <div className="space-y-1.5">
                  <ProductCard.Badge>new</ProductCard.Badge>
                  <ProductCard.Badge intent="discount">
                    50% off
                  </ProductCard.Badge>
                </div>

                {!showDetail && <ProductCard.WishlistButton />}
              </ProductCard.ThumbnailBadge>

              {/* image */}
              <Link href={`/products/${product.id}`}>
                <ProductCard.Image />
              </Link>
            </ProductCard.Thumbnail>

            {/* product card content */}
            <ProductCard.Content className="md:p-6">
              <Link href={`/products/${product.id}`} className="block space-y-1">
                <ProductCard.Ratings />
                <ProductCard.Name />
                <ProductCard.Price />
              </Link>
              {showDetail && (
                <div className="space-y-4 pt-1 lg:space-y-6">
                  <ProductCard.Description className="line-clamp-3 md:text-sm" />

                  <div className="flex flex-col gap-2">
                    <ProductCard.Button
                      width="full"
                      fontSize="sm"
                      className="lg:text-base"
                    >
                      Add to cart
                    </ProductCard.Button>
                    <ProductCard.Button
                      variant="ghost"
                      width="full"
                      fontSize="sm"
                      className="flex items-center justify-center gap-1 lg:text-base"
                    >
                      <WishlistIcon fill="#141718" className="h-5 w-5" />
                      Wishlist
                    </ProductCard.Button>
                  </div>
                </div>
              )}
            </ProductCard.Content>
          </ProductCard.Root>
        ))}
      </div>

      <div className="flex justify-center">
        <button className="rounded-full border border-[#141718] px-10 py-1.5 font-inter text-base font-medium text-[#141718]">
          Show more
        </button>
      </div>
    </div>
  );
};

export default CatalogProduct;

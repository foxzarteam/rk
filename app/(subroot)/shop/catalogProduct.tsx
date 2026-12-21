"use client";

// package
import Link from "next/link";

// ui
import * as ProductCard from "@/ui/card/productCard";

// stores
import { useProductDetail } from "@/stores/zustand";

// lib
import { cn } from "@/lib/utils";
import { searchProducts } from "@/lib/productSearch";

const CatalogProduct = ({
  category,
  query = "",
}: {
  category?: string;
  query?: string;
}) => {
  const showDetail = useProductDetail((state) => state.showDetail);
  const visibleProducts = searchProducts(query, category);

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
        {visibleProducts.length === 0 && (
          <div className="col-span-full space-y-4 py-10 text-center">
            <p className="font-inter text-base text-[#6C7275]">
              {query
                ? `No products found for “${query}”.`
                : "No products found in this category."}
            </p>
            <Link
              href="/shop"
              className="inline-flex rounded-lg bg-[#0B3D91] px-8 py-2.5 font-inter text-sm font-medium text-white hover:bg-[#082F73]"
            >
              View all products
            </Link>
          </div>
        )}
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
                <ProductCard.SaveRibbon />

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
              {!showDetail && (
                <ProductCard.AddToCart
                  width="full"
                  fontSize="sm"
                  className="mt-2 px-3 py-2"
                >
                  Add to cart
                </ProductCard.AddToCart>
              )}
              {showDetail && (
                <div className="space-y-4 pt-1 lg:space-y-6">
                  <ProductCard.Description className="line-clamp-3 md:text-sm" />

                  <div className="flex flex-col gap-2">
                    <ProductCard.AddToCart
                      width="full"
                      fontSize="sm"
                      className="lg:text-base"
                    >
                      Add to cart
                    </ProductCard.AddToCart>
                    <ProductCard.WishlistAction />
                  </div>
                </div>
              )}
            </ProductCard.Content>
          </ProductCard.Root>
        ))}
      </div>

      {visibleProducts.length > 0 && (
        <div className="flex justify-center">
          <button className="rounded-full border border-[#FFDE21] bg-[#FFDE21] px-10 py-1.5 font-inter text-base font-medium text-[#141718] transition-colors duration-100 hover:bg-[#F2CE12]">
            Show more
          </button>
        </div>
      )}
    </div>
  );
};

export default CatalogProduct;

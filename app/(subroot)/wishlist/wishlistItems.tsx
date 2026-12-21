"use client";

import Link from "next/link";

import * as ProductCard from "@/ui/card/productCard";
import { useWishlistStore } from "@/stores/zustand";
import { useMounted } from "@/hooks/useMounted";

export default function WishlistItems() {
  const mounted = useMounted();
  const products = useWishlistStore((state) => state.products);
  const hydrated = useWishlistStore((state) => state.hydrated);

  if (!mounted || !hydrated) {
    return null;
  }

  if (products.length === 0) {
    return (
      <div className="space-y-5 py-10 text-center">
        <p className="font-inter text-base text-[#6C7275]">
          Your wishlist is empty.
        </p>
        <Link
          href="/shop"
          className="inline-flex rounded-lg bg-[#0B3D91] px-8 py-2.5 font-inter text-sm font-medium text-white hover:bg-[#082F73]"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-2 gap-y-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-4 lg:gap-y-8 xl:grid-cols-5">
      {products.map((product) => (
        <ProductCard.Root
          key={product.id}
          data={{ ...product, rating: 5, description: "" }}
        >
          <ProductCard.Thumbnail>
            <ProductCard.ThumbnailBadge>
              <span />
              <ProductCard.WishlistButton />
            </ProductCard.ThumbnailBadge>
            <Link href={`/products/${product.id}`}>
              <ProductCard.Image />
            </Link>
          </ProductCard.Thumbnail>
          <Link href={`/products/${product.id}`}>
            <ProductCard.Content>
              <ProductCard.Name />
              <ProductCard.Price />
            </ProductCard.Content>
          </Link>
          <ProductCard.AddToCart width="full" fontSize="sm" className="px-3 py-2">
            Add to cart
          </ProductCard.AddToCart>
        </ProductCard.Root>
      ))}
    </div>
  );
}

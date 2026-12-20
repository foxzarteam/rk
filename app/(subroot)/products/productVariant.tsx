"use client";

import { cn } from "@/lib/utils";
import { Product } from "@/types/product";
import Image from "next/image";
import { useState } from "react";

const ProductVariant = ({ variants }: { variants: Product["variants"] }) => {
  const [selectedVariant, setSelectedVariant] = useState(variants[0]);

  return (
    <div className="min-w-0 space-y-2">
      <p className="whitespace-nowrap font-inter text-base font-semibold text-[#6C7275]">
        Choose option
      </p>

      <div className="space-y-4">
        <p className="font-inter text-xl font-normal capitalize text-[#141718]">
          {selectedVariant.name}
        </p>

        <div className="flex-no-wrap flex gap-2 overflow-x-auto sm:gap-4">
          {variants.map((variant) => (
            <div
              key={variant.name}
              onClick={() => setSelectedVariant(variant)}
              className={cn(
                "aspect-square w-[calc(50%-0.25rem)] max-w-14 min-w-0 shrink cursor-pointer overflow-hidden border p-1 sm:max-w-[70px] sm:w-[calc(50%-0.5rem)]",
                selectedVariant.image.src === variant.image.src
                  ? "border-[#141718]"
                  : "border-transparent",
              )}
            >
              <Image
                width={231}
                height={308}
                src={`/images/${variant.image.src}`}
                alt={variant.image.alt}
                className="h-full w-full object-center"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductVariant;

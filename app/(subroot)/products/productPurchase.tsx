"use client";

import { useState } from "react";
import { MinusIcon, PlusIcon } from "lucide-react";

import Button from "@/ui/button";
import { WishlistIcon } from "@/ui/assets/svg";
import { useCartProductsStore, useWishlistStore } from "@/stores/zustand";
import { useMounted } from "@/hooks/useMounted";

type ProductPurchaseProps = {
  product: {
    id: number;
    name: string;
    price: number;
    image: { src: string; alt: string };
    pack: string;
  };
  layout: "mobile" | "desktop";
};

export default function ProductPurchase({ product, layout }: ProductPurchaseProps) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const addProduct = useCartProductsStore((state) => state.addProduct);
  const mounted = useMounted();
  const isSaved = useWishlistStore((state) =>
    state.products.some((item) => item.id === product.id),
  );
  const saved = mounted && isSaved;
  const toggleProduct = useWishlistStore((state) => state.toggleProduct);

  const addToCart = () => {
    addProduct(
      {
        id: product.id,
        image: product.image,
        name: product.name,
        price: product.price,
        color: product.pack,
      },
      quantity,
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  const wishlist = () =>
    toggleProduct({
      id: product.id,
      image: product.image,
      name: product.name,
      price: product.price,
    });

  const quantityControl = (
    <div className="flex h-10 items-center justify-between rounded bg-[#F5F5F5] px-2 lg:h-[52px] lg:px-4">
      <button
        type="button"
        aria-label="Decrease quantity"
        className="flex h-full items-center"
        onClick={() => setQuantity((value) => Math.max(1, value - 1))}
      >
        <MinusIcon stroke="#141718" className="h-4 w-4 lg:h-5 lg:w-6" />
      </button>
      <span className="font-inter text-sm font-semibold text-[#141718] lg:text-base">
        {quantity}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        className="flex h-full items-center"
        onClick={() => setQuantity((value) => value + 1)}
      >
        <PlusIcon stroke="#141718" className="h-4 w-4 lg:h-5 lg:w-6" />
      </button>
    </div>
  );

  const wishlistButton = (
    <Button
      type="button"
      variant="ghost"
      width="full"
      aria-pressed={saved}
      className="flex h-10 items-center justify-center gap-2 rounded border border-[#141718] lg:h-[52px]"
      onClick={wishlist}
    >
      <WishlistIcon
        stroke={saved ? "#FF5F1F" : "#141718"}
        fill={saved ? "#FF5F1F" : "none"}
        className="h-4 w-4 lg:h-5 lg:w-5"
      />
      <span className="font-inter text-sm font-medium text-[#141718]">
        {saved ? "In wishlist" : "Wishlist"}
      </span>
    </Button>
  );

  const cartButton = (
    <Button
      type="button"
      width="full"
      fontSize="sm"
      className="h-10 rounded lg:h-[52px] lg:text-base"
      onClick={addToCart}
    >
      {added ? "Added to cart" : "Add to Cart"}
    </Button>
  );

  if (layout === "mobile") {
    return (
      <div className="space-y-4 border-b border-[#E8ECEF] py-6 lg:hidden">
        <div className="flex h-10 gap-2 lg:h-[52px]">
          <div className="h-full w-1/2 md:w-3/5">{quantityControl}</div>
          <div className="w-1/2 md:w-2/5">{wishlistButton}</div>
        </div>
        {cartButton}
      </div>
    );
  }

  return (
    <div className="hidden h-fit flex-col gap-8 rounded border border-[#E8ECEF] p-4 lg:flex">
      <div className="space-y-2">
        <p className="font-poppins font-semibold text-[#141718]">Set quantity</p>
        <div className="flex items-end justify-between">
          <p className="font-inter text-sm text-[#6C7275]">Subtotal</p>
          <div className="space-y-1 text-right">
            <p className="font-poppins text-xl font-semibold text-[#141718]">
              ₹{(product.price * quantity).toLocaleString("en-IN")}
            </p>
          </div>
        </div>
      </div>
      <div className="space-y-2">
        {quantityControl}
        {wishlistButton}
        {cartButton}
      </div>
    </div>
  );
}

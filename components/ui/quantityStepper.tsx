"use client";

import { ChevronsLeft, ChevronsRight, Minus, Plus } from "lucide-react";

import { useCartProductsStore } from "@/stores/zustand";
import { cn } from "@/lib/utils";

type QuantityStepperProps = {
  productId: number;
  productName: string;
  quantity: number;
  className?: string;
};

const STEP = 10;

export default function QuantityStepper({
  productId,
  productName,
  quantity,
  className,
}: QuantityStepperProps) {
  const setProductQuantity = useCartProductsStore(
    (state) => state.setProductQuantity,
  );
  const removeProduct = useCartProductsStore((state) => state.removeProduct);

  const changeBy = (amount: number) => {
    const next = quantity + amount;
    if (next < 1) {
      removeProduct(productId);
      return;
    }
    setProductQuantity(productId, next);
  };

  const buttonClass =
    "flex h-full min-w-0 flex-1 items-center justify-center text-[#0B3D91] transition-colors hover:bg-[#E8EEF8]";

  return (
    <div
      role="group"
      aria-label={`Quantity of ${productName}`}
      className={cn(
        "flex h-9 w-full items-stretch overflow-hidden rounded-lg border-2 border-[#0B3D91] bg-white",
        className,
      )}
    >
      <button
        type="button"
        aria-label={`Decrease ${productName} quantity by ${STEP}`}
        className={buttonClass}
        onClick={() => changeBy(-STEP)}
      >
        <ChevronsLeft className="h-4 w-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label={`Decrease ${productName} quantity`}
        className={buttonClass}
        onClick={() => changeBy(-1)}
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </button>
      <span
        aria-live="polite"
        className="flex min-w-6 flex-1 items-center justify-center font-inter text-sm font-semibold text-[#0B3D91] sm:text-base"
      >
        {quantity}
      </span>
      <button
        type="button"
        aria-label={`Increase ${productName} quantity`}
        className={buttonClass}
        onClick={() => changeBy(1)}
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label={`Increase ${productName} quantity by ${STEP}`}
        className={buttonClass}
        onClick={() => changeBy(STEP)}
      >
        <ChevronsRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

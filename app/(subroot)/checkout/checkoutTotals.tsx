"use client";

import { formatCurrency } from "@/lib/utils";
import { useCartProductsStore } from "@/stores/zustand";
import { useMounted } from "@/hooks/useMounted";

export default function CheckoutTotals() {
  const mounted = useMounted();
  const storedTotal = useCartProductsStore((state) => state.total);
  const total = mounted ? storedTotal : 0;

  return (
    <>
      <div className="flex items-center justify-between py-3">
        <p className="font-inter text-sm font-normal text-[#141718]">
          Subtotal
        </p>
        <p className="font-inter text-sm font-semibold text-[#141718]">
          {formatCurrency(total)}
        </p>
      </div>
      <div className="flex items-center justify-between py-3">
        <p className="font-poppins text-lg font-semibold text-[#141718]">
          Total
        </p>
        <p className="font-poppins text-lg font-semibold text-[#141718]">
          {formatCurrency(total)}
        </p>
      </div>
    </>
  );
}

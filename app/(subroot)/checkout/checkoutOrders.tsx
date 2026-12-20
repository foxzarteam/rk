"use client";

// package
import Image from "next/image";

// ui
import DeliveryOption from "@/app/(subroot)/checkout/deliveryOption";
import { formatCurrency } from "@/lib/utils";
import { useCartProductsStore, type CartProductItem } from "@/stores/zustand";
import { useMounted } from "@/hooks/useMounted";

const CheckoutOrders = () => {
  const mounted = useMounted();
  const storedOrders = useCartProductsStore((state) => state.products);
  const orders = mounted ? storedOrders : [];

  return (
    <div className="space-y-6 rounded-md border border-[#6C7275] p-6">
      <p className="font-poppins text-lg font-semibold text-[#141718]">
        Orders
      </p>

      <div>
        {mounted && orders.length === 0 && (
          <p className="font-inter text-sm text-[#6C7275]">
            Your cart is empty.
          </p>
        )}
        {orders.map((order) => (
          <OrderItem key={order.id} data={order} />
        ))}
      </div>
    </div>
  );
};

const OrderItem = ({ data }: { data: CartProductItem }) => {
  return (
    <div className="flex flex-col gap-4 border-b border-[#E8ECEF] py-3 first:pt-0 last:border-b-0 last:pb-0">
      <div className="flex items-center gap-4">
        <div className="h-[96px] min-w-[80px] bg-[#F3F5F7] md:h-[120px] md:min-w-[100px]">
          <Image
            src={data.image.src}
            alt={data.image.alt}
            width={231}
            height={308}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="w-full space-y-2">
          <div className="flex items-start justify-between gap-8">
            <p className="line-clamp-1 font-inter text-sm font-semibold text-[#141718] sm:line-clamp-2 md:w-2/3">
              {data.name}
            </p>
            <p className="hidden min-w-max font-inter text-sm font-semibold text-[#141718] sm:block">
              {data.quantity} x {formatCurrency(data.price)}
            </p>
          </div>

          <p className="font-inter text-sm font-semibold text-[#141718] sm:hidden">
            {data.quantity} x {formatCurrency(data.price)}
          </p>

          <p className="font-inter text-xs font-normal text-[#6C7275]">
            Pack: {data.color}
          </p>

          <div className="hidden sm:block">
            <DeliveryOption />
          </div>
        </div>
      </div>

      <div className="sm:hidden">
        <DeliveryOption />
      </div>
    </div>
  );
};

export default CheckoutOrders;

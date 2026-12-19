"use client";

// package
import Image from "next/image";

// ui
import DeliveryOption from "@/app/(subroot)/checkout/deliveryOption";

const orders = [
  {
    id: 1,
    image: {
      src: "/images/cement-1.jpg",
      alt: "OPC Cement 50kg Bag",
    },
    name: "OPC Cement 50kg Bag",
    quantity: 2,
    price: "₹380",
    color: "50 kg",
  },
  {
    id: 2,
    image: {
      src: "/images/paints-1.jpg",
      alt: "Interior Emulsion Paint 20L",
    },
    name: "Interior Emulsion Paint 20L",
    quantity: 1,
    price: "₹4,200",
    color: "White",
  },
  {
    id: 3,
    image: {
      src: "/images/tiles-1.jpg",
      alt: "Ceramic Floor Tiles 2x2 ft",
    },
    name: "Ceramic Floor Tiles 2x2 ft",
    quantity: 3,
    price: "₹980",
    color: "Glossy",
  },
];

const CheckoutOrders = () => {
  return (
    <div className="space-y-6 rounded-md border border-[#6C7275] p-6">
      <p className="font-poppins text-lg font-semibold text-[#141718]">
        Orders
      </p>

      <div>
        {orders.map((order) => (
          <OrderItem key={order.id} data={order} />
        ))}
      </div>
    </div>
  );
};

const OrderItem = ({ data }: { data: (typeof orders)[0] }) => {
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
              {data.quantity} x {data.price}
            </p>
          </div>

          <p className="font-inter text-sm font-semibold text-[#141718] sm:hidden">
            {data.quantity} x {data.price}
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

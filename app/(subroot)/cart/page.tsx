// package
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";

// layouts
import SectionLayout from "@/layouts/sectionLayout";

// ui
import Heading from "@/ui/head";
import Text from "@/ui/text";
import CartSummary from "@/app/(subroot)/cart/cartSummary";
import CartCoupon from "@/app/(subroot)/cart/cartCoupon";
import CartTable from "@/app/(subroot)/cart/cartTable";

export default function Page() {
  return (
    <>
      <section className="relative w-full overflow-hidden border-b-4 border-[#0B3D91]">
        <div className="relative min-h-[220px] w-full sm:h-[320px]">
          <Image
            src="/images/auth.jpg"
            alt="Hardware and paints stock at the store"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />

          <Link
            href="/shop"
            className="absolute left-4 top-4 z-10 inline-flex items-center gap-1 align-baseline sm:left-8 lg:hidden"
          >
            <ChevronLeft stroke="#ffffff" className="h-3 w-3" />
            <p className="font-inter text-sm font-medium text-white">back</p>
          </Link>

          <div className="relative z-10 flex h-full min-h-[220px] flex-col items-center justify-center gap-3 px-4 py-12 text-center sm:min-h-[320px]">
            <Heading as="h1" intent="shop-page" className="text-white">
              Cart
            </Heading>
            <Text className="max-w-[640px] text-white lg:text-lg">
              Review the products in your cart and send an enquiry for price,
              stock, and delivery.
            </Text>
          </div>
        </div>
      </section>

      <SectionLayout className="relative px-4 py-12 sm:px-8 sm:py-20">
        <div className="pb-10 lg:pb-14">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
            <p className="relative pr-4 font-inter text-sm font-medium text-[#141718] before:absolute before:right-0 before:content-['/']">
              <span className="mr-2 hidden h-6 w-6 items-center justify-center rounded-full bg-[#141718] font-inter text-xs text-white md:inline-flex">
                1
              </span>
              Shopping cart
            </p>
            <p className="relative line-clamp-1 pr-4 font-inter text-sm font-normal text-[#605F5F] before:absolute before:right-0 before:content-['/']">
              <span className="mr-2 hidden h-6 w-6 items-center justify-center rounded-full bg-[#605F5F] font-inter text-xs text-white md:inline-flex">
                2
              </span>
              Checkout details
            </p>
            <p className="relative line-clamp-1 pr-4 font-inter text-sm font-normal text-[#605F5F] before:absolute before:right-0 before:content-['/'] last:before:content-['']">
              <span className="mr-2 hidden h-6 w-6 items-center justify-center rounded-full bg-[#605F5F] font-inter text-xs text-white md:inline-flex">
                3
              </span>
              Order complete
            </p>
          </div>
        </div>

        <div className="grid gap-y-6 lg:grid-cols-[2fr_1fr] lg:gap-x-8 xl:gap-x-16">
          {/* Cart Table */}
          <CartTable />

          <div className="space-y-6">
            {/* Cart Coupon */}
            <CartCoupon />

            {/* Cart Summary */}
            <CartSummary />
          </div>
        </div>
      </SectionLayout>
    </>
  );
}

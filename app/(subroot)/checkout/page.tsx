// package
import Link from "next/link";
import { ChevronLeft, MapPin } from "lucide-react";

// layouts
import SectionLayout from "@/layouts/sectionLayout";

// ui
import { DiscountIcon } from "@/ui/assets/svg";
import PaymentMethod from "@/app/(subroot)/checkout/checkoutPaymentMethod";
import CheckoutOrders from "@/app/(subroot)/checkout/checkoutOrders";

export default function Page() {
  return (
    <SectionLayout className="relative px-4 py-12 sm:px-8 sm:py-20">
      <Link
        href="/cart"
        className="absolute left-4 top-4 inline-flex items-center gap-1 align-baseline sm:left-8 lg:hidden"
      >
        <ChevronLeft stroke="#605F5F" className="h-3 w-3" />
        <p className="font-inter text-sm font-medium text-[#605F5F]">back</p>
      </Link>

      <div className="space-y-6 pb-20 lg:space-y-10">
        <h1 className="text-center font-poppins text-[28px] font-medium text-[#141718] sm:text-[40px]">
          Check Out
        </h1>
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
          <p className="relative line-clamp-1 pr-4 font-inter text-sm font-medium text-[#0B3D91] before:absolute before:right-0 before:content-['/']">
            <span className="mr-2 hidden h-6 w-6 items-center justify-center rounded-full bg-[#0B3D91] font-inter text-xs text-white md:inline-flex">
              1
            </span>
            Shopping cart
          </p>
          <p className="relative pr-4 font-inter text-sm font-normal text-[#141718] before:absolute before:right-0 before:content-['/']">
            <span className="mr-2 hidden h-6 w-6 items-center justify-center rounded-full bg-[#141718] font-inter text-xs text-white md:inline-flex">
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
        <div className="space-y-6">
          <div className="space-y-6 rounded-md border border-[#6C7275] p-6">
            <p className="font-poppins text-lg font-semibold text-[#141718]">
              Shipping Address
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <MapPin stroke="#141718" className="h-4 w-4" />
                <p className="font-inter text-sm font-semibold text-[#141718]">
                  House
                </p>
              </div>

              <p className="font-inter text-sm font-normal text-[#6C7275]">
                Site delivery and shop pickup available. Call 8540943734 for
                the current store address.
              </p>

              <button className="h-10 rounded-md bg-[#0B3D91] px-6 font-inter text-sm font-medium text-white hover:bg-[#082F73]">
                Change Address
              </button>
            </div>
          </div>

          <CheckoutOrders />

          <PaymentMethod />
        </div>

        <div className="h-fit space-y-6">
          <div className="space-y-6 rounded-md border border-[#6C7275] p-6">
            <p className="font-poppins text-lg font-semibold text-[#141718]">
              Order Summary
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                className="h-10 w-full rounded-md border border-[#6C7275] px-4 font-inter text-sm font-normal text-[#141718] outline-none placeholder:text-[#6C7275] placeholder:opacity-100"
                placeholder="Coupon code"
              />
              <button className="h-10 w-full rounded-md bg-[#0B3D91] px-6 font-inter text-sm font-medium text-white hover:bg-[#082F73] sm:w-fit">
                Apply
              </button>
            </div>

            <div>
              <div className="flex justify-between border-b border-[#6C7275] py-3">
                <div className="flex items-center gap-2">
                  <DiscountIcon fill="#141718" className="h-6 w-6" />
                  <p className="line-clamp-1 font-inter text-sm font-normal text-[#141718]">
                    HARDWARE250
                  </p>
                </div>

                <p className="font-inter text-sm font-semibold text-[#0B3D91]">
                  -₹250 [Remove]
                </p>
              </div>

              <div className="flex items-center justify-between py-3">
                <p className="font-inter text-sm font-normal text-[#141718]">
                  Shipping
                </p>
                <p className="font-inter text-sm font-semibold text-[#141718]">
                  Free
                </p>
              </div>
              <div className="flex items-center justify-between py-3">
                <p className="font-inter text-sm font-normal text-[#141718]">
                  Subtotal
                </p>
                <p className="font-inter text-sm font-semibold text-[#141718]">
                  ₹7,900
                </p>
              </div>
              <div className="flex items-center justify-between py-3">
                <p className="font-poppins text-lg font-semibold text-[#141718]">
                  Total
                </p>
                <p className="font-poppins text-lg font-semibold text-[#141718]">
                  ₹7,900
                </p>
              </div>
            </div>
          </div>

          <button className="h-10 w-full rounded-md bg-[#0B3D91] px-10 font-inter text-sm font-medium text-white hover:bg-[#082F73] lg:h-[50px] lg:text-base">
            Place Order
          </button>
        </div>
      </div>
    </SectionLayout>
  );
}

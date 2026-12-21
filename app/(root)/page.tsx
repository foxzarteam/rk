// package
import Link from "next/link";
import Image from "next/image";

// layouts
import SectionLayout from "@/layouts/sectionLayout";

// ui
import Button from "@/ui/button";
import Heading from "@/ui/head";
import Text from "@/ui/text";
import CategorySlider from "@/ui/slider/categorySlider";
import HeroSlider from "@/ui/slider/heroSlider";
import ProductSearch from "@/ui/productSearch";
import OfferCountdown from "@/ui/offerCountdown";
import * as ProductCard from "@/ui/card/productCard";
import {
  CallIcon,
  DeliveryIcon,
  LockIcon,
  MoneyIcon,
} from "@/ui/assets/svg";

// data
import products from "@/data/product.json";
import { COMPANY_PHONE } from "@/lib/company";

export default function Home() {
  return (
    <>
      {/* Hero section */}
      <div className="bg-white px-4 py-3 md:hidden">
        <ProductSearch />
      </div>
      <HeroSlider />
      <h1 className="sr-only">Radhekrishna Hardware and Paints</h1>

      {/* Shop collection section */}
      <SectionLayout bg="bg-[#F3F5F7]">
        <div className="space-y-4 px-4 py-10 sm:space-y-8 sm:px-8 md:space-y-12">
          <Heading
            as="h2"
            intent="base-section"
            className="text-center md:text-left"
          >
            Shop by Category
          </Heading>

          <CategorySlider />
        </div>
      </SectionLayout>

      {/* Best seller section */}
      <SectionLayout>
        <div className="space-y-4 px-4 py-10 sm:space-y-8 sm:px-8 md:space-y-12">
          <Heading
            as="h2"
            intent="base-section"
            className="text-center md:text-left"
          >
            Best Seller
          </Heading>

          <div className="grid grid-cols-2 gap-x-2 gap-y-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-4 lg:gap-y-8">
            {products.slice(0, 10).map((product) => (
              <ProductCard.Root key={product.id} data={product}>
                <ProductCard.Thumbnail>
                  <ProductCard.ThumbnailBadge>
                    <ProductCard.SaveRibbon />
                    <ProductCard.WishlistButton />
                  </ProductCard.ThumbnailBadge>

                  <Link href={`/products/${product.id}`}>
                    <ProductCard.Image />
                  </Link>
                </ProductCard.Thumbnail>

                <Link href={`/products/${product.id}`}>
                  <ProductCard.Content>
                    <ProductCard.Ratings />
                    <ProductCard.Name />
                    <ProductCard.Price />
                  </ProductCard.Content>
                </Link>
                <ProductCard.AddToCart
                  width="full"
                  fontSize="sm"
                  className="px-3 py-2"
                >
                  Add to cart
                </ProductCard.AddToCart>
              </ProductCard.Root>
            ))}
          </div>

          <div className="flex justify-center">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded-lg bg-[#FFDE21] px-10 py-2.5 font-inter text-base font-medium text-[#141718] transition-colors duration-100 hover:bg-[#F2CE12]"
            >
              View All
            </Link>
          </div>
        </div>
      </SectionLayout>

      {/* Features section */}
      <SectionLayout>
        <div className="grid grid-cols-2 gap-x-2 gap-y-6 p-4 sm:p-8 md:grid-cols-4 lg:gap-6 lg:py-10">
          <div className="feature-card space-y-4 border-t-4 border-[#FFDE21] bg-[#0B3D91] px-4 py-8 text-white lg:px-8 lg:py-12">
            <DeliveryIcon stroke="currentColor" className="feature-card-icon relative z-[1] h-12 w-12" />
            <div className="relative z-[1] space-y-1 md:space-y-2">
              <Text
                size="sm"
                weight={600}
                family="poppins"
                className="text-inherit lg:text-xl"
              >
                Free Shipping
              </Text>
              <Text size="sm" className="text-inherit">
                Order above ₹2,000
              </Text>
            </div>
          </div>
          <div className="feature-card space-y-4 border-t-4 border-[#FFDE21] bg-[#0B3D91] px-4 py-8 text-white lg:px-8 lg:py-12">
            <MoneyIcon stroke="currentColor" className="feature-card-icon relative z-[1] h-12 w-12" />
            <div className="relative z-[1] space-y-1 md:space-y-2">
              <Text
                size="sm"
                weight={600}
                family="poppins"
                className="text-inherit lg:text-xl"
              >
                Quality Product
              </Text>
              <Text size="sm" className="text-inherit">
                Reliable quality for every project
              </Text>
            </div>
          </div>
          <div className="feature-card space-y-4 border-t-4 border-[#FFDE21] bg-[#0B3D91] px-4 py-8 text-white lg:px-8 lg:py-12">
            <LockIcon stroke="currentColor" className="feature-card-icon relative z-[1] h-12 w-12" />
            <div className="relative z-[1] space-y-1 md:space-y-2">
              <Text
                size="sm"
                weight={600}
                family="poppins"
                className="text-inherit lg:text-xl"
              >
                Trusted
              </Text>
              <Text size="sm" className="whitespace-nowrap text-[10px] text-inherit min-[390px]:text-sm md:text-xs lg:text-sm">
                Trusted by customers
              </Text>
            </div>
          </div>
          <div className="feature-card space-y-4 border-t-4 border-[#FFDE21] bg-[#0B3D91] px-4 py-8 text-white lg:px-8 lg:py-12">
            <CallIcon stroke="currentColor" className="feature-card-icon relative z-[1] h-12 w-12" />
            <div className="relative z-[1] space-y-1 md:space-y-2">
              <Text
                size="sm"
                weight={600}
                family="poppins"
                className="text-inherit lg:text-xl"
              >
                24/7 Support
              </Text>
              <Text size="sm" className="text-inherit">
                <Link href={`tel:${COMPANY_PHONE}`} className="text-inherit hover:underline">
                  Call {COMPANY_PHONE}
                </Link>
              </Text>
            </div>
          </div>
        </div>
      </SectionLayout>

      {/* Promotion section */}
      <div className="relative grid overflow-hidden lg:grid-cols-2">
        <div className="relative aspect-[3/2] w-full bg-white">
          <Image
            src="/images/promo.webp"
            alt="All types of hardware products"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="scale-90 object-contain"
          />
        </div>

        <div className="order-1 flex w-full items-center bg-[#FFDE21] lg:absolute lg:inset-y-0 lg:right-0 lg:order-2 lg:w-1/2 lg:overflow-hidden">
          <div className="w-full max-w-[720px] space-y-6 p-4 sm:p-8 lg:space-y-3 lg:p-5 xl:space-y-4 xl:p-8">
            <div className="space-y-4 lg:space-y-2">
              <Text
                weight={700}
                transform="uppercase"
                color="blue"
                className="lg:text-sm"
              >
                radhekrisna
              </Text>
              <Heading
                as="h2"
                intent="base-section"
                className="lg:text-[26px] lg:leading-tight xl:text-[34px]"
              >
                Site supply deals this week
              </Heading>
              <Text size="sm">
                Cement, steel, paints, and tiles ready for home and construction orders.
              </Text>
            </div>
            <div className="space-y-3 lg:space-y-2">
              <Text className="lg:text-sm">Offer expires in:</Text>
              <OfferCountdown />
            </div>
            <div className="pt-4 sm:pt-5">
              <Link href="/shop" className="inline-block">
                <Button fontSize="sm" className="py-1.5 md:text-base lg:py-1 lg:text-sm xl:text-base">
                  Shop now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

    </>
  );
}

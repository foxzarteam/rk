// package
import Link from "next/link";
import Image from "next/image";

// layouts
import SectionLayout from "@/layouts/sectionLayout";

// ui
import Button from "@/ui/button";
import Heading from "@/ui/head";
import Text from "@/ui/text";
import CatalogSlider from "@/ui/slider/catalogSlider";
import OfferCountdown from "@/ui/offerCountdown";
import * as ProductCard from "@/ui/card/productCard";
import {
  ArrowRightIcon,
  CallIcon,
  DeliveryIcon,
  LockIcon,
  MoneyIcon,
} from "@/ui/assets/svg";

// data
import products from "@/data/product.json";
import { categories } from "@/lib/categories";
import { COMPANY_ADDRESS, COMPANY_NAME, COMPANY_PHONE } from "@/lib/company";

export default function Home() {
  return (
    <>
      {/* Hero section */}
      <SectionLayout
        bg="bg-[#FFDE21]"
        className="flex flex-col items-center justify-between lg:grid lg:grid-cols-2 lg:pt-8"
      >
        {/* Text content */}
        <div className="flex w-full flex-col items-center gap-4 p-4 sm:max-w-[600px] sm:p-8 md:max-w-[600px] md:py-16 lg:order-2 lg:max-w-none lg:items-start lg:p-0">
          <div className="w-full min-w-0 space-y-2 text-center lg:text-left">
            <Heading as="h1" intent="hero-section">
              Build with{" "}
              <span className="underline decoration-[#0B3D91] decoration-4 underline-offset-4">
                quality
              </span>{" "}
              hardware and paints.
            </Heading>
            <Text className="md:text-lg lg:text-xl">
              Cement, steel, paints, electricals, and tiles for every construction job.
            </Text>
          </div>
          <Link href="/shop">
            <Button fontSize="sm" className="px-14 py-3 md:text-lg">
              Shopping Now
            </Button>
          </Link>
        </div>

        {/* Image content */}
        <div className="flex w-full items-end justify-center lg:order-1">
          <Image
            src="/images/hero.jpg"
            width={1114}
            height={1412}
            alt="Hardware store tools and supplies"
            priority
            sizes="(max-width: 640px) 280px, (max-width: 1024px) 340px, 420px"
            className="h-auto w-full max-w-[280px] object-contain sm:max-w-[340px] lg:max-w-[420px]"
          />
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

          <div className="grid grid-cols-2 gap-x-2 gap-y-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-4 lg:gap-y-8">
            {products.slice(0, 8).map((product) => (
              <ProductCard.Root key={product.id} data={product}>
                <ProductCard.Thumbnail>
                  <ProductCard.ThumbnailBadge>
                    <ProductCard.Badge>new</ProductCard.Badge>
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
              className="inline-flex items-center justify-center rounded-lg bg-[#0B3D91] px-10 py-2.5 font-inter text-base font-medium text-white transition-colors duration-100 hover:bg-[#082F73]"
            >
              View All
            </Link>
          </div>
        </div>
      </SectionLayout>

      {/* Shop collection section */}
      <SectionLayout>
        <div className="space-y-4 px-4 py-10 sm:space-y-8 sm:px-8 md:space-y-12">
          <Heading
            as="h2"
            intent="base-section"
            className="text-center md:text-left"
          >
            Shop by Category
          </Heading>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/shop?category=${category.slug}`}
                className="group relative min-h-[220px] overflow-hidden rounded-lg bg-[#F3F5F7]"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 space-y-1 p-4 text-white">
                  <Heading
                    as="h3"
                    intent="collection-card"
                    className="text-[11px] text-white sm:text-[14px] md:text-[17px]"
                  >
                    {category.name}
                  </Heading>
                  <span className="flex w-fit items-center gap-1 border-b border-white text-sm">
                    Shop now{" "}
                    <ArrowRightIcon stroke="#ffffff" className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </SectionLayout>

      {/* Welcome section */}
      <div className="relative grid overflow-hidden lg:grid-cols-2">
        <div className="flex w-full items-center bg-[#FFDE21] lg:absolute lg:inset-y-0 lg:left-0 lg:w-1/2 lg:overflow-hidden">
          <div className="w-full max-w-[720px] space-y-6 p-4 sm:p-8 lg:space-y-3 lg:p-5 xl:space-y-4 xl:p-8">
            <div className="space-y-4 lg:space-y-2">
              <Text
                weight={700}
                transform="uppercase"
                color="blue"
                className="lg:text-sm"
              >
                Welcome to Radhekrishna
              </Text>
              <Heading
                as="h2"
                intent="base-section"
                className="lg:text-[26px] lg:leading-tight xl:text-[34px]"
              >
                Your trusted hardware &amp; construction partner
              </Heading>
              <Text size="sm">
                Discover quality hardware, premium paints and reliable construction materials at the right prices. Everything you need to build, repair and transform your spaces — all under one roof.
              </Text>
            </div>
            <Link href="/shop">
              <Button fontSize="sm" className="py-1.5 md:text-base lg:py-1 lg:text-sm xl:text-base">
                Shop now
              </Button>
            </Link>
          </div>
        </div>

        <div
          className="relative w-full lg:col-start-2"
          style={{ aspectRatio: "1600 / 852" }}
        >
          <Image
            src="/images/truck.png"
            alt="Radhekrishna delivery truck loaded with cement, paints, tiles, pipes, and cables"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* Product section */}
      <SectionLayout>
        <div className="space-y-6 p-4 sm:space-y-10 sm:p-8 lg:pb-24">
          <Heading
            as="h2"
            intent="base-section"
            className="text-center md:text-left"
          >
            New Arrivals
          </Heading>

          {/* catalog product slider */}
          <CatalogSlider />
        </div>
      </SectionLayout>

      {/* Promotion section */}
      <div className="relative grid overflow-hidden lg:grid-cols-2">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src="/images/promo.jpg"
            alt="Radhekrishna Hardware and Paints storefront"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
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
                promotion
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
            <Link href="/shop">
              <Button fontSize="sm" className="py-1.5 md:text-base lg:py-1 lg:text-sm xl:text-base">
                Shop now
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Features section */}
      <SectionLayout>
        <div className="grid grid-cols-2 gap-x-2 gap-y-6 p-4 sm:p-8 md:grid-cols-4 lg:gap-6 lg:py-10">
          <div className="space-y-4 border-t-4 border-[#0B3D91] bg-[#F3F5F7] px-4 py-8 lg:px-8 lg:py-12">
            <DeliveryIcon className="h-12 w-12" />
            <div className="space-y-1 md:space-y-2">
              <Text
                size="sm"
                weight={600}
                family="poppins"
                color="black/800"
                className="lg:text-xl"
              >
                Free Shipping
              </Text>
              <Text size="sm" color="gray">
                Order above ₹2,000
              </Text>
            </div>
          </div>
          <div className="space-y-4 border-t-4 border-[#0B3D91] bg-[#F3F5F7] px-4 py-8 lg:px-8 lg:py-12">
            <MoneyIcon className="h-12 w-12" />
            <div className="space-y-1 md:space-y-2">
              <Text
                size="sm"
                weight={600}
                family="poppins"
                color="black/800"
                className="lg:text-xl"
              >
                Money-back
              </Text>
              <Text size="sm" color="gray">
                30 days guarantee
              </Text>
            </div>
          </div>
          <div className="space-y-4 border-t-4 border-[#0B3D91] bg-[#F3F5F7] px-4 py-8 lg:px-8 lg:py-12">
            <LockIcon className="h-12 w-12" />
            <div className="space-y-1 md:space-y-2">
              <Text
                size="sm"
                weight={600}
                family="poppins"
                color="black/800"
                className="lg:text-xl"
              >
                Secure Payments
              </Text>
              <Text size="sm" color="gray">
                Safe in-store and online payments
              </Text>
            </div>
          </div>
          <div className="space-y-4 border-t-4 border-[#0B3D91] bg-[#F3F5F7] px-4 py-8 lg:px-8 lg:py-12">
            <CallIcon className="h-12 w-12" />
            <div className="space-y-1 md:space-y-2">
              <Text
                size="sm"
                weight={600}
                family="poppins"
                color="black/800"
                className="lg:text-xl"
              >
                24/7 Support
              </Text>
              <Text size="sm" color="gray">
                <Link href={`tel:${COMPANY_PHONE}`} className="hover:underline">
                  Call {COMPANY_PHONE}
                </Link>
              </Text>
            </div>
          </div>
        </div>
      </SectionLayout>

      {/* Newsfeed section */}
      <SectionLayout bg="bg-[#0B3D91]">
        <div className="space-y-10 px-4 py-10 sm:px-8">
          <div className="space-y-4 text-center">
            <Text weight={700} transform="uppercase" color="white/800">
              newsfeed
            </Text>
            <Heading as="h2" intent="base-section" className="text-white">
              From the store
            </Heading>
            <Text size="sm" color="white">
              Construction materials, paints, and hardware for local projects
            </Text>
            <Text size="xl" weight={500} family="poppins" color="white/800">
              {COMPANY_NAME}
            </Text>
            <Text size="sm" color="white">{COMPANY_ADDRESS}</Text>
          </div>
        </div>
      </SectionLayout>
    </>
  );
}

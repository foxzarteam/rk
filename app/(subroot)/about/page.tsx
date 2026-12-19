import Link from "next/link";
import Image from "next/image";

import SectionLayout from "@/layouts/sectionLayout";
import Heading from "@/ui/head";
import Text from "@/ui/text";
import Button from "@/ui/button";
import { categories } from "@/lib/categories";
import { COMPANY_NAME, COMPANY_PHONE } from "@/lib/company";

export default function Page() {
  return (
    <SectionLayout>
      <div className="px-4 py-10 sm:px-8 lg:py-16">
        <div className="relative mb-10 overflow-hidden rounded-lg border-b-4 border-[#0B3D91]">
          <div className="relative min-h-[220px] sm:h-[320px]">
            <Image
              src="/images/auth.jpg"
              alt="Hardware and paints stock at the store"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
            <div className="relative z-10 flex h-full min-h-[220px] flex-col items-center justify-center gap-3 px-4 py-12 text-center sm:min-h-[320px]">
              <Heading as="h1" intent="shop-page" className="text-white">
                About Us
              </Heading>
              <Text className="max-w-[640px] text-white lg:text-lg">
                {COMPANY_NAME} supplies cement, steel, paints, electricals, and
                tiles for homes, shops, and construction sites.
              </Text>
            </div>
          </div>
        </div>

        <div className="mx-auto grid max-w-[1100px] gap-10 lg:grid-cols-2 lg:items-center">
          <div className="space-y-4">
            <Heading as="h2" intent="base-section">
              Local hardware and paints store
            </Heading>
            <Text>
              We help customers pick the right material for foundations,
              plaster, painting, wiring, and flooring. Visit the store or call
              for stock, pack sizes, and site delivery support.
            </Text>
            <Text>
              From a single cement bag to bulk steel and paint orders, the team
              keeps everyday construction supplies ready for local projects.
            </Text>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/shop">
                <Button fontSize="sm" className="px-8 py-2.5">
                  Shop products
                </Button>
              </Link>
              <Link href={`tel:${COMPANY_PHONE}`}>
                <Button variant="ghost" fontSize="sm" className="border-[#141718] px-8 py-2.5">
                  Call {COMPANY_PHONE}
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative h-[240px] overflow-hidden rounded-lg sm:h-[320px]">
            <Image
              src="/images/promo.jpg"
              alt="Indian construction workers on a building site"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-[1100px] space-y-6">
          <Heading as="h2" intent="base-section" className="text-center">
            What we stock
          </Heading>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/shop?category=${category.slug}`}
                className="overflow-hidden rounded-lg border border-[#E8ECEF] border-t-4 border-t-[#0B3D91] bg-white"
              >
                <div className="relative h-36">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 20vw"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-1 p-4">
                  <p className="font-poppins text-base font-medium text-[#141718]">
                    {category.name}
                  </p>
                  <Text size="sm">{category.blurb}</Text>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}

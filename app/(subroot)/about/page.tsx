import Link from "next/link";
import Image from "next/image";

import SectionLayout from "@/layouts/sectionLayout";
import Heading from "@/ui/head";
import Text from "@/ui/text";
import Button from "@/ui/button";
import { categories } from "@/lib/categories";
import { COMPANY_PHONE } from "@/lib/company";

export default function Page() {
  return (
    <>
      <section className="relative w-full overflow-hidden border-b-4 border-[#0B3D91]">
        <div className="relative h-[154px] w-full bg-white sm:h-[224px]">
          <Image
            src="/images/promo.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            aria-hidden="true"
            className="scale-110 object-cover blur-md"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
            <Heading as="h1" intent="shop-page" className="text-white">
              About Us
            </Heading>
          </div>
        </div>
      </section>

      <SectionLayout>
        <div className="px-4 py-10 sm:px-8 lg:py-16">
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

          <div className="relative aspect-[3/2] overflow-hidden rounded-lg bg-white">
            <Image
              src="/images/promo.webp"
              alt="All types of hardware products"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain"
            />
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-[1100px] space-y-6">
          <Heading as="h2" intent="base-section" className="text-center">
            What we stock
          </Heading>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/shop?category=${category.slug}`}
                className="overflow-hidden rounded-lg border border-[#E8ECEF] border-t-4 border-t-[#0B3D91] bg-white"
              >
                <div className="relative aspect-square">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="scale-[0.8] object-contain"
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
    </>
  );
}

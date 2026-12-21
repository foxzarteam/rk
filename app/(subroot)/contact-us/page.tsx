import Image from "next/image";
import Link from "next/link";

import SectionLayout from "@/layouts/sectionLayout";
import Heading from "@/ui/head";
import Text from "@/ui/text";
import ContactForm from "@/app/(subroot)/contact-us/contactForm";
import {
  COMPANY_ADDRESS,
  COMPANY_MAP_URL,
  COMPANY_NAME,
  COMPANY_PHONE,
} from "@/lib/company";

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
              Contact Us
            </Heading>
          </div>
        </div>
      </section>

      <SectionLayout>
        <div className="px-4 py-12 sm:px-8 lg:py-16">
          <div className="mx-auto max-w-[720px]">
            <ContactForm />
          </div>
        </div>
      </SectionLayout>

      <SectionLayout bg="bg-[#0B3D91]">
        <div className="space-y-10 px-4 py-10 sm:px-8">
          <div className="space-y-4 text-center">
            <Text weight={700} transform="uppercase" color="white/800">
              newsfeed
            </Text>
            <Heading as="h2" intent="base-section" className="text-white">
              From the store
            </Heading>
            <Text size="xl" weight={500} family="poppins" color="white/800">
              {COMPANY_NAME}
            </Text>
            <Text size="sm" color="white">
              <Link href={`tel:${COMPANY_PHONE}`} className="hover:underline">
                {COMPANY_PHONE}
              </Link>
            </Text>
            <Text size="sm" color="white">
              <Link
                href={COMPANY_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {COMPANY_ADDRESS}
              </Link>
            </Text>
          </div>
        </div>
      </SectionLayout>
    </>
  );
}

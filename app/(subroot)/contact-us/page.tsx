import Link from "next/link";

import SectionLayout from "@/layouts/sectionLayout";
import Heading from "@/ui/head";
import Text from "@/ui/text";
import Logo from "@/ui/assets/logo";
import ContactForm from "@/app/(subroot)/contact-us/contactForm";
import { COMPANY_ADDRESS, COMPANY_MAP_URL, COMPANY_PHONE } from "@/lib/company";

export default function Page() {
  return (
    <SectionLayout>
      <div className="px-4 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-[720px] space-y-8">
          <div className="space-y-3 text-center">
            <Logo variant="contact" />
            <Heading as="h1" intent="shop-page">
              Contact Us
            </Heading>
            <Text>
              Have a question about an order or a product? Send us a message
              or call{" "}
              <Link href={`tel:${COMPANY_PHONE}`} className="border-b-2 border-[#0B3D91] font-semibold text-[#141718]">
                {COMPANY_PHONE}
              </Link>
              .
            </Text>
            <Text>
              Shop address:{" "}
              <Link
                href={COMPANY_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b-2 border-[#0B3D91] font-semibold text-[#141718]"
              >
                {COMPANY_ADDRESS}
              </Link>
            </Text>
          </div>

          <ContactForm />
        </div>
      </div>
    </SectionLayout>
  );
}

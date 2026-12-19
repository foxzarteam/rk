import Link from "next/link";
import Image from "next/image";

import SectionLayout from "@/layouts/sectionLayout";
import Heading from "@/ui/head";
import Text from "@/ui/text";
import { COMPANY_NAME } from "@/lib/company";

const posts = [
  {
    title: "How to choose cement for construction",
    excerpt: "OPC and PPC cement both have a place. Pick the right bag for slabs, plaster, and masonry.",
    image: "/images/cement-2.jpg",
    alt: "Stacked cement bags",
    href: "/shop?category=cement",
  },
  {
    title: "Interior vs exterior paint",
    excerpt: "Use emulsion indoors and weatherproof paint outside so walls stay clean for longer.",
    image: "/images/paints-1.jpg",
    alt: "Paint cans and brushes",
    href: "/shop?category=paints",
  },
  {
    title: "Tile buying tips for floors and walls",
    excerpt: "Check size, finish, and coverage before you order tiles for kitchens and bathrooms.",
    image: "/images/tiles-1.jpg",
    alt: "Patterned floor tiles",
    href: "/shop?category=tiles",
  },
];

export default function Page() {
  return (
    <SectionLayout>
      <div className="px-4 py-12 sm:px-8 lg:py-16">
        <div className="space-y-3 text-center">
          <Heading as="h1" intent="shop-page">
            Blog
          </Heading>
          <Text>News, guides, and product tips from {COMPANY_NAME}.</Text>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.title}
              className="overflow-hidden rounded-md border border-[#E8ECEF] border-t-4 border-t-[#0B3D91]"
            >
              <div className="relative h-44 w-full">
                <Image
                  src={post.image}
                  alt={post.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="space-y-3 p-6">
                <h2 className="font-poppins text-xl font-medium text-[#141718]">
                  {post.title}
                </h2>
                <Text size="sm">{post.excerpt}</Text>
                <Link
                  href={post.href}
                  className="inline-block font-inter text-sm font-semibold text-[#141718] underline"
                >
                  Shop now
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SectionLayout>
  );
}

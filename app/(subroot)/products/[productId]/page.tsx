// package
import { notFound } from "next/navigation";
// layouts
import SectionLayout from "@/layouts/sectionLayout";

// lib
import { formatCurrency } from "@/lib/utils";

// ui
import { StarIcon } from "@/ui/assets/svg";
import ProductSlider from "@/ui/slider/productSlider";
import ProductPurchase from "@/app/(subroot)/products/productPurchase";
import ProductTab from "@/app/(subroot)/products/productTab";
import ProductVariant from "@/app/(subroot)/products/productVariant";
import ProductRecommendation from "@/app/(subroot)/products/productRecommendation";
import { Product } from "@/types/product";
import { getAllProducts, getProductById } from "@/lib/getProduct";

export function generateStaticParams() {
  return getAllProducts().map((product) => ({
    productId: String(product.id),
  }));
}

export default async function Page({
  params,
}: {
  params: { productId: string };
}) {
  const product = getProductById(params.productId) as Product | undefined;

  if (!product) return notFound();

  return (
    <SectionLayout>
      <div className="mx-auto space-y-6 p-4 sm:p-8 lg:space-y-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)_250px] lg:gap-6 xl:grid-cols-[minmax(0,400px)_1fr_280px] xl:gap-8">
          <div className="relative h-full w-full">
            <ProductSlider images={product.images} />
          </div>

          <div className="mx-auto w-full min-w-0 max-w-[420px] md:max-w-[520px] lg:max-w-none">
            <div className="space-y-4 border-b border-[#E8ECEF] pb-6">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1">
                  <StarIcon className="h-4 w-4" />
                  <StarIcon className="h-4 w-4" />
                  <StarIcon className="h-4 w-4" />
                  <StarIcon className="h-4 w-4" />
                  <StarIcon className="h-4 w-4" />
                </div>

                <span className="font-inter text-xs font-normal text-[#141718]">
                  {product.tabs.reviews.length} Reviews
                </span>
              </div>

              <h1 className="break-words font-poppins text-[22px] font-medium text-[#141718] sm:text-[26px] lg:text-[30px]">
                {product.name}
              </h1>

              <p className="font-inter text-base font-normal text-[#6C7275]">
                {product.description}
              </p>

              <p className="font-poppins text-[28px] font-medium text-[#141718]">
                <span className="align-middle">
                  {formatCurrency(product.price)}
                </span>
                <span className="ml-3 align-middle text-xl text-[#6C7275] line-through decoration-2">
                  {formatCurrency(Math.round(product.price * 1.4))}
                </span>
              </p>
            </div>

            <div className="grid grid-cols-2 items-start gap-4 py-6 sm:gap-8">
              <div className="min-w-0 space-y-2">
                <p className="whitespace-nowrap font-inter text-base font-semibold text-[#6C7275]">
                  Pack / Size
                </p>
                <p className="font-inter text-xl font-normal text-[#141718]">
                  {product.variants[0]?.name}
                </p>
              </div>

              <ProductVariant variants={product.variants} />
            </div>

            <ProductPurchase
              layout="mobile"
              product={{
                id: Number(product.id),
                name: product.name,
                price: product.price,
                image: {
                  src: `/images/${product.images[0]}`,
                  alt: product.name,
                },
                pack: product.variants[0]?.name ?? "Standard",
              }}
            />

            <div className="space-y-2 pt-6">
              <div className="grid grid-cols-[100px_1fr] font-inter text-xs lg:grid-cols-[140px_1fr] lg:text-sm">
                <span className="text-[#6C7275]">SKU</span>
                <span className="text-[#141718]">KP-{product.id}</span>
              </div>
              <div className="grid grid-cols-[100px_1fr] font-inter text-xs lg:grid-cols-[140px_1fr] lg:text-sm">
                <span className="text-[#6C7275]">CATEGORY</span>
                <span className="text-[#141718]">
                  {product.categories.map((category) => (
                    <span
                      key={category}
                      className="after:ml-0.5 after:mr-1 after:content-[','] last:after:mx-0 last:after:content-['']"
                    >
                      {category}
                    </span>
                  ))}
                </span>
              </div>
            </div>
          </div>

          <ProductPurchase
            layout="desktop"
            product={{
              id: Number(product.id),
              name: product.name,
              price: product.price,
              image: {
                src: `/images/${product.images[0]}`,
                alt: product.name,
              },
              pack: product.variants[0]?.name ?? "Standard",
            }}
          />
        </div>

        <ProductTab tabs={product.tabs} />
        <ProductRecommendation />
      </div>
    </SectionLayout>
  );
}

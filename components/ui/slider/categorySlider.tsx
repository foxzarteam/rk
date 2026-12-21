import Image from "next/image";
import Link from "next/link";

import { categories } from "@/lib/categories";

export default function CategorySlider() {
  return (
    <div className="grid grid-cols-3 items-start gap-x-2 gap-y-4 sm:grid-cols-5 sm:gap-x-4 sm:gap-y-6 lg:gap-x-6">
      {categories.map((category) => (
        <Link
          key={category.slug}
          href={`/shop?category=${category.slug}`}
          className="group flex min-w-0 flex-col items-center gap-2"
        >
          <div className="category-animated-border aspect-square w-full rounded-xl">
            <div className="relative h-full w-full overflow-hidden rounded-[10px] bg-white">
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="(max-width: 639px) 33vw, 20vw"
                className="scale-[0.8] object-contain transition-transform duration-300 group-hover:scale-[0.85]"
              />
            </div>
          </div>
          <span className="text-center font-poppins text-[10px] font-medium leading-tight text-[#141718] sm:text-sm md:text-base">
            {category.name}
          </span>
        </Link>
      ))}
    </div>
  );
}

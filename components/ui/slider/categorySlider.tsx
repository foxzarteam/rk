"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useKeenSlider } from "keen-slider/react";

import Heading from "@/ui/head";
import { ArrowRightIcon } from "@/ui/assets/svg";
import { categories } from "@/lib/categories";

import "keen-slider/keen-slider.min.css";

// Repeat the categories so the looping slider has enough slides to show four at a time.
const slides = [...categories, ...categories];

export default function CategorySlider() {
  const [loaded, setLoaded] = useState(false);
  const [paused, setPaused] = useState(false);
  const [slideRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    initial: 0,
    loop: true,
    defaultAnimation: {
      duration: 1200,
    },
    created() {
      setLoaded(true);
    },
    slides: {
      spacing: 8,
      perView: 4,
    },
    mode: "snap",
    breakpoints: {
      "(min-width: 640px)": {
        slides: {
          spacing: 16,
          perView: 4,
        },
      },
    },
    renderMode: "performance",
  });

  useEffect(() => {
    const slider = instanceRef.current;
    if (!loaded || !slider || paused) return;

    const intervalId = window.setInterval(() => {
      slider.next();
    }, 2800);

    return () => window.clearInterval(intervalId);
  }, [loaded, paused, instanceRef]);

  return (
    <div
      className="relative w-full overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {loaded && instanceRef.current && (
        <>
          <button
            type="button"
            onClick={() => instanceRef.current?.prev()}
            className="absolute left-2 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow sm:flex sm:h-10 sm:w-10"
            aria-label="Previous categories"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>
          <button
            type="button"
            onClick={() => instanceRef.current?.next()}
            className="absolute right-2 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow sm:flex sm:h-10 sm:w-10"
            aria-label="Next categories"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>
        </>
      )}

      <div ref={slideRef} className="keen-slider category-slider">
        {slides.map((category, index) => (
          <div
            key={`${category.slug}-${index}`}
            className="keen-slider__slide"
            aria-hidden={index >= categories.length ? true : undefined}
          >
            <Link
              href={`/shop?category=${category.slug}`}
              tabIndex={index >= categories.length ? -1 : undefined}
              className="group relative block min-h-[180px] overflow-hidden rounded-lg bg-[#F3F5F7] sm:min-h-[220px]"
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="25vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 space-y-1 p-1.5 text-white sm:p-4">
                <Heading
                  as="h3"
                  intent="collection-card"
                  className="text-[10px] leading-tight text-white sm:text-[14px] md:text-[17px]"
                >
                  {category.name}
                </Heading>
                <span className="flex w-fit items-center gap-0.5 whitespace-nowrap border-b border-white text-[10px] sm:gap-1 sm:text-sm">
                  Shop now{" "}
                  <ArrowRightIcon stroke="#ffffff" className="h-3 w-3 sm:h-4 sm:w-4" />
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

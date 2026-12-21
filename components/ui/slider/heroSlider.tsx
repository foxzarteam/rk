"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  { src: "/images/h1.webp", alt: "Radhekrishna Hardware & Construction delivery truck" },
  { src: "/images/h2.webp", alt: "Radhekrishna Hardware & Construction" },
];

// Track order: h2, h1, h2, h1. Moving the track to the right shows the previous item.
const track = [slides[1], slides[0], slides[1], slides[0]];

const AUTOPLAY_MS = 4500;
const TRANSITION_MS = 900;

export default function HeroSlider() {
  const [index, setIndex] = useState(1);
  const [animate, setAnimate] = useState(true);

  // Automatic movement goes from left to right.
  useEffect(() => {
    const timer = window.setInterval(() => {
      setAnimate(true);
      setIndex((current) => {
        if (current === 1) return 0;
        if (current === 2) return 1;
        return current;
      });
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, []);

  // Jump from a cloned edge slide to the matching slide in the middle, without animation.
  useEffect(() => {
    if (index !== 0 && index !== 3) return;
    const timer = window.setTimeout(() => {
      setAnimate(false);
      setIndex(index === 0 ? 2 : 1);
    }, TRANSITION_MS);
    return () => window.clearTimeout(timer);
  }, [index]);

  useEffect(() => {
    if (animate || (index !== 1 && index !== 2)) return;
    const frame = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setAnimate(true));
    });
    return () => window.cancelAnimationFrame(frame);
  }, [animate, index]);

  return (
    <section
      aria-label="Homepage banners"
      aria-roledescription="carousel"
      className="relative w-full overflow-hidden bg-[#0866FF]"
    >
      <div
        className="flex w-[400%]"
        style={{
          transform: `translateX(-${index * 25}%)`,
          transition: animate ? `transform ${TRANSITION_MS}ms ease-in-out` : "none",
        }}
      >
        {track.map((slide, position) => (
          <div
            key={`${slide.src}-${position}`}
            className="relative aspect-[1621/608] w-1/4 shrink-0"
            aria-hidden={position !== index}
          >
            <Image
              src={slide.src}
              alt={position === index ? slide.alt : ""}
              fill
              priority={position === 1}
              unoptimized
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

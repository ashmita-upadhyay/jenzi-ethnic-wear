"use client";

import Image from "next/image";
import {
  Heart,
  ArrowRight,
  Play,
  Mouse,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#f5e8dc] text-[#38231e] md:min-h-screen">

      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/bridal-hero.png"
          alt="BrideOne Bridal Collection"
          fill
          priority
          quality={100}
          sizes="100vw"
          className="object-cover object-[72%_center] sm:object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#f6e9df]/40 via-[#f6e9df]/10 to-transparent" />

        {/* Mobile readability overlay across text area without hiding the lehenga */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#f5e8dc]/90 via-[#f5e8dc]/55 to-transparent md:hidden" />
      </div>

      {/* Hero content */}
      <div className="relative z-10 flex min-h-[100svh] items-center px-4 sm:px-8 md:min-h-screen md:px-12 lg:px-16">

        <div className="w-full max-w-[650px] pb-14 pt-20 sm:pb-24 sm:pt-28 md:pb-28 md:pl-10 md:pt-12">

          {/* Label */}
          <div className="mb-4 flex items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8b5849] sm:mb-7 sm:gap-3 sm:text-xs sm:tracking-[0.25em]">
            <span className="h-px w-7 bg-[#8b5849] sm:w-12" />
            Modern • Traditional • You
          </div>

          {/* Heading */}
          <h1 className="font-serif text-[40px] leading-[1.06] tracking-tight sm:text-6xl md:text-7xl lg:text-[82px]">
            Redefine Your
            <span className="mt-1 block italic text-[#851b3c]">
              Wedding Look
            </span>
          </h1>

          {/* Description */}
          <p className="mt-4 max-w-[300px] font-serif text-[15px] leading-6 text-[#573f36] sm:mt-8 sm:max-w-[400px] sm:text-lg sm:leading-8 md:text-xl">
            Timeless ethnic wear for your most beautiful moments —
            with <span className="italic text-[#851b3c]">a modern touch.</span>
          </p>

          {/* Buttons */}
          <div className="mt-6 flex flex-nowrap items-center gap-3 sm:mt-9 sm:flex-wrap sm:gap-6">

            <a
              href="#collections"
              className="group flex shrink-0 items-center gap-2.5 rounded-full bg-[#851b3c] px-5 py-3 text-xs text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#641329] sm:gap-5 sm:px-9 sm:py-4 sm:text-sm"
            >
              Explore Collection
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 sm:h-5 sm:w-5" />
            </a>

            <button
              type="button"
              className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs transition hover:text-[#851b3c] sm:gap-3 sm:text-sm"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-white/60 backdrop-blur-sm sm:h-14 sm:w-14 sm:bg-white/40">
                <Play className="h-4 w-4 fill-current sm:h-5 sm:w-5" />
              </span>
              Watch Video
            </button>

          </div>

          {/* Trust indicators */}
          <div className="mt-7 flex max-w-[560px] flex-nowrap gap-x-4 border-t border-[#9f8170]/30 pt-4 sm:mt-12 sm:flex-wrap sm:gap-x-10 sm:gap-y-5 sm:pt-7">

            <div className="flex items-center gap-1.5 sm:gap-3">
              <span className="text-xl sm:text-3xl">♢</span>
              <p className="text-[10px] leading-3.5 sm:text-xs sm:leading-5">
                Premium<br />Fabrics
              </p>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-3">
              <span className="text-xl sm:text-3xl">♧</span>
              <p className="text-[10px] leading-3.5 sm:text-xs sm:leading-5">
                Pan India<br />Delivery
              </p>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-3">
              <Heart className="h-5 w-5 shrink-0 sm:h-7 sm:w-7" strokeWidth={1.3} />
              <p className="text-[10px] leading-3.5 sm:text-xs sm:leading-5">
                Loved by<br />Thousands
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Scroll indicator - desktop only */}
      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#851b3c] md:flex">
        <Mouse className="h-8 w-8 animate-bounce" strokeWidth={1.2} />
        <span className="text-[10px] uppercase tracking-[0.2em]">
          Scroll to Explore
        </span>
      </div>

    </section>
  );
}
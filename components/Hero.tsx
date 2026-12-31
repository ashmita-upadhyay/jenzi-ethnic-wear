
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
    <section className="relative min-h-[calc(100svh-80px)] overflow-hidden bg-[#f5e8dc] text-[#38231e]">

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

        <div className="absolute inset-0 bg-gradient-to-r from-[#f5e8dc]/90 via-[#f5e8dc]/55 to-transparent md:hidden" />
      </div>

      {/* Hero content */}
      <div className="relative z-10 flex min-h-[calc(100svh-80px)] items-center px-4 sm:px-8 md:px-12 lg:px-16">

        <div className="w-full max-w-[620px] py-8 sm:py-10 md:py-6 md:pl-10">

          {/* Label */}
          <div className="mb-4 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8b5849] sm:mb-5 sm:text-xs sm:tracking-[0.25em]">
            <span className="h-px w-8 bg-[#8b5849] sm:w-12" />
            Modern • Traditional • You
          </div>

          {/* Heading */}
          <h1 className="font-serif text-[40px] leading-[1.06] tracking-tight sm:text-6xl md:text-[68px] lg:text-[76px]">
            Redefine Your
            <span className="mt-1 block italic text-[#851b3c]">
              Wedding Look
            </span>
          </h1>

          {/* Description */}
          <p className="mt-4 max-w-[300px] font-serif text-[15px] leading-6 text-[#573f36] sm:mt-5 sm:max-w-[400px] sm:text-lg sm:leading-7 md:text-xl">
            Timeless ethnic wear for your most beautiful moments —
            with <span className="italic text-[#851b3c]">a modern touch.</span>
          </p>

          {/* Buttons */}
          <div className="mt-5 flex flex-nowrap items-center gap-3 sm:mt-6 sm:gap-5">

            <a
              href="#collections"
              className="group flex shrink-0 items-center gap-3 rounded-full bg-[#851b3c] px-5 py-3 text-xs text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#641329] sm:gap-4 sm:px-8 sm:py-3.5 sm:text-sm"
            >
              Explore Collection
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 sm:h-5 sm:w-5" />
            </a>

            <button
              type="button"
              className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs transition hover:text-[#851b3c] sm:gap-3 sm:text-sm"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-white/60 backdrop-blur-sm sm:h-12 sm:w-12 sm:bg-white/40">
                <Play className="h-4 w-4 fill-current" />
              </span>
              Watch Video
            </button>

          </div>

          {/* Trust indicators */}
          <div className="mt-6 flex max-w-[560px] flex-nowrap gap-x-5 border-t border-[#9f8170]/30 pt-4 sm:mt-7 sm:gap-x-9 sm:pt-5">

            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-xl sm:text-2xl">♢</span>
              <p className="text-[10px] leading-3.5 sm:text-xs sm:leading-5">
                Premium<br />Fabrics
              </p>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-xl sm:text-2xl">♧</span>
              <p className="text-[10px] leading-3.5 sm:text-xs sm:leading-5">
                Pan India<br />Delivery
              </p>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <Heart className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" strokeWidth={1.3} />
              <p className="text-[10px] leading-3.5 sm:text-xs sm:leading-5">
                Loved by<br />Thousands
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-[#851b3c] lg:flex">
        <Mouse className="h-6 w-6 animate-bounce" strokeWidth={1.2} />
        <span className="text-[9px] uppercase tracking-[0.2em]">
          Scroll to Explore
        </span>
      </div>

    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  brand?: string;
  category: string;
};

const categories = [
  {
    id: "mehendi",
    name: "Mehendi",
    image: "/sangeet.png",
    link: "/shop/mehendi",
  },
  {
    id: "sangeet",
    name: "Sangeet",
    image: "/img-2.png",
    link: "/shop/sangeet",
  },
  {
    id: "haldi",
    name: "Haldi",
    image: "/img-3.png",
    link: "/shop/haldi",
  },
  {
    id: "shadi",
    name: "Shadi",
    image: "/wedding-out.png",
    link: "/shop/shadi",
  },
  {
    id: "reception",
    name: "Reception",
    image: "/img-2.png",
    link: "/shop/reception",
  },
  {
    id: "festive",
    name: "Festive Wear",
    image: "/festive-wear.png",
    link: "/shop/festive",
  },


];

export default function ProductCatalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products/category/mens-shirts")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json();
      })
      .then((data) => setProducts(data.products))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="bg-[#FAF6F1] px-4 py-14 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
      {/* 1. Shop by Occasion (Auto-Scrolling Infinite Row) */}
        <div className="mb-16 text-center">
          <style>{`
            @keyframes brideone-marquee {
              0% {
                transform: translateX(0%);
              }
              100% {
                transform: translateX(-50%);
              }
            }
            .brideone-marquee-track {
              display: flex;
              width: max-content;
              animation: brideone-marquee 20s linear infinite;
            }
            .brideone-marquee-track:hover {
              animation-play-state: paused;
            }
          `}</style>

          <span className="mb-2 block font-sans text-[11px] font-bold uppercase tracking-[0.25em] text-[#A37B58]">
            Shop by Category
          </span>
          <h2 className="mb-12 font-serif text-3xl font-semibold tracking-wide text-[#2C181C] md:text-4xl">
            Shop by Occasion
          </h2>

          <div className="relative overflow-hidden py-4">
            {/* Soft fade on left & right edges */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#FAF6F1] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#FAF6F1] to-transparent" />

            <div className="brideone-marquee-track">
              {[...categories, ...categories].map((cat, index) => (
                <Link
  key={`${cat.id}-${index}`}
  href={cat.link}
  className="group mr-6 flex w-56 shrink-0 flex-col items-center focus:outline-none sm:w-64 md:mr-8 md:w-72"
>
  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[140px] rounded-b-2xl border border-[#DFD5C9] bg-white p-1.5 transition-all duration-300 group-hover:-translate-y-2 group-hover:border-[#6E1730] group-hover:shadow-lg">
    <div className="relative h-full w-full overflow-hidden rounded-t-[130px] rounded-b-xl">
      <img
        src={cat.image}
        alt={cat.name}
        loading="lazy"
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-[#6E1730]/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </div>
  </div>

  <span className="mt-4 font-serif text-xl font-medium tracking-wide text-[#2C181C] transition-colors group-hover:text-[#6E1730]">
    {cat.name}
  </span>

  <div className="mt-1 h-px w-8 bg-[#DFD5C9] transition-all duration-300 group-hover:w-12 group-hover:bg-[#6E1730]" />
</Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
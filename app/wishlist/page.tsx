
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  ShoppingBag,
  Trash2,
} from "lucide-react";

import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

export default function WishlistPage() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <main className="min-h-screen bg-[#FAF6F0] px-5 py-16 text-[#38231e] md:px-12">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-12 text-center">
          <Heart
            className="mx-auto mb-4 h-8 w-8 text-[#6E1730]"
            strokeWidth={1.5}
          />

          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#8b6b5c]">
            Your Personal Collection
          </p>

          <h1 className="text-4xl font-semibold md:text-5xl">
            My Wishlist
          </h1>

          <p className="mt-4 text-sm text-[#806c60]">
            {wishlistItems.length} saved items
          </p>
        </div>

        {/* Empty Wishlist */}
        {wishlistItems.length === 0 ? (
          <div className="py-20 text-center">
            <Heart className="mx-auto mb-5 h-12 w-12 text-[#bba79a]" />

            <h2 className="text-xl font-medium">
              Your wishlist is empty
            </h2>

            <p className="mt-3 text-sm text-[#806c60]">
              Save your favourite styles and find them here.
            </p>

            <Link
              href="/"
              className="mt-7 inline-flex rounded-full bg-[#6E1730] px-8 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#38231e]"
            >
              Explore Collection
            </Link>
          </div>
        ) : (

          /* Wishlist Products */
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {wishlistItems.map((product) => (
              <div
                key={product.id}
                className="group overflow-hidden rounded-2xl border border-[#e8dcd1] bg-white/70 p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >

                {/* Product Image */}
                <div className="relative h-64 w-full overflow-hidden rounded-xl bg-[#f1e8df] sm:h-72">

                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition duration-500 group-hover:scale-105"
                  />

                  {/* Remove Icon */}
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(product.id)}
                    aria-label="Remove from wishlist"
                    className="absolute right-3 top-3 rounded-full bg-white p-3 text-[#6E1730] shadow-md transition hover:bg-[#6E1730] hover:text-white"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                {/* Product Details */}
                <div className="px-2 pb-2 pt-4">

                  <h3 className="line-clamp-2 min-h-10 font-medium text-[#38231e]">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-[#6E1730]">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>

                  {/* Action Buttons */}
                  <div className="mt-4 flex gap-2">

                    <button
                      type="button"
                      onClick={() => {
                        addToCart(product);
                        removeFromWishlist(product.id);
                      }}
                      className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#6E1730] px-3 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#38231e] active:scale-95"
                    >
                      <ShoppingBag size={15} />
                      Add to Bag
                    </button>

                    <button
                      type="button"
                      onClick={() => removeFromWishlist(product.id)}
                      className="rounded-full border border-[#6E1730] px-4 text-[#6E1730] transition hover:bg-[#6E1730] hover:text-white"
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>

                  </div>
                </div>
              </div>
            ))}

          </div>
        )}
      </div>
    </main>
  );
}

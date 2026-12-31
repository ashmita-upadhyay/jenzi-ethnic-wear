
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Heart,
  ShoppingCart,
  Eye,
  Star,
} from "lucide-react";

import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  brand: string;
  category: string;
  originalPrice: number;
  badge?: string;
  rating: number;
  reviewsCount: number;
};

// Ethnic collection products
const ETHNIC_PRODUCTS = [
  {
    title: "Deep Crimson Maroon Bridal Lehenga with Zardozi Work",
    brand: "BrideOne Royal Bridal",
    category: "Bridal Lehenga",
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop",
    price: 48500,
    originalPrice: 65000,
    badge: "Bestseller",
    rating: 4.9,
    reviewsCount: 124,
  },
  {
    title: "Embroidered Ivory Raw Silk Sherwani with Maroon Velvet Stole",
    brand: "BrideOne Groom's Couture",
    category: "Sherwani",
    image:
      "https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?q=80&w=600&auto=format&fit=crop",
    price: 24999,
    originalPrice: 35000,
    badge: "New Arrival",
    rating: 4.8,
    reviewsCount: 86,
  },
  {
    title: "Emerald Green Floor-Length Anarkali Suit with Zari Border",
    brand: "BrideOne Festive",
    category: "Anarkali Suit",
    image:
      "https://images.unsplash.com/photo-1733937111165-36efb3ded769?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    price: 14500,
    originalPrice: 19999,
    badge: "Trending",
    rating: 4.7,
    reviewsCount: 92,
  },
  {
    title: "Mustard Yellow Gota Patti Sharara Set for Haldi",
    brand: "BrideOne Haldi Special",
    category: "Sharara Set",
    image:
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop",
    price: 8999,
    originalPrice: 12500,
    badge: "Haldi Special",
    rating: 4.9,
    reviewsCount: 108,
  },
  {
    title: "Royal Navy Blue Velvet Embroidered Sangeet Lehenga",
    brand: "BrideOne Couture",
    category: "Sangeet Lehenga",
    image:
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=600&auto=format&fit=crop",
    price: 32000,
    originalPrice: 42000,
    badge: "Limited Edition",
    rating: 4.8,
    reviewsCount: 64,
  },
  {
    title: "Pastel Pink Handcrafted Organza Wedding Saree",
    brand: "BrideOne Heritage",
    category: "Saree",
    image:
      "https://images.unsplash.com/photo-1610030469668-93535c17b6b3?q=80&w=600&auto=format&fit=crop",
    price: 11999,
    originalPrice: 16500,
    badge: "Must Have",
    rating: 4.7,
    reviewsCount: 78,
  },
  {
    title: "Teal Blue Sequined Kurta Set with Banarasi Dupatta",
    brand: "BrideOne Festive",
    category: "Kurta Set",
    image:
      "https://images.unsplash.com/photo-1608748010899-18f300247112?q=80&w=600&auto=format&fit=crop",
    price: 6499,
    originalPrice: 9500,
    badge: "Special Offer",
    rating: 4.6,
    reviewsCount: 42,
  },
  {
    title: "Rose Gold Embellished Bridal Reception Gown",
    brand: "BrideOne Evening",
    category: "Reception Gown",
    image:
      "https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=600&auto=format&fit=crop",
    price: 38000,
    originalPrice: 50000,
    badge: "Luxury",
    rating: 4.9,
    reviewsCount: 51,
  },
];

export default function ProductCatalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("ALL");

  const { addToCart } = useCart();

  const {
    addToWishlist,
    removeFromWishlist,
    isWishlisted,
  } = useWishlist();

  useEffect(() => {
    fetch("https://dummyjson.com/products/category/mens-shirts")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }
        return res.json();
      })
      .then((data) => {
        const mappedProducts: Product[] = data.products.map(
          (item: { id: number }, index: number) => {
            const ethnicMeta =
              ETHNIC_PRODUCTS[index % ETHNIC_PRODUCTS.length];

            return {
              id: item.id,
              title: ethnicMeta.title,
              price: ethnicMeta.price,
              originalPrice: ethnicMeta.originalPrice,
              thumbnail: ethnicMeta.image,
              brand: ethnicMeta.brand,
              category: ethnicMeta.category,
              badge: ethnicMeta.badge,
              rating: ethnicMeta.rating,
              reviewsCount: ethnicMeta.reviewsCount,
            };
          }
        );

        setProducts(mappedProducts);
      })
      .catch((error) => {
        console.error(
          "API error, falling back to local collection:",
          error
        );

        const fallbackProducts: Product[] = ETHNIC_PRODUCTS.map(
          (p, idx) => ({
            id: idx + 1,
            title: p.title,
            price: p.price,
            originalPrice: p.originalPrice,
            thumbnail: p.image,
            brand: p.brand,
            category: p.category,
            badge: p.badge,
            rating: p.rating,
            reviewsCount: p.reviewsCount,
          })
        );

        setProducts(fallbackProducts);
      })
      .finally(() => setLoading(false));
  }, []);

  const tabs = [
    "ALL",
    "LEHENGA",
    "SHERWANI",
    "ANARKALI",
    "SHARARA & SUITS",
  ];

  const filteredProducts = products.filter((prod) => {
    const cat = prod.category.toLowerCase();

    if (activeTab === "ALL") return true;
    if (activeTab === "LEHENGA") return cat.includes("lehenga");
    if (activeTab === "SHERWANI") return cat.includes("sherwani");
    if (activeTab === "ANARKALI") return cat.includes("anarkali");

    if (activeTab === "SHARARA & SUITS") {
      return (
        cat.includes("sharara") ||
        cat.includes("suit") ||
        cat.includes("kurta") ||
        cat.includes("saree")
      );
    }

    return true;
  });

  return (
    <section className="bg-[#FAF6F1] px-4 py-14 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <span className="mb-2 block font-sans text-[11px] font-bold uppercase tracking-[0.25em] text-[#A37B58]">
            Curated Masterpieces
          </span>

          <h2 className="font-serif text-3xl font-semibold tracking-wide text-[#2C181C] md:text-4xl">
            Explore Our Collection
          </h2>

          {/* Filter Tabs */}
          <div className="mt-8 flex flex-wrap justify-center gap-2 md:gap-3">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-5 py-2 text-xs font-semibold tracking-[0.12em] transition-all duration-300 ${
                  activeTab === tab
                    ? "bg-[#6E1730] text-white shadow-md"
                    : "border border-[#E2D8CD] bg-white text-[#554343] hover:border-[#6E1730] hover:text-[#6E1730]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#6E1730] border-t-transparent" />

            <p className="mt-4 font-serif text-sm text-[#554343]">
              Curating ethnic collection...
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:gap-6">

            {filteredProducts.map((product) => {
              const discount = Math.round(
                ((product.originalPrice - product.price) /
                  product.originalPrice) *
                  100
              );

              const productId = String(product.id);
              const wishlisted = isWishlisted(productId);

              return (
                <article
                  key={product.id}
                  className="group relative flex flex-col overflow-hidden rounded-xl border border-[#EAE2D8] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#6E1730]/40 hover:shadow-lg"
                >

                  {/* Product Image */}
                  <div className="relative h-56 overflow-hidden p-2 sm:h-64 md:h-72">

                    {product.badge && (
                      <span className="absolute left-4 top-4 z-10 rounded-full bg-[#6E1730] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white shadow-sm">
                        {product.badge}
                      </span>
                    )}

                    {/* Wishlist and Quick View */}
                    <div className="absolute right-4 top-4 z-10 flex flex-col gap-2">

                      <button
                        type="button"
                        aria-label={
                          wishlisted
                            ? "Remove from Wishlist"
                            : "Add to Wishlist"
                        }
                        onClick={() => {
                          if (wishlisted) {
                            removeFromWishlist(productId);
                          } else {
                            addToWishlist({
                              id: productId,
                              name: product.title,
                              price: product.price,
                              image: product.thumbnail,
                            });
                          }
                        }}
                        className="rounded-full bg-white p-2.5 text-[#6E1730] shadow-md transition-all duration-300 hover:bg-[#6E1730] hover:text-white"
                      >
                        <Heart
                          className="h-4 w-4"
                          fill={wishlisted ? "currentColor" : "none"}
                        />
                      </button>

                      <button
                        type="button"
                        aria-label="Quick View"
                        className="rounded-full bg-white p-2.5 text-[#302820] shadow-md transition-colors hover:bg-[#6E1730] hover:text-white"
                      >
                        <Eye className="h-4 w-4" />
                      </button>

                    </div>

                  <Link href={`/product/${product.id}`} className="block">
  <Image
    src={product.thumbnail}
    alt={product.title}
    width={600}
    height={750}
    className="h-full w-full object-cover"
  />
</Link>
                  </div>

                  {/* Product Details */}
                  <div className="flex flex-1 flex-col justify-between px-3 pb-4 pt-2 sm:px-4">

                    <div>
                      <div className="flex items-center justify-between gap-2">

                        <p className="truncate text-[10px] font-bold uppercase tracking-[0.14em] text-[#A37B58]">
                          {product.brand}
                        </p>

                        <div className="flex shrink-0 items-center gap-1 text-[11px] font-medium text-[#A37B58]">
                          <Star className="h-3 w-3 fill-[#A37B58]" />
                          <span>{product.rating}</span>
                        </div>

                      </div>

                    <Link href={`/product/${product.id}`}>
  <h3 className="mt-1.5 line-clamp-2 min-h-[40px] font-serif text-[13px] font-medium leading-snug text-[#2C181C] transition-colors hover:text-[#6E1730] md:text-sm">
    {product.title}
  </h3>
</Link>
                    </div>

                    {/* Price */}
                    <div className="mt-3">

                      <div className="flex flex-wrap items-baseline gap-2">

                        <span className="text-sm font-semibold text-[#6E1730]">
                          ₹{product.price.toLocaleString("en-IN")}
                        </span>

                        <span className="text-xs text-neutral-400 line-through">
                          ₹{product.originalPrice.toLocaleString("en-IN")}
                        </span>

                        <span className="text-[11px] font-semibold text-emerald-700">
                          {discount}% OFF
                        </span>

                      </div>

                      {/* Add to Cart */}
                      <button
                        type="button"
                        onClick={() => {
                          addToCart({
                            id: productId,
                            name: product.title,
                            price: product.price,
                            image: product.thumbnail,
                          });
                        }}
                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-[#6E1730] bg-white px-3 py-2.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#6E1730] transition-all duration-300 hover:bg-[#6E1730] hover:text-white active:scale-95 sm:text-xs"
                      >
                        <ShoppingCart
                          className="h-4 w-4"
                          strokeWidth={1.8}
                        />
                        Add to Bag
                      </button>

                    </div>
                  </div>
                </article>
              );
            })}

          </div>
        )}
      </div>
    </section>
  );
}

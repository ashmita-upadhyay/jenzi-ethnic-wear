"use client";

import { useEffect, useState, Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  Heart,
  ShoppingBag,
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  ChevronDown,
  Minus,
  Plus,
} from "lucide-react";

import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

const PRODUCTS = [
  {
    title: "Deep Crimson Maroon Bridal Lehenga with Zardozi Work",
    brand: "BrideOne Royal Bridal",
    category: "Bridal Lehenga",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=900&auto=format&fit=crop",
    price: 48500,
    originalPrice: 65000,
    badge: "Bestseller",
    rating: 4.9,
    reviewsCount: 124,
    description: "Beautifully crafted bridal lehenga featuring intricate traditional embroidery, elegant detailing and a luxurious finish.",
    fabric: "Premium Silk",
    occasion: "Wedding",
  },
  {
    title: "Embroidered Ivory Raw Silk Sherwani with Maroon Velvet Stole",
    brand: "BrideOne Groom's Couture",
    category: "Sherwani",
    image: "https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?q=80&w=900&auto=format&fit=crop",
    price: 24999,
    originalPrice: 35000,
    badge: "New Arrival",
    rating: 4.8,
    reviewsCount: 86,
    description: "A refined sherwani featuring elegant embroidery and a sophisticated traditional silhouette.",
    fabric: "Raw Silk",
    occasion: "Wedding",
  },
  {
    title: "Emerald Green Floor-Length Anarkali Suit with Zari Border",
    brand: "BrideOne Festive",
    category: "Anarkali Suit",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=900&auto=format&fit=crop",
    price: 14500,
    originalPrice: 19999,
    badge: "Trending",
    rating: 4.7,
    reviewsCount: 92,
    description: "A graceful Anarkali suit with beautiful detailing, perfect for festive celebrations.",
    fabric: "Georgette",
    occasion: "Festive",
  },
  {
    title: "Mustard Yellow Gota Patti Sharara Set for Haldi",
    brand: "BrideOne Haldi Special",
    category: "Sharara Set",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=900&auto=format&fit=crop",
    price: 8999,
    originalPrice: 12500,
    badge: "Haldi Special",
    rating: 4.9,
    reviewsCount: 108,
    description: "A vibrant sharara set with beautiful traditional detailing for special occasions.",
    fabric: "Chiffon",
    occasion: "Haldi",
  },
  {
    title: "Royal Navy Blue Velvet Embroidered Sangeet Lehenga",
    brand: "BrideOne Couture",
    category: "Sangeet Lehenga",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=900&auto=format&fit=crop",
    price: 32000,
    originalPrice: 42000,
    badge: "Limited Edition",
    rating: 4.8,
    reviewsCount: 64,
    description: "An elegant velvet lehenga designed with intricate embellishments for evening celebrations.",
    fabric: "Velvet",
    occasion: "Sangeet",
  },
  {
    title: "Pastel Pink Handcrafted Organza Wedding Saree",
    brand: "BrideOne Heritage",
    category: "Saree",
    image: "https://images.unsplash.com/photo-1610030469668-93535c17b6b3?q=80&w=900&auto=format&fit=crop",
    price: 11999,
    originalPrice: 16500,
    badge: "Must Have",
    rating: 4.7,
    reviewsCount: 78,
    description: "A delicate organza saree with graceful detailing and a timeless silhouette.",
    fabric: "Organza",
    occasion: "Wedding",
  },
  {
    title: "Teal Blue Sequined Kurta Set with Banarasi Dupatta",
    brand: "BrideOne Festive",
    category: "Kurta Set",
    image: "https://images.unsplash.com/photo-1608748010899-18f300247112?q=80&w=900&auto=format&fit=crop",
    price: 6499,
    originalPrice: 9500,
    badge: "Special Offer",
    rating: 4.6,
    reviewsCount: 42,
    description: "A contemporary festive kurta set paired with a beautiful traditional dupatta.",
    fabric: "Silk Blend",
    occasion: "Festive",
  },
  {
    title: "Rose Gold Embellished Bridal Reception Gown",
    brand: "BrideOne Evening",
    category: "Reception Gown",
    image: "https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=900&auto=format&fit=crop",
    price: 38000,
    originalPrice: 50000,
    badge: "Luxury",
    rating: 4.9,
    reviewsCount: 51,
    description: "A statement reception gown featuring beautiful embellishments and an elegant finish.",
    fabric: "Net",
    occasion: "Reception",
  },
];

const sizes = ["S", "M", "L", "XL", "XXL"];

function ProductDetailsContent() {
  const params = useParams<{ id: string }>();
  const productId = String(params.id);

  const [product, setProduct] = useState<(typeof PRODUCTS)[number] | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [openSection, setOpenSection] = useState("Product Details");

  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist();

  const wishlisted = isWishlisted(productId);

  useEffect(() => {
    let active = true;

    async function getProduct() {
      try {
        const response = await fetch(
          "https://dummyjson.com/products/category/mens-shirts"
        );

        if (!response.ok) throw new Error("API failed");

        const data = await response.json();
        const index = data.products.findIndex(
          (item: { id: number }) => String(item.id) === productId
        );

        if (index === -1) throw new Error("Product not found");

        if (active) {
          setProduct(PRODUCTS[index % PRODUCTS.length]);
        }
      } catch {
        const fallback = PRODUCTS[Number(productId) - 1];

        if (active && fallback) {
          setProduct(fallback);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    getProduct();

    return () => {
      active = false;
    };
  }, [productId]);

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#FAF6F1]">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#6E1730] border-t-transparent" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#FAF6F1]">
        <h2 className="font-serif text-3xl text-[#2C181C]">
          Product Not Found
        </h2>
        <Link href="/" className="mt-5 text-sm text-[#6E1730] underline">
          Back to Collection
        </Link>
      </div>
    );
  }

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const toggleWishlist = () => {
    if (wishlisted) {
      removeFromWishlist(productId);
    } else {
      addToWishlist({
        id: productId,
        name: product.title,
        price: product.price,
        image: product.image,
      });
    }
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: productId,
        name: product.title,
        price: product.price,
        image: product.image,
      });
    }
  };

  const sections = [
    {
      title: "Product Details",
      content: product.description,
    },
    {
      title: "Size & Fit",
      content: "Please refer to the selected size. Model measurements and fit details are illustrative for this demo.",
    },
    {
      title: "Material & Care",
      content: `${product.fabric}. Dry clean recommended for better care and longer life.`,
    },
    {
      title: "Specifications",
      content: `Category: ${product.category}\nFabric: ${product.fabric}\nOccasion: ${product.occasion}\nBrand: ${product.brand}`,
    },
  ];

  return (
    <main className="min-h-screen bg-white text-[#2C181C]">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-[1400px] px-5 py-5 text-xs text-[#8B786C] md:px-10">
        <Link href="/" className="hover:text-[#6E1730]">Home</Link>
        <span className="mx-2">/</span>
        <span>{product.category}</span>
        <span className="mx-2">/</span>
        <span className="text-[#2C181C]">{product.brand}</span>
      </div>

      {/* Product Main Section */}
      <section className="mx-auto grid max-w-[1400px] gap-8 px-5 pb-16 md:grid-cols-[1.15fr_0.85fr] md:gap-12 md:px-10">
        {/* LEFT: Product Gallery */}
        <div>
          <div className="relative overflow-hidden bg-[#FAF6F1]">
            <img
              src={product.image}
              alt={product.title}
              className="h-[480px] w-full object-cover object-top sm:h-[650px] md:h-[720px]"
            />

            <button
              onClick={toggleWishlist}
              aria-label="Toggle wishlist"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-[#6E1730] hover:text-white"
            >
              <Heart size={20} fill={wishlisted ? "currentColor" : "none"} />
            </button>

            {product.badge && (
              <span className="absolute bottom-5 left-5 bg-[#6E1730] px-4 py-2 text-[10px] font-semibold uppercase tracking-widest text-white">
                {product.badge}
              </span>
            )}
          </div>

          {/* Gallery thumbnails */}
          <div className="mt-4 flex gap-3">
            <button
              onClick={() => setActiveImage(0)}
              className={`h-24 w-20 overflow-hidden border-2 ${
                activeImage === 0 ? "border-[#6E1730]" : "border-transparent"
              }`}
            >
              <img src={product.image} alt="Product view" className="h-full w-full object-cover" />
            </button>
          </div>
        </div>

        {/* RIGHT: Product Information */}
        <div className="py-2 md:py-5">
          <p className="text-sm font-bold tracking-wide text-[#806C60]">
            {product.brand}
          </p>

          <h1 className="mt-2 font-serif text-2xl leading-snug text-[#2C181C] md:text-3xl">
            {product.title}
          </h1>

          <div className="mt-5 inline-flex items-center gap-2 border border-[#e8e0d8] px-3 py-2 text-sm">
            <span className="font-semibold">{product.rating}</span>
            <Star size={14} className="fill-[#A37B58] text-[#A37B58]" />
            <span className="text-[#8B786C]">|</span>
            <span className="text-[#806C60]">{product.reviewsCount} Ratings</span>
          </div>

          <div className="mt-7 border-b border-[#eee7e0] pb-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-2xl font-bold">
                ₹{product.price.toLocaleString("en-IN")}
              </span>

              <span className="text-sm text-[#9A8D84]">
                MRP <span className="line-through">₹{product.originalPrice.toLocaleString("en-IN")}</span>
              </span>

              <span className="text-sm font-semibold text-[#6E1730]">
                ({discount}% OFF)
              </span>
            </div>

            <p className="mt-2 text-xs text-[#8B786C]">
              Inclusive of all taxes
            </p>
          </div>

          {/* More Colors */}
          <div className="mt-7">
            <h3 className="text-xs font-bold uppercase tracking-widest">
              More Colours
            </h3>

            <div className="mt-4 flex gap-3">
              <div className="h-16 w-14 overflow-hidden border-2 border-[#6E1730] p-0.5">
                <img src={product.image} alt="Current colour" className="h-full w-full object-cover" />
              </div>
              <div className="flex h-16 w-14 items-center justify-center border border-[#e5d9ce] bg-[#FAF6F1] text-[9px] text-[#806C60]">
                JENZI
              </div>
            </div>
          </div>

          {/* Size */}
          <div className="mt-8">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-widest">
                Select Size
              </h3>
              <button className="text-xs font-semibold text-[#6E1730] underline underline-offset-4">
                Size Chart
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`flex h-12 min-w-12 items-center justify-center rounded-full border px-4 text-xs font-semibold transition ${
                    selectedSize === size
                      ? "border-[#6E1730] bg-[#6E1730] text-white"
                      : "border-[#DCCFC3] hover:border-[#6E1730]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mt-8">
            <h3 className="text-xs font-bold uppercase tracking-widest">
              Quantity
            </h3>

            <div className="mt-3 flex h-11 w-32 items-center justify-between border border-[#DCCFC3] px-3">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
                <Minus size={15} />
              </button>
              <span className="text-sm">{quantity}</span>
              <button onClick={() => setQuantity((q) => q + 1)}>
                <Plus size={15} />
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-9 grid grid-cols-[1.4fr_1fr] gap-3">
            <button
              onClick={handleAddToCart}
              className="flex items-center justify-center gap-3 bg-[#6E1730] px-4 py-4 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#2C181C]"
            >
              <ShoppingBag size={17} />
              Add to Bag
            </button>

            <button
              onClick={toggleWishlist}
              className="flex items-center justify-center gap-2 border border-[#DCCFC3] px-3 py-4 text-xs font-bold uppercase tracking-widest transition hover:border-[#6E1730] hover:text-[#6E1730]"
            >
              <Heart size={17} fill={wishlisted ? "currentColor" : "none"} />
              Wishlist
            </button>
          </div>

          {/* Delivery */}
          <div className="mt-10 border-t border-[#eee7e0] pt-7">
            <h3 className="text-sm font-bold">Delivery Options</h3>

            <div className="mt-4 flex items-center gap-2 border border-[#DCCFC3] p-3">
              <Truck size={18} className="text-[#A37B58]" />
              <input
                placeholder="Enter PIN code"
                maxLength={6}
                className="w-full bg-transparent text-sm outline-none"
              />
              <button className="text-xs font-bold text-[#6E1730]">
                CHECK
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div className="flex items-center gap-3 text-sm text-[#6B5B52]">
                <Truck size={18} className="text-[#A37B58]" />
                Delivery information
              </div>
              <div className="flex items-center gap-3 text-sm text-[#6B5B52]">
                <ShieldCheck size={18} className="text-[#A37B58]" />
                Quality assured
              </div>
              <div className="flex items-center gap-3 text-sm text-[#6B5B52]">
                <RotateCcw size={18} className="text-[#A37B58]" />
                Easy returns and exchange
              </div>
            </div>
          </div>

          {/* Offers */}
          <div className="mt-8 border-t border-[#eee7e0] pt-7">
            <h3 className="text-sm font-bold uppercase tracking-wider">
              Best Offers
            </h3>
            <p className="mt-3 text-sm text-[#806C60]">
              This product is available at a special JENZI price.
            </p>
            <p className="mt-3 text-xs text-[#6E1730]">
              100% curated fashion collection
            </p>
          </div>
        </div>
      </section>

      {/* Product Information Accordion */}
      <section className="mx-auto max-w-[1200px] border-t border-[#e9dfd5] px-5 py-12 md:px-10">
        <h2 className="mb-8 font-serif text-2xl">
          Product Information
        </h2>

        <div className="divide-y divide-[#e9dfd5] border-y border-[#e9dfd5]">
          {sections.map((section) => (
            <div key={section.title}>
              <button
                onClick={() =>
                  setOpenSection(
                    openSection === section.title ? "" : section.title
                  )
                }
                className="flex w-full items-center justify-between py-5 text-left"
              >
                <span className="text-sm font-semibold">{section.title}</span>
                <ChevronDown
                  size={18}
                  className={`transition-transform ${
                    openSection === section.title ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openSection === section.title && (
                <p className="whitespace-pre-line pb-6 text-sm leading-7 text-[#806C60]">
                  {section.content}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Ratings */}
      <section className="mx-auto max-w-[1200px] border-t border-[#e9dfd5] px-5 py-12 md:px-10">
        <h2 className="font-serif text-2xl">Ratings & Reviews</h2>

        <div className="mt-7 flex flex-wrap items-center gap-8">
          <div>
            <div className="flex items-center gap-2 text-3xl font-semibold">
              {product.rating}
              <Star className="h-6 w-6 fill-[#A37B58] text-[#A37B58]" />
            </div>
            <p className="mt-2 text-xs text-[#806C60]">
              {product.reviewsCount} Ratings
            </p>
          </div>

          <div className="h-14 w-px bg-[#e9dfd5]" />

          <p className="max-w-sm text-sm leading-6 text-[#806C60]">
            Discover customer feedback and explore the details of this JENZI collection piece.
          </p>
        </div>
      </section>
    </main>
  );
}

export default function ProductDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[70vh] items-center justify-center bg-[#FAF6F1]">
          <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#6E1730] border-t-transparent" />
        </div>
      }
    >
      <ProductDetailsContent />
    </Suspense>
  );
}
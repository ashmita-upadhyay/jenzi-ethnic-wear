"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

const menuGroups = [
  { name: "HOME", href: "/" },
  {
    name: "MEN",
    href: "/men",
    categories: [
      "Sherwani",
      "Kurta Sets",
      "Wedding Wear",
      "Indo-Western",
      "Festive Wear",
    ],
  },
  {
    name: "WOMEN",
    href: "/women",
    categories: [
      "Lehengas",
      "Anarkali Suits",
      "Sharara Sets",
      "Sarees",
      "Gowns",
      "Wedding Wear",
    ],
  },
  {
    name: "DEALS FOR YOU",
    href: "/deals",
    categories: [
      "Bestsellers",
      "New Arrivals",
      "Special Offers",
      "Trending Now",
      "Luxury Collection",
    ],
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const { cartCount } = useCart();
  const { wishlistItems } = useWishlist();

  const wishlistCount = wishlistItems.length;

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setMobileOpen(false);
    if (q) {
      router.push(`/shop?q=${encodeURIComponent(q)}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/15 bg-[#6E1730]">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo and Navigation */}
        <div className="flex min-w-0 shrink-0 items-center gap-6 xl:gap-8">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-1.5 text-white"
          >
            <svg
              className="h-5 w-5 text-[#F6E6D4] transition-transform duration-300 group-hover:rotate-45"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
            </svg>

            <span className="font-serif text-lg font-bold tracking-[0.14em] sm:text-xl">
              BrideOne
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-5 lg:flex xl:gap-6">
            {menuGroups.map((item) => {
              const isOpen = Boolean(
                item.categories && activeDropdown === item.name
              );

              return (
                <div
                  key={item.name}
                  className="relative shrink-0"
                  onMouseEnter={() =>
                    setActiveDropdown(item.categories ? item.name : null)
                  }
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <div className="flex items-center gap-1">
                    <Link
                      href={item.href}
                      className={`whitespace-nowrap font-serif text-xs font-bold tracking-[0.08em] transition-colors xl:text-[13px] ${
                        pathname === item.href
                          ? "text-[#F6E6D4]"
                          : "text-white/95 hover:text-[#F6E6D4]"
                      }`}
                    >
                      {item.name}
                    </Link>

                    {item.categories && (
                      <button
                        type="button"
                        aria-label={`Open ${item.name} menu`}
                        aria-expanded={isOpen}
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown === item.name ? null : item.name
                          )
                        }
                        className="text-white"
                      >
                        <ChevronDown
                          size={13}
                          className={`transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {/* Compact Desktop Dropdown */}
                  {isOpen && (
                    <div
                      className="absolute left-0 top-full z-50 w-[400px] max-w-[90vw] pt-3"
                      onMouseEnter={() => setActiveDropdown(item.name)}
                      onMouseLeave={() => setActiveDropdown(null)}
                    >
                      <div className="rounded-xl border border-[#e8d8ca] bg-[#FAF6F1] p-3.5 shadow-[0_12px_30px_rgba(50,20,25,0.16)]">
                        <div className="mb-2.5 flex items-center justify-between border-b border-[#dfd0c3] pb-2">
                          <div>
                            <p className="text-[9px] tracking-[0.18em] text-[#9b7770]">
                              EXPLORE COLLECTION
                            </p>
                            <h3 className="font-serif text-base text-[#57152B]">
                              {item.name}
                            </h3>
                          </div>

                          <Link
                            href={item.href}
                            onClick={() => setActiveDropdown(null)}
                            className="text-[11px] font-semibold tracking-wider text-[#6E1730] hover:underline"
                          >
                            VIEW ALL →
                          </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5">
                          {item.categories?.map((category) => (
                            <Link
                              key={category}
                              href="/#collection"
                              onClick={() => setActiveDropdown(null)}
                              className="group flex items-center justify-between rounded-lg border border-[#eaded4] bg-white/80 px-2.5 py-1.5 text-xs font-medium text-[#59413d] transition-all duration-200 hover:border-[#8a4055] hover:bg-[#6E1730] hover:text-white"
                            >
                              <span>{category}</span>
                              <span className="text-[11px] opacity-50 transition-all group-hover:translate-x-0.5 group-hover:opacity-100">
                                →
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Right Side */}
        <div className="flex min-w-0 flex-1 items-center justify-end gap-3 xl:gap-4">
          {/* Search */}
          <form
            onSubmit={handleSearch}
            className="relative hidden w-48 items-center md:flex lg:w-56 xl:w-64"
          >
            <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-neutral-500" />

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search lehengas, suits..."
              className="w-full rounded-md bg-white py-1.5 pl-8 pr-2.5 text-xs text-[#1A1A1A] outline-none focus:ring-2 focus:ring-[#F6E6D4]/70"
            />
          </form>

          {/* Contact */}
          <Link
            href="/contact"
            className="hidden shrink-0 whitespace-nowrap font-serif text-xs font-bold tracking-wider text-white hover:text-[#F6E6D4] xl:block"
          >
            CONTACT
          </Link>

          {/* Wishlist */}
          <Link
            href="/wishlist"
            aria-label={`Wishlist with ${wishlistCount} items`}
            className="relative hidden shrink-0 rounded-full p-1.5 text-white hover:bg-white/10 sm:inline-flex"
          >
            <Heart
              className="h-[18px] w-[18px]"
              fill={wishlistCount > 0 ? "white" : "none"}
            />

            {wishlistCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-[#6E1730]">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            aria-label="Shopping Bag"
            className="relative shrink-0 rounded-full p-1.5 text-white hover:bg-white/10"
          >
            <ShoppingBag className="h-[18px] w-[18px]" />

            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-[#6E1730]">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Authentication */}
          <div className="hidden shrink-0 items-center gap-3 sm:flex">
            <Link
              href="/signup"
              className="whitespace-nowrap font-serif text-xs font-bold tracking-wider text-white hover:text-[#F6E6D4]"
            >
              SIGNUP
            </Link>

            <Link
              href="/signin"
              className="whitespace-nowrap font-serif text-xs font-bold tracking-wider text-white hover:text-[#F6E6D4]"
            >
              LOGIN
            </Link>
          </div>

          {/* Mobile Menu */}
          <button
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="shrink-0 rounded-full p-1.5 text-white hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/15 bg-[#57152B] px-5 py-4 lg:hidden">
          <form onSubmit={handleSearch} className="relative mb-4 flex md:hidden">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-neutral-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full rounded-md bg-white py-1.5 pl-9 pr-3 text-sm text-black outline-none"
            />
          </form>

          <nav className="flex flex-col gap-3">
            {menuGroups.map((item) => {
              const isMobileOpen = Boolean(
                item.categories && activeDropdown === item.name
              );

              return (
                <div key={item.name}>
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={() => {
                        setActiveDropdown(null);
                        setMobileOpen(false);
                      }}
                      className="font-serif text-xs font-bold tracking-wider text-white"
                    >
                      {item.name}
                    </Link>

                    {item.categories && (
                      <button
                        type="button"
                        aria-label={`Toggle ${item.name} categories`}
                        aria-expanded={isMobileOpen}
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown === item.name ? null : item.name
                          )
                        }
                        className="p-1 text-white"
                      >
                        <ChevronDown
                          size={16}
                          className={`transition-transform ${
                            isMobileOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {isMobileOpen && (
                    <div className="ml-3 mt-2 flex flex-col gap-2 border-l border-white/30 pl-4">
                      {item.categories?.map((category) => (
                        <Link
                          key={category}
                          href="/#collection"
                          onClick={() => {
                            setActiveDropdown(null);
                            setMobileOpen(false);
                          }}
                          className="text-xs text-white/75 hover:text-white"
                        >
                          {category}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              href="/wishlist"
              onClick={() => setMobileOpen(false)}
              className="font-serif text-xs font-bold tracking-wider text-white"
            >
              WISHLIST ({wishlistCount})
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="font-serif text-xs font-bold tracking-wider text-white"
            >
              CONTACT
            </Link>

            <Link
              href="/signup"
              onClick={() => setMobileOpen(false)}
              className="font-serif text-xs font-bold tracking-wider text-white"
            >
              SIGNUP
            </Link>

            <Link
              href="/signin"
              onClick={() => setMobileOpen(false)}
              className="font-serif text-xs font-bold tracking-wider text-white"
            >
              LOGIN
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
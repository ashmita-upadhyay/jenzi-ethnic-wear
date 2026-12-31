"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, ChevronDown, Heart, Mail } from "lucide-react";

export default function Footer() {
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const navigation = [
    {
      title: "Explore",
      links: [
        ["Home", "/"],
        ["Men", "/men"],
        ["Women", "/women"],
        ["Special Deals", "/deals"],
      ],
    },
    {
      title: "Collections",
      links: [
        ["Lehengas", "/lehenga"],
        ["Sarees", "/sarees"],
        ["Suits", "/suits"],
        ["Sherwanis", "/sherwanis"],
      ],
    },
    {
      title: "Help",
      links: [
        ["Contact Us", "/contact"],
        ["Shipping", "/shipping"],
        ["Returns", "/returns"],
        ["FAQs", "/faq"],
      ],
    },
    {
      title: "Account",
      links: [
        ["Login", "/login"],
        ["Register", "/register"],
        ["Wishlist", "/wishlist"],
        ["My Cart", "/cart"],
      ],
    },
  ];

  const toggleSection = (title: string) => {
    setOpenSection((prev) => (prev === title ? null : title));
  };

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative isolate w-full overflow-hidden bg-[#f5ecdf] px-3 py-3 sm:px-6 sm:py-6 lg:px-10">
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_30%,rgba(157,91,99,0.12),transparent_40%),radial-gradient(ellipse_at_85%_80%,rgba(194,154,124,0.16),transparent_40%)]" />

      {/* Main glass surface */}
      <div className="relative mx-auto max-w-[1700px] overflow-hidden rounded-[22px] border border-white/50 bg-gradient-to-br from-[#853b50]/95 via-[#701f38]/95 to-[#57172e]/95 px-4 py-5 shadow-[0_20px_60px_rgba(83,30,45,0.16),inset_0_1px_1px_rgba(255,255,255,0.22)] backdrop-blur-3xl sm:rounded-[28px] sm:px-10 sm:py-8 lg:px-14 lg:py-9">
        {/* Decorative glass lighting */}
        <div className="pointer-events-none absolute -left-32 -top-40 h-[400px] w-[400px] rounded-full bg-[#f3c9b8]/10 blur-[100px]" />
        <div className="pointer-events-none absolute -right-20 -bottom-40 h-[350px] w-[350px] rounded-full bg-[#e7b5a9]/10 blur-[100px]" />

        {/* Top subtle shine */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />

        {/* Main content */}
        <div className="relative grid grid-cols-1 gap-4 md:grid-cols-[0.85fr_1.4fr] md:items-center md:gap-9 lg:gap-16">
          {/* Brand section */}
          <div className="flex flex-col items-start">
            <a href="/" className="group mb-1.5 flex items-center gap-2 sm:mb-4 sm:gap-3">
              <span className="font-serif text-xl text-[#f4d5bd] transition-transform duration-500 group-hover:rotate-45 sm:text-3xl">
                ✧
              </span>
              <span className="font-serif text-[22px] font-bold tracking-[2px] text-[#fff4e9] sm:text-[29px]">
                BrideOne
              </span>
            </a>

            <h2 className="font-serif text-[22px] leading-[1.15] tracking-[-0.5px] text-[#fff4e9] sm:text-[34px] sm:leading-[1.2]">
              Celebrate your{" "}
              <br className="hidden sm:block" />
              <span className="italic text-[#eec4b6]">beautiful moments.</span>
            </h2>

            <p className="mt-3 hidden max-w-[390px] text-sm leading-6 text-[#f7e6df]/85 sm:block">
              Timeless ethnic wear for your most beautiful celebrations.
              Tradition meets modern elegance.
            </p>

            {/* Newsletter */}
            <p className="mt-3 text-[11px] font-medium tracking-wide text-[#f6d9c7]/90 sm:mt-4 sm:text-xs">
              Get early access to new drops &amp; festive sales
            </p>

            <form
              onSubmit={handleSubscribe}
              className="group mt-1.5 flex h-[40px] w-full max-w-[390px] items-center rounded-full border border-white/25 bg-white/[0.12] p-1 shadow-[inset_0_1px_3px_rgba(255,255,255,0.08)] backdrop-blur-2xl transition-all duration-300 hover:border-white/45 hover:bg-white/[0.16] sm:h-[49px]"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="min-w-0 flex-1 bg-transparent px-3 text-[12.5px] text-white outline-none placeholder:text-[#f7e5df]/65 sm:px-4 sm:text-[13px]"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f8ecdf] text-[#741d39] shadow-sm transition-all duration-300 hover:rotate-[-45deg] hover:bg-white sm:h-10 sm:w-10"
              >
                <ArrowRight size={16} className="sm:h-5 sm:w-5" />
              </button>
            </form>

            <p className="mt-1.5 text-[11px] tracking-wide text-[#f5dfd5]/70">
              {subscribed
                ? "You're on the list! Watch your inbox for our next drop."
                : "No spam — unsubscribe anytime."}
            </p>
          </div>

          {/* Navigation: Accordion on mobile, 4-column glass panel on sm+ */}
          <div className="relative divide-y divide-white/15 rounded-[16px] border border-white/[0.2] bg-white/[0.08] px-4 py-1 sm:grid sm:grid-cols-4 sm:gap-5 sm:divide-y-0 sm:rounded-[23px] sm:border-white/[0.25] sm:bg-gradient-to-br sm:from-white/[0.16] sm:to-white/[0.07] sm:p-7 sm:shadow-[inset_0_1px_1px_rgba(255,255,255,0.17),0_12px_35px_rgba(45,10,25,0.08)] sm:backdrop-blur-2xl">
            {navigation.map((section) => {
              const isOpen = openSection === section.title;

              return (
                <div key={section.title} className="flex flex-col items-start">
                  <button
                    type="button"
                    onClick={() => toggleSection(section.title)}
                    className="flex w-full items-center justify-between py-2.5 text-left sm:hidden"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-[14px] font-semibold tracking-wide text-[#f6d9c7]">
                      {section.title}
                    </span>
                    <ChevronDown
                      size={16}
                      className={`text-[#f6d9c7]/80 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <h4 className="mb-5 hidden font-serif text-[15px] font-semibold tracking-wide text-[#f6d9c7] sm:block">
                    {section.title}
                  </h4>

                  <div
                    className={`${
                      isOpen ? "flex pb-3" : "hidden"
                    } flex-col items-start gap-2 sm:flex sm:gap-[15px] sm:pb-0`}
                  >
                    {section.links.map(([label, href]) => (
                      <a
                        key={label}
                        href={href}
                        className="text-[12.5px] leading-5 text-[#fff0e8]/80 transition-all duration-300 hover:translate-x-1 hover:text-white sm:text-[13px]"
                      >
                        {label}
                      </a>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom divider */}
        <div className="relative mt-4 border-t border-white/[0.22] pt-3 sm:mt-8 sm:pt-5">
          <div className="flex flex-col items-center justify-between gap-2 sm:flex-row sm:gap-4">
            <p className="text-[11px] tracking-wide text-[#f5e5dc]/75 sm:text-xs">
              © 2026 BrideOne. All rights reserved.
            </p>

            <div className="flex items-center gap-5">
              <a
                href="/wishlist"
                aria-label="Wishlist"
                className="text-[#f9e8df]/80 transition-all duration-300 hover:-translate-y-1 hover:text-[#f2c2af]"
              >
                <Heart size={16} strokeWidth={1.7} className="sm:h-[18px] sm:w-[18px]" />
              </a>

              <a
                href="/contact"
                aria-label="Email"
                className="text-[#f9e8df]/80 transition-all duration-300 hover:-translate-y-1 hover:text-[#f2c2af]"
              >
                <Mail size={16} strokeWidth={1.7} className="sm:h-[18px] sm:w-[18px]" />
              </a>
            </div>

            <p className="hidden text-[11px] tracking-wide text-[#f5e5dc]/75 sm:block sm:text-xs">
              Made with love for every celebration.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
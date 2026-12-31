"use client";

import { useState, useRef, useEffect } from "react";
import {
  Filter as FilterIcon,
  ChevronDown,
  Sparkles,
  RotateCcw,
  ArrowRight,
  X,
  SlidersHorizontal,
} from "lucide-react";

export type FilterState = {
  category: string;
  budget: string;
  occasion: string;
  fabric: string;
  sortBy: string;
};

const DEFAULT_FILTERS: FilterState = {
  category: "All",
  budget: "Under ₹1,500",
  occasion: "Bridal",
  fabric: "All Fabrics",
  sortBy: "Recommended",
};

const OPTIONS = {
  category: ["All", "Lehengas", "Sarees", "Suits", "Sherwanis", "Indo-Western"],
  budget: [
    "All Prices",
    "Under ₹500",
    "Under ₹1,000",
    "Under ₹1,500",
    "Under ₹2,000",
    "Under ₹2,500",
    "Luxury (₹2,500+)",
  ],
  occasion: ["All", "Bridal", "Reception", "Sangeet", "Mehendi & Haldi", "Festive"],
  fabric: ["All Fabrics", "Silk", "Velvet", "Georgette", "Organza", "Chiffon", "Cotton"],
  sortBy: ["Recommended", "Newest First", "Price: Low to High", "Price: High to Low", "Best Sellers"],
};

const QUICK_PRESETS: { label: string; values: Partial<FilterState> }[] = [
  { label: "Bridal Under ₹1,500", values: { category: "Lehengas", budget: "Under ₹1,500", occasion: "Bridal" } },
  { label: "Mehendi & Haldi", values: { category: "All", occasion: "Mehendi & Haldi", fabric: "Georgette" } },
  { label: "Royal Velvet Edit", values: { category: "Lehengas", fabric: "Velvet", occasion: "Reception" } },
  { label: "Festive Sarees", values: { category: "Sarees", occasion: "Festive", budget: "Under ₹2,000" } },
];

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (val: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={ref} className="relative flex flex-col gap-1">
      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7a655e]">
        {label}
      </span>

      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex h-10 w-full items-center justify-between gap-2 rounded-xl border px-3 text-[13px] font-medium transition-all ${
          open
            ? "border-[#6d3345] bg-white text-[#3e1625] ring-2 ring-[#6d3345]/15"
            : "border-[#e3d8ce] bg-[#faf7f4] text-[#3e1625] hover:border-[#b99e94] hover:bg-white"
        }`}
      >
        <span className="flex min-w-0 items-center gap-2">
          <FilterIcon size={13} className="shrink-0 text-[#6d3345]" />
          <span className="truncate">{value}</span>
        </span>
        <ChevronDown
          size={14}
          className={`shrink-0 text-[#7a655e] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <ul className="absolute left-0 top-[calc(100%+6px)] z-30 max-h-60 w-full min-w-[180px] overflow-y-auto rounded-xl border border-[#e3d8ce] bg-white py-1 shadow-xl">
          {options.map((option) => (
            <li key={option}>
              <button
                type="button"
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
                className={`w-full px-3 py-1.5 text-left text-[13px] transition ${
                  option === value
                    ? "bg-[#f5eadd] font-semibold text-[#4b1b2c]"
                    : "text-[#3a2f2c] hover:bg-[#faf7f4]"
                }`}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Filter({
  onFilterChange,
  onApply,
}: {
  onFilterChange?: (filters: FilterState) => void;
  onApply?: (filters: FilterState) => void;
}) {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  const updateFilter = (key: keyof FilterState, value: string) => {
    const next = { ...filters, [key]: value };
    setFilters(next);
    onFilterChange?.(next);
  };

  const applyPreset = (values: Partial<FilterState>) => {
    const next = { ...filters, ...values };
    setFilters(next);
    onFilterChange?.(next);
  };

  const resetAll = () => {
    const cleared: FilterState = {
      category: "All",
      budget: "All Prices",
      occasion: "All",
      fabric: "All Fabrics",
      sortBy: "Recommended",
    };
    setFilters(cleared);
    onFilterChange?.(cleared);
  };

  const activeTags = (Object.entries(filters) as [keyof FilterState, string][]).filter(
    ([key, val]) =>
      key !== "sortBy" &&
      !["All", "All Prices", "All Fabrics"].includes(val)
  );

  return (
    <section className="w-full bg-[#f5eadd] px-3 pt-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px] rounded-3xl border border-[#e4d9ce] bg-[#fffdfb] p-5 shadow-[0_10px_28px_rgba(62,22,37,0.06)] sm:p-6 lg:p-7">
        {/* TOP HEADER */}
        <div className="flex flex-col justify-between gap-3 border-b border-[#efe6dc] pb-4 md:flex-row md:items-end">
          <div>
            <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8d4054]">
              <SlidersHorizontal size={13} />
              <span>Smart Finder</span>
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#3e1625] sm:text-2xl">
              Find Your Perfect Celebration Look
            </h3>
            <p className="mt-0.5 text-xs text-[#6b5a55] sm:text-sm">
              Narrow down by budget, occasion, and fabric to match your event effortlessly.
            </p>
          </div>

          <button
            type="button"
            onClick={resetAll}
            className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#e3d8ce] bg-[#faf7f4] px-3.5 py-1.5 text-xs font-semibold text-[#552234] transition hover:border-[#6d3345] hover:bg-white"
          >
            <RotateCcw size={12} />
            Reset All Filters
          </button>
        </div>

        {/* QUICK SMART PRESETS */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="mr-0.5 inline-flex items-center gap-1 text-xs font-medium text-[#7a655e]">
            <Sparkles size={12} className="text-[#8d4054]" />
            Quick Picks:
          </span>
          {QUICK_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(preset.values)}
              className="rounded-full border border-[#e7dcd2] bg-[#f7f2ec] px-3 py-1 text-xs font-medium text-[#4b1b2c] transition hover:border-[#6d3345] hover:bg-[#552234] hover:text-[#fff6ec]"
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* 5-COLUMN BALANCED DROPDOWN GRID */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <FilterSelect
            label="Category"
            value={filters.category}
            options={OPTIONS.category}
            onChange={(val) => updateFilter("category", val)}
          />
          <FilterSelect
            label="Budget"
            value={filters.budget}
            options={OPTIONS.budget}
            onChange={(val) => updateFilter("budget", val)}
          />
          <FilterSelect
            label="Occasion"
            value={filters.occasion}
            options={OPTIONS.occasion}
            onChange={(val) => updateFilter("occasion", val)}
          />
          <FilterSelect
            label="Fabric"
            value={filters.fabric}
            options={OPTIONS.fabric}
            onChange={(val) => updateFilter("fabric", val)}
          />
          <FilterSelect
            label="Sort By"
            value={filters.sortBy}
            options={OPTIONS.sortBy}
            onChange={(val) => updateFilter("sortBy", val)}
          />
        </div>

        {/* ACTIVE FILTERS + PRIMARY CTA BAR */}
        <div className="mt-5 flex flex-col justify-between gap-3 rounded-2xl border border-[#ece2d8] bg-[#f6f1eb] px-4 py-3 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7a655e]">
              Active:
            </span>

            {activeTags.length === 0 ? (
              <span className="text-xs text-[#6b5a55]">
                Showing all BrideOne collections
              </span>
            ) : (
              activeTags.map(([key, val]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() =>
                    updateFilter(
                      key,
                      key === "budget"
                        ? "All Prices"
                        : key === "fabric"
                        ? "All Fabrics"
                        : "All"
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-full border border-[#d8c8bd] bg-white px-2.5 py-0.5 text-xs font-medium text-[#3e1625] transition hover:border-[#6d3345] hover:text-[#6d3345]"
                >
                  <span className="capitalize text-[#8a756e]">{key}:</span>
                  <span>{val}</span>
                  <X size={11} />
                </button>
              ))
            )}
          </div>

          <button
            type="button"
            onClick={() => onApply?.(filters)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#6d3345] to-[#4b1b2c] px-5 py-2 text-xs font-medium text-[#fff6ec] shadow-md transition hover:brightness-110 sm:text-sm"
          >
            <span>Explore Matching Styles</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
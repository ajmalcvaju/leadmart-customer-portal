"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, SlidersHorizontal, LayoutGrid, List, X, Scale, CheckCircle2 } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { SOLUTION_CATEGORIES } from "@/lib/seed";
import { ProductCard } from "@/components/catalog/ProductCard";
import { ProductIllustration } from "@/components/brand/ProductIllustration";
import { formatINR } from "@/lib/money";

function ProductsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { products, compareIds, toggleCompare, clearCompare } = usePortal();

  const initialQ = searchParams.get("q") ?? "";
  const initialCat = searchParams.get("category") ?? "all";
  const initialSort = searchParams.get("sort") ?? "recommended";
  const compareOpenParam = searchParams.get("compare") === "open";

  const [query, setQuery] = useState(initialQ);
  const [category, setCategory] = useState(initialCat);
  const [selectedBrands, setSelectedBrands] = useState<string[]>(() => {
    const b = searchParams.get("brand");
    return b ? b.split(",") : [];
  });
  const [selectedCaps, setSelectedCaps] = useState<string[]>([]);
  const [maxPriceRupees, setMaxPriceRupees] = useState<number>(45000);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [installOnly, setInstallOnly] = useState<boolean>(() => searchParams.get("install") === "1");
  const [sortBy, setSortBy] = useState<string>(initialSort);
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [compareModalOpen, setCompareModalOpen] = useState(compareOpenParam);

  const syncUrl = (nextQ: string, nextCat: string, nextSort: string, nextBrands: string[]) => {
    const p = new URLSearchParams();
    if (nextQ.trim()) p.set("q", nextQ.trim());
    if (nextCat && nextCat !== "all") p.set("category", nextCat);
    if (nextSort && nextSort !== "recommended") p.set("sort", nextSort);
    if (nextBrands.length > 0) p.set("brand", nextBrands.join(","));
    const qs = p.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  const brands = useMemo(() => Array.from(new Set(products.map((p) => p.brand))), [products]);
  const capabilities = ["4K Ultra HD", "AI Detection", "PoE+ Powered", "Wi-Fi 6 / App"];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products
      .filter((p) => {
        if (category !== "all" && p.category !== category) return false;
        if (q) {
          const hay = `${p.name} ${p.brand} ${p.modelCode} ${p.shortSpecs.join(" ")} ${p.overview}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
        if (selectedCaps.length > 0 && !selectedCaps.every((c) => p.capabilities.includes(c))) return false;
        const minPrice = Math.min(...p.offers.map((o) => o.pricePaise));
        if (minPrice > maxPriceRupees * 100) return false;
        if (inStockOnly && !p.offers.some((o) => o.stock > 0)) return false;
        if (installOnly && !p.installAvailable) return false;
        return true;
      })
      .sort((a, b) => {
        const minA = Math.min(...a.offers.map((o) => o.pricePaise));
        const minB = Math.min(...b.offers.map((o) => o.pricePaise));
        if (sortBy === "price-asc") return minA - minB;
        if (sortBy === "price-desc") return minB - minA;
        if (sortBy === "rating") return b.rating - a.rating;
        return b.reviewCount - a.reviewCount;
      });
  }, [products, category, query, selectedBrands, selectedCaps, maxPriceRupees, inStockOnly, installOnly, sortBy]);

  const resetAll = () => {
    setQuery("");
    setCategory("all");
    setSelectedBrands([]);
    setSelectedCaps([]);
    setMaxPriceRupees(45000);
    setInStockOnly(false);
    setInstallOnly(false);
    setSortBy("recommended");
    router.replace("/products", { scroll: false });
  };

  const toggleBrand = (b: string) => {
    const next = selectedBrands.includes(b) ? selectedBrands.filter((x) => x !== b) : [...selectedBrands, b];
    setSelectedBrands(next);
    syncUrl(query, category, sortBy, next);
  };

  const comparedProducts = products.filter((p) => compareIds.includes(p.id));
  const allSpecKeys = Array.from(new Set(comparedProducts.flatMap((p) => Object.keys(p.specs))));

  const filterSidebar = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-base font-bold text-[#071735]">Filters</h2>
        <button type="button" onClick={resetAll} className="text-xs font-semibold text-[#075CCC] hover:underline">
          Reset All
        </button>
      </div>

      {/* Brands */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#475569]">Brand</h3>
        <div className="mt-2.5 space-y-2">
          {brands.map((b) => (
            <label key={b} className="flex cursor-pointer items-center gap-2 text-sm text-[#071735]">
              <input
                type="checkbox"
                checked={selectedBrands.includes(b)}
                onChange={() => toggleBrand(b)}
                className="h-4 w-4 rounded accent-[#075CCC]"
              />
              <span>{b}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="uppercase tracking-wider text-[#475569]">Max Price</span>
          <span className="font-mono-id text-[#075CCC]">{formatINR(maxPriceRupees * 100)}</span>
        </div>
        <input
          type="range"
          min={5000}
          max={45000}
          step={1000}
          value={maxPriceRupees}
          onChange={(e) => setMaxPriceRupees(Number(e.target.value))}
          aria-label="Maximum price filter"
          className="mt-2 w-full accent-[#075CCC]"
        />
        <div className="font-mono-id mt-1 flex justify-between text-[11px] text-[#64748B]">
          <span>₹5k</span>
          <span>₹45k</span>
        </div>
      </div>

      {/* Key Capabilities */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#475569]">Key Capability</h3>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {capabilities.map((cap) => {
            const active = selectedCaps.includes(cap);
            return (
              <button
                key={cap}
                type="button"
                onClick={() =>
                  setSelectedCaps((prev) => (active ? prev.filter((x) => x !== cap) : [...prev, cap]))
                }
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  active
                    ? "border-[#075CCC] bg-[#075CCC] text-white"
                    : "border-[#DCE6F5] bg-[#F6F9FF] text-[#334155] hover:border-[#075CCC]"
                }`}
              >
                {cap}
              </button>
            );
          })}
        </div>
      </div>

      {/* Availability */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#475569]">Availability</h3>
        <div className="mt-2.5 space-y-2 text-sm">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="h-4 w-4 rounded accent-[#10A657]"
            />
            <span>In Stock (Ready to Dispatch)</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={installOnly}
              onChange={(e) => setInstallOnly(e.target.checked)}
              className="h-4 w-4 rounded accent-[#FF7900]"
            />
            <span>Certified Installation Available</span>
          </label>
        </div>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-[#071735] sm:text-4xl">
            Security & Smart Tech <span className="text-[#075CCC]">Marketplace</span>
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            Compare verified multi-seller offers, genuine warranties, and certified installation options.
          </p>
        </div>

        <div className="relative w-full lg:max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475569]" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              syncUrl(e.target.value, category, sortBy, selectedBrands);
            }}
            placeholder="Search 4K CCTV, smart locks, PoE+ switches..."
            aria-label="Filter catalog by keyword"
            className="h-11 w-full rounded-full border border-[#DCE6F5] bg-white pl-10 pr-4 text-sm text-[#071735] outline-none focus:border-[#075CCC]"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={() => {
            setCategory("all");
            syncUrl(query, "all", sortBy, selectedBrands);
          }}
          className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
            category === "all"
              ? "bg-[#071735] text-white"
              : "border border-[#DCE6F5] bg-white text-[#334155] hover:border-[#075CCC]"
          }`}
        >
          All Categories
        </button>
        {SOLUTION_CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => {
              setCategory(cat.slug);
              syncUrl(query, cat.slug, sortBy, selectedBrands);
            }}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
              category === cat.slug
                ? "bg-[#071735] text-white"
                : "border border-[#DCE6F5] bg-white text-[#334155] hover:border-[#075CCC]"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Main Grid */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="lm-card sticky top-20 p-5">{filterSidebar}</div>
        </aside>

        {/* Product List Column */}
        <div className="lg:col-span-9">
          {/* Toolbar */}
          <div className="lm-card mb-5 flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-[#F6F9FF] px-3 py-1.5 text-xs font-semibold text-[#071735] lg:hidden"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
              </button>
              <p className="text-sm text-[#475569]">
                Showing <strong className="text-[#071735]">{filtered.length}</strong> verified products
              </p>
            </div>

            <div className="flex items-center gap-2">
              {compareIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCompareModalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF4FF] px-3 py-1.5 text-xs font-bold text-[#075CCC]"
                >
                  <Scale className="h-3.5 w-3.5" /> Compare ({compareIds.length})
                </button>
              )}

              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  syncUrl(query, category, e.target.value, selectedBrands);
                }}
                aria-label="Sort products"
                className="rounded-full border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-1.5 text-xs font-semibold text-[#071735]"
              >
                <option value="recommended">Sort: Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>

              <div className="hidden sm:inline-flex rounded-full border border-[#DCE6F5] bg-[#F6F9FF] p-0.5">
                <button
                  type="button"
                  onClick={() => setLayout("grid")}
                  aria-label="Grid view"
                  className={`rounded-full p-1.5 ${layout === "grid" ? "bg-[#071735] text-white" : "text-[#475569]"}`}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLayout("list")}
                  aria-label="List view"
                  className={`rounded-full p-1.5 ${layout === "list" ? "bg-[#071735] text-white" : "text-[#475569]"}`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Results or Empty Recovery State */}
          {filtered.length === 0 ? (
            <div className="lm-card flex flex-col items-center justify-center p-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EBF4FF] text-[#075CCC]">
                <Search className="h-6 w-6" />
              </div>
              <h2 className="font-display mt-4 text-xl font-bold text-[#071735]">No matching security products</h2>
              <p className="mt-1 max-w-md text-sm text-[#475569]">
                Try broadening your price ceiling, clearing a capability chip, or requesting a custom solution from our certified engineers.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={resetAll}
                  className="rounded-full bg-[#071735] px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Reset All Filters
                </button>
                <Link
                  href="/services/request"
                  className="rounded-full border border-[#DCE6F5] bg-white px-5 py-2.5 text-sm font-semibold text-[#075CCC]"
                >
                  Request Custom Solution
                </Link>
              </div>
            </div>
          ) : (
            <div className={layout === "grid" ? "grid gap-5 sm:grid-cols-2 xl:grid-cols-3" : "space-y-4"}>
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} layout={layout} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Sheet */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#071735]/50 backdrop-blur-xs lg:hidden" role="dialog" aria-modal="true">
          <div className="h-full w-full max-w-xs overflow-y-auto bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#EDF3FE] pb-3">
              <span className="font-display text-lg font-bold">Filter Catalog</span>
              <button type="button" onClick={() => setMobileFilterOpen(false)} aria-label="Close filters">
                <X className="h-5 w-5" />
              </button>
            </div>
            {filterSidebar}
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="mt-6 w-full rounded-full bg-[#071735] py-3 text-sm font-semibold text-white"
            >
              Show {filtered.length} Products
            </button>
          </div>
        </div>
      )}

      {/* Product Technical Spec Comparison Modal */}
      {compareModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#071735]/60 p-4 backdrop-blur-xs" role="dialog" aria-modal="true">
          <div className="max-h-[85vh] w-full max-w-5xl overflow-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EDF3FE] pb-4">
              <div>
                <h2 className="font-display text-xl font-extrabold text-[#071735]">
                  Product Specification Comparison
                </h2>
                <p className="text-xs text-[#475569]">
                  Side-by-side technical specs (distinct from multi-seller price offers on each product page).
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={clearCompare} className="text-xs font-semibold text-[#DC2626] hover:underline">
                  Clear All
                </button>
                <button
                  type="button"
                  onClick={() => setCompareModalOpen(false)}
                  aria-label="Close comparison"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F6F9FF]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {comparedProducts.length === 0 ? (
              <p className="py-10 text-center text-sm text-[#475569]">
                Select at least two products using &quot;Add to Compare&quot; to inspect technical differences.
              </p>
            ) : (
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                  <thead className="sticky top-0 z-10 bg-white shadow-[0_1px_0_#DCE6F5]">
                    <tr className="border-b border-[#DCE6F5]">
                      <th className="w-44 py-3 pr-4 text-xs font-bold uppercase text-[#475569]">Attribute</th>
                      {comparedProducts.map((p) => (
                        <th key={p.id} className="min-w-[180px] p-3 align-top">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#075CCC]">{p.brand}</span>
                            <button
                              type="button"
                              onClick={() => toggleCompare(p.id)}
                              className="text-xs text-[#64748B] hover:text-[#DC2626]"
                            >
                              Remove
                            </button>
                          </div>
                          <div className="my-2 flex h-20 items-center justify-center rounded-xl bg-[#F6F9FF] p-2">
                            <ProductIllustration type={p.illustrationType} className="h-16 w-16" />
                          </div>
                          <Link href={`/products/${p.slug}`} className="font-display text-sm font-bold text-[#071735] hover:text-[#075CCC]">
                            {p.name}
                          </Link>
                          <p className="font-mono-id mt-1 text-base font-extrabold text-[#071735]">
                            {formatINR(Math.min(...p.offers.map((o) => o.pricePaise)))}
                          </p>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDF3FE]">
                    <tr>
                      <td className="py-3 pr-4 font-semibold text-[#475569]">Model Code</td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="font-mono-id p-3 text-xs">{p.modelCode}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-semibold text-[#475569]">Warranty</td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-3 text-xs font-medium text-[#0A7B3F]">{p.warrantySummary}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-semibold text-[#475569]">Installation</td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-3 text-xs">
                          <span className="inline-flex items-center gap-1 font-semibold text-[#071735]">
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#10A657]" />
                            {p.installFeePaise ? formatINR(p.installFeePaise) : "Estimate pending"}
                          </span>
                        </td>
                      ))}
                    </tr>
                    {allSpecKeys.map((specKey) => {
                      const vals = comparedProducts.map((p) => p.specs[specKey] ?? "—");
                      const differs = new Set(vals).size > 1;
                      return (
                        <tr key={specKey} className={differs ? "lm-diff-flash" : ""}>
                          <td className="py-3 pr-4 font-semibold text-[#475569]">
                            {specKey}
                            {differs && (
                              <span className="ml-1.5 rounded-full bg-[#075CCC]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#075CCC]">
                                Differs
                              </span>
                            )}
                          </td>
                          {comparedProducts.map((p) => (
                            <td key={p.id} className="p-3 text-xs font-medium text-[#071735]">
                              {p.specs[specKey] ?? "—"}
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1280px] p-8"><div className="lm-skeleton h-96 rounded-3xl" /></div>}>
      <ProductsContent />
    </Suspense>
  );
}

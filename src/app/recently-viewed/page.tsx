"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Trash2, Clock } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { ProductCard } from "@/components/catalog/ProductCard";

export default function RecentlyViewedPage() {
  const { products, recentlyViewedIds, clearRecentlyViewed } = usePortal();
  const items = recentlyViewedIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
      <div className="lm-card mb-6 flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <div className="flex items-center gap-3">
          <Link href="/account" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3 py-1.5 text-xs font-semibold text-[#071735]">
            <ArrowLeft className="h-3.5 w-3.5" /> My Account
          </Link>
          <h1 className="font-display text-xl font-extrabold text-[#071735]">Recently Viewed Products</h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearRecentlyViewed}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FEECEC] px-4 py-1.5 text-xs font-bold text-[#B91C1C]"
          >
            <Trash2 className="h-3.5 w-3.5" /> Clear History
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="lm-card flex flex-col items-center justify-center p-12 text-center">
          <Clock className="h-10 w-10 text-[#075CCC]" />
          <h2 className="font-display mt-3 text-xl font-bold text-[#071735]">No recently viewed products</h2>
          <p className="mt-1 text-sm text-[#475569]">Products you inspect across the marketplace will appear here for quick comparison.</p>
          <Link href="/products" className="mt-5 rounded-full bg-[#071735] px-5 py-2.5 text-sm font-semibold text-white">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}

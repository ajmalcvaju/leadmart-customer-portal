"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Heart, Search, Bell, ShoppingCart } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { ProductIllustration } from "@/components/brand/ProductIllustration";
import { Badge } from "@/components/ui/Badge";
import { formatINR } from "@/lib/money";

export default function WishlistPage() {
  const { products, wishlistIds, toggleWishlist, addToCart, cart, pushToast } = usePortal();
  const [search, setSearch] = useState("");
  const [previewEmpty, setPreviewEmpty] = useState(false);

  const savedProducts = previewEmpty
    ? []
    : wishlistIds
        .map((id) => products.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p))
        .filter((p) => !search.trim() || p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
      <div className="lm-card mb-5 flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <div className="flex items-center gap-3">
          <Link href="/account" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> My Account
          </Link>
          <h1 className="font-display text-lg font-extrabold text-[#071735]">My Wishlist ({savedProducts.length})</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPreviewEmpty((v) => !v)}
            className="rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold text-[#475569]"
          >
            {previewEmpty ? "Show Saved Items" : "Preview Empty State"}
          </button>
          <Link href="/cart" className="rounded-full bg-[#071735] px-4 py-1.5 text-xs font-bold text-white">
            View Cart ({cart.reduce((s, c) => s + c.quantity, 0)})
          </Link>
        </div>
      </div>

      <div className="lm-card mb-6 flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search saved products..."
            className="w-full rounded-full border border-[#DCE6F5] bg-[#F6F9FF] py-2 pl-9 pr-4 text-sm"
          />
        </div>
        <Badge tone="install"><Bell className="h-3.5 w-3.5" /> Price Drop Alerts Active</Badge>
      </div>

      {savedProducts.length === 0 ? (
        <div className="lm-card flex flex-col items-center justify-center p-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EBF4FF] text-[#075CCC]">
            <Heart className="h-6 w-6" />
          </div>
          <h2 className="font-display mt-4 text-xl font-bold text-[#071735]">Empty Wishlist</h2>
          <p className="mt-1 max-w-sm text-sm text-[#475569]">
            Save CCTV kits, biometric locks, and PoE switches here for quick comparison and price-drop alerts.
          </p>
          <Link href="/products" className="mt-5 rounded-full bg-[#071735] px-6 py-2.5 text-sm font-bold text-white">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {savedProducts.map((p, idx) => {
            const bestOffer = p.offers.find((o) => o.stock > 0) ?? p.offers[0];
            const isAvailable = bestOffer.stock > 0;
            return (
              <div key={p.id} className="lm-card flex flex-col p-5">
                <div className="flex items-center justify-between">
                  <Badge tone={idx === 0 ? "confirmed" : isAvailable ? "info" : "danger"}>
                    {idx === 0 ? "₹1,500 Price Drop!" : isAvailable ? `In Stock • ${p.offers.length} Seller(s)` : "Out of Stock"}
                  </Badge>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(p.id)}
                    aria-label="Remove from wishlist"
                    className="text-[#DC2626] hover:scale-110 transition"
                  >
                    <Heart className="h-5 w-5 fill-current" />
                  </button>
                </div>

                <Link href={`/products/${p.slug}`} className="my-4 flex h-44 items-center justify-center rounded-2xl bg-[#F4F8FF] p-4">
                  <ProductIllustration type={p.illustrationType} className="h-36 w-40" />
                </Link>

                <p className="text-[11px] font-bold uppercase tracking-wider text-[#075CCC]">{p.brand}</p>
                <Link href={`/products/${p.slug}`} className="font-display mt-1 text-base font-bold text-[#071735] hover:text-[#075CCC]">
                  {p.name}
                </Link>
                <p className="font-mono-id mt-1 text-sm font-extrabold text-[#071735]">
                  {formatINR(bestOffer.pricePaise)}
                </p>

                <div className="mt-4 flex gap-2">
                  {isAvailable ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          addToCart({
                            productId: p.id,
                            variantId: bestOffer.variantId,
                            offerId: bestOffer.id,
                            quantity: 1,
                            purchaseMode: "product-only",
                            installQuotedPaise: null,
                          })
                        }
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#071735] py-2.5 text-xs font-bold text-white"
                      >
                        <ShoppingCart className="h-3.5 w-3.5" /> Add to Cart
                      </button>
                      <Link
                        href={`/products/${p.slug}`}
                        className="rounded-full border border-[#DCE6F5] px-4 py-2.5 text-xs font-bold text-[#075CCC]"
                      >
                        Details
                      </Link>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => pushToast("We will notify you when this item restocks.", "info")}
                      className="w-full rounded-full border border-[#DCE6F5] bg-[#F6F9FF] py-2.5 text-xs font-bold text-[#071735]"
                    >
                      Notify When Available
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

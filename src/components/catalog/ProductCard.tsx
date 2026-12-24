"use client";

import React from "react";
import Link from "next/link";
import { Heart, Star, ArrowRight, Wrench } from "lucide-react";
import type { Product } from "@/types/portal";
import { ProductIllustration } from "@/components/brand/ProductIllustration";
import { Badge } from "@/components/ui/Badge";
import { AddToCartButton } from "@/components/motion/AddToCartButton";
import { formatINR } from "@/lib/money";
import { usePortal } from "@/context/PortalContext";
import { t } from "@/lib/i18n";

export function ProductCard({
  product,
  layout = "grid",
}: {
  product: Product;
  layout?: "grid" | "list";
}) {
  const { wishlistIds, toggleWishlist, addToCart, compareIds, toggleCompare, locale } = usePortal();

  const inWishlist = wishlistIds.includes(product.id);
  const inCompare = compareIds.includes(product.id);

  const availableOffers = product.offers.filter((o) => o.stock > 0);
  const allPrices = product.offers.map((o) => o.pricePaise);
  const minPrice = Math.min(...allPrices);
  const maxPrice = Math.max(...allPrices);
  const hasMultiplePrices = minPrice !== maxPrice;
  const sellerCount = new Set(product.offers.map((o) => o.sellerId)).size;
  const bestOffer = availableOffers[0] ?? product.offers[0];
  const isInStock = availableOffers.length > 0;

  const handleQuickAdd = () => {
    if (!bestOffer || !isInStock) return;
    addToCart({
      productId: product.id,
      variantId: bestOffer.variantId,
      offerId: bestOffer.id,
      quantity: 1,
      purchaseMode: "product-only",
      installQuotedPaise: null,
    });
  };

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--lm-cx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--lm-cy", `${e.clientY - rect.top}px`);
  };

  if (layout === "list") {
    return (
      <article
        onPointerMove={handleCardPointerMove}
        className="group lm-card lm-card-interactive lm-card-specular flex flex-col gap-5 p-4 sm:flex-row sm:items-center"
      >
        <Link
          href={`/products/${product.slug}`}
          className="relative flex h-44 w-full shrink-0 items-center justify-center rounded-2xl bg-[#F4F8FF] p-4 sm:h-40 sm:w-48"
        >
          {product.badge && (
            <Badge tone="info" className="absolute left-3 top-3">
              {product.badge}
            </Badge>
          )}
          <div className="lm-art-lift h-32 w-32">
            <ProductIllustration type={product.illustrationType} className="h-full w-full" />
          </div>
        </Link>

        <div className="flex flex-1 flex-col justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold uppercase tracking-wider text-[#075CCC]">{product.brand}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF7E6] px-2 py-0.5 font-semibold text-[#9A5B00]">
                <Star className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" /> {product.rating.toFixed(1)}
              </span>
              <Badge tone={isInStock ? "confirmed" : "danger"}>{isInStock ? "In Stock" : "Out of Stock"}</Badge>
            </div>
            <Link href={`/products/${product.slug}`} className="mt-1.5 block font-display text-lg font-bold text-[#071735] hover:text-[#075CCC]">
              {product.name}
            </Link>
            <p className="mt-1 text-sm text-[#475569]">{product.shortSpecs.join(" • ")}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EDF3FE] pt-3">
            <div>
              <p className="font-mono-id text-xl font-extrabold text-[#071735]">
                {hasMultiplePrices && <span className="mr-1 font-sans text-xs font-semibold text-[#475569]">From</span>}
                {formatINR(minPrice)}
              </p>
              <Link href={`/products/${product.slug}#sellers`} className="text-xs font-semibold text-[#075CCC] hover:underline">
                {sellerCount > 1 ? `${t(locale, "action.compareSellers")} (${sellerCount})` : bestOffer.sellerName}
              </Link>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleCompare(product.id)}
                className={`lm-btn-press rounded-full border px-3.5 py-2 text-xs font-semibold ${
                  inCompare ? "border-[#075CCC] bg-[#EBF4FF] text-[#075CCC]" : "border-[#DCE6F5] text-[#475569]"
                }`}
              >
                {inCompare ? "Comparing" : "+ Compare"}
              </button>
              <AddToCartButton
                onAdd={handleQuickAdd}
                disabled={!isInStock}
                label={t(locale, "action.addToCart")}
                confirmedLabel={t(locale, "action.added")}
                className="min-h-[40px] px-4 text-xs"
              />
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      onPointerMove={handleCardPointerMove}
      className="group lm-card lm-card-interactive lm-card-specular flex flex-col overflow-hidden p-4"
    >
      <div className="relative flex aspect-[4/3] items-center justify-center rounded-2xl border border-[#E6EEF9] bg-gradient-to-b from-[#FFFFFF] to-[#EEF4FF] p-4">
        {product.badge && (
          <Badge tone="info" className="absolute left-3 top-3 z-10">
            {product.badge}
          </Badge>
        )}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={inWishlist ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`lm-btn-press absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border transition ${
            inWishlist
              ? "border-[#FAC7C7] bg-[#FEECEC] text-[#DC2626]"
              : "border-[#DCE6F5] bg-white text-[#475569] hover:text-[#DC2626]"
          }`}
        >
          <Heart className={`h-4 w-4 ${inWishlist ? "fill-current" : ""}`} />
        </button>

        <Link href={`/products/${product.slug}`} className="flex h-full w-full items-center justify-center">
          <div className="lm-art-lift h-36 w-40">
            <ProductIllustration type={product.illustrationType} className="h-full w-full" />
          </div>
        </Link>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-bold uppercase tracking-wider text-[#075CCC]">{product.brand}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF7E6] px-2 py-0.5 font-semibold text-[#9A5B00]">
            <Star className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" /> {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="mt-1.5 line-clamp-2 font-display text-[16px] font-bold leading-snug text-[#071735] hover:text-[#075CCC]"
        >
          {product.name}
        </Link>

        <p className="mt-1.5 line-clamp-1 text-xs text-[#475569]">{product.shortSpecs.join(" • ")}</p>

        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <Badge tone={isInStock ? "confirmed" : "danger"}>{isInStock ? "In Stock" : "Out of Stock"}</Badge>
          {product.installAvailable && (
            <Badge tone="install">
              <Wrench className="h-3 w-3" /> Install Ready
            </Badge>
          )}
        </div>

        <div className="mt-auto pt-4">
          <div className="flex items-baseline justify-between gap-2 border-t border-[#EDF3FE] pt-3">
            <div>
              <p className="font-mono-id text-lg font-extrabold text-[#071735]">
                {hasMultiplePrices && (
                  <span className="mr-1 font-sans text-[11px] font-semibold text-[#475569]">From</span>
                )}
                {formatINR(minPrice)}
              </p>
              <Link href={`/products/${product.slug}#sellers`} className="text-xs font-semibold text-[#075CCC] hover:underline">
                {sellerCount > 1 ? `${t(locale, "action.compareSellers")} (${sellerCount})` : bestOffer.sellerName}
              </Link>
            </div>
            <AddToCartButton
              onAdd={handleQuickAdd}
              disabled={!isInStock}
              label="Add"
              confirmedLabel={t(locale, "action.added")}
              className="h-10 px-4 text-xs"
            />
          </div>

          <div className="mt-3 flex items-center justify-between text-xs">
            <label className="inline-flex cursor-pointer items-center gap-1.5 text-[#475569] hover:text-[#071735]">
              <input
                type="checkbox"
                checked={inCompare}
                onChange={() => toggleCompare(product.id)}
                className="h-3.5 w-3.5 rounded border-[#CBD5E1] accent-[#075CCC]"
              />
              <span>{inCompare ? "Added to Compare" : "Add to Compare"}</span>
            </label>
            <Link
              href={`/products/${product.slug}`}
              className="inline-flex items-center gap-1 font-semibold text-[#071735] hover:text-[#075CCC]"
            >
              Details <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

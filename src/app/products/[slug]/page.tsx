"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Heart,
  Share2,
  Star,
  CheckCircle2,
  AlertTriangle,
  Truck,
  Wrench,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  ShoppingCart,
  Minus,
  Plus,
} from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { ProductIllustration } from "@/components/brand/ProductIllustration";
import { Badge } from "@/components/ui/Badge";
import { formatINR } from "@/lib/money";
import { checkPinServiceability } from "@/lib/serviceability";

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const {
    products,
    location,
    wishlistIds,
    toggleWishlist,
    addToCart,
    recordProductView,
    updateServiceDraft,
    pushToast,
  } = usePortal();

  const product = useMemo(
    () => products.find((p) => p.slug === params.slug) ?? products[0],
    [products, params.slug]
  );

  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[1]?.id ?? product.variants[0].id
  );
  const variantOffers = useMemo(
    () => product.offers.filter((o) => o.variantId === selectedVariantId),
    [product, selectedVariantId]
  );

  const [selectedOfferId, setSelectedOfferId] = useState(
    variantOffers[0]?.id ?? product.offers[0].id
  );

  useEffect(() => {
    recordProductView(product.id);
  }, [product.id, recordProductView]);

  useEffect(() => {
    const first = variantOffers[0] ?? product.offers[0];
    if (first && !variantOffers.some((o) => o.id === selectedOfferId)) {
      setSelectedOfferId(first.id);
    }
  }, [variantOffers, product.offers, selectedOfferId]);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const activeOffer =
    product.offers.find((o) => o.id === selectedOfferId) ?? variantOffers[0] ?? product.offers[0];

  const [purchaseMode, setPurchaseMode] = useState<"product-only" | "product-plus-install" | "install-only">(
    "product-plus-install"
  );
  const [pinInput, setPinInput] = useState(location.pinCode);
  const [preferredDate, setPreferredDate] = useState("2026-12-26");
  const [installNotes, setInstallNotes] = useState("");
  const [qty, setQty] = useState(1);
  const [activeThumb, setActiveThumb] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<string>("overview");

  const serviceability = checkPinServiceability(pinInput);
  const inWishlist = wishlistIds.includes(product.id);
  const isOutOfStock = activeOffer.stock <= 0;
  const alternativeInStockOffer = variantOffers.find((o) => o.stock > 0);

  const discountPct =
    activeVariant.mrpPaise > activeOffer.pricePaise
      ? Math.round(((activeVariant.mrpPaise - activeOffer.pricePaise) / activeVariant.mrpPaise) * 100)
      : 0;

  const handleAddToCart = (goToCheckout = false) => {
    if (purchaseMode === "install-only") {
      updateServiceDraft({
        step: 1,
        category: product.category,
        equipmentOwnership: "already-owned",
        linkedProductName: product.name,
        pinCode: pinInput,
        preferredDate,
        notes: installNotes,
      });
      router.push("/services/request?mode=already-owned");
      return;
    }
    if (isOutOfStock) {
      pushToast("Selected seller is out of stock. Choose an available seller below.", "warning");
      return;
    }
    addToCart({
      productId: product.id,
      variantId: activeVariant.id,
      offerId: activeOffer.id,
      quantity: qty,
      purchaseMode: purchaseMode === "product-plus-install" ? "product-plus-install" : "product-only",
      installationSlot: purchaseMode === "product-plus-install" ? `${preferredDate} • 10:30 AM` : undefined,
      installationNotes: installNotes || undefined,
      installQuotedPaise: purchaseMode === "product-plus-install" ? product.installFeePaise : null,
    });
    if (goToCheckout) {
      router.push("/cart");
    }
  };

  const accessories = product.accessoryIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#475569]">
        <Link href="/" className="hover:text-[#075CCC]">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-[#075CCC]">Products</Link>
        <span>/</span>
        <Link href={`/products?category=${product.category}`} className="capitalize hover:text-[#075CCC]">
          {product.category.replace(/-/g, " ")}
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#071735]">{product.name}</span>
      </nav>

      {/* Main 2-Column Editorial Layout */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Inspection Gallery */}
        <div className="lg:col-span-6">
          <div className="lm-card sticky top-20 p-5">
            <div className="flex items-center justify-between">
              <Badge tone={isOutOfStock ? "danger" : "confirmed"}>
                {isOutOfStock ? "Out of Stock (Selected Seller)" : `In Stock • ${activeOffer.stock} Units Ready`}
              </Badge>
              <span className="font-mono-id text-xs text-[#475569]">SKU: {activeVariant.sku}</span>
            </div>

            <div className="mt-4 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-[#E6EEF9] bg-gradient-to-b from-[#FFFFFF] to-[#EEF4FF] p-8">
              <div key={activeThumb} className="lm-page-enter flex items-center justify-center">
                <ProductIllustration
                  type={
                    activeThumb === 0
                      ? product.illustrationType
                      : activeThumb === 1
                      ? "networking-wifi"
                      : activeThumb === 2
                      ? "smart-home"
                      : "cctv-surveillance"
                  }
                  className="h-64 w-72 transition-transform duration-300 hover:scale-105"
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-3">
              {[0, 1, 2, 3].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveThumb(idx)}
                  aria-label={`View gallery angle ${idx + 1}`}
                  className={`flex aspect-[4/3] items-center justify-center rounded-xl border p-2 transition ${
                    activeThumb === idx
                      ? "border-2 border-[#075CCC] bg-[#EBF4FF]"
                      : "border-[#DCE6F5] bg-[#F6F9FF] hover:border-[#075CCC]"
                  }`}
                >
                  <ProductIllustration
                    type={
                      idx === 0
                        ? product.illustrationType
                        : idx === 1
                        ? "networking-wifi"
                        : idx === 2
                        ? "smart-home"
                        : "cctv-surveillance"
                    }
                    className="h-12 w-14"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Buying & Installation Panel */}
        <div className="space-y-5 lg:col-span-6">
          <div className="lm-card p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="info">{product.brand} Official</Badge>
                <span className="font-mono-id text-xs text-[#475569]">Model: {product.modelCode}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                  className={`flex h-9 w-9 items-center justify-center rounded-full border ${
                    inWishlist ? "border-[#FAC7C7] bg-[#FEECEC] text-[#DC2626]" : "border-[#DCE6F5] text-[#475569]"
                  }`}
                >
                  <Heart className={`h-4 w-4 ${inWishlist ? "fill-current" : ""}`} />
                </button>
                <button
                  type="button"
                  onClick={() => pushToast("Product link copied to clipboard.", "info")}
                  aria-label="Share product"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE6F5] text-[#475569] hover:text-[#075CCC]"
                >
                  <Share2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <h1 className="font-display mt-3 text-2xl font-extrabold text-[#071735] sm:text-3xl">
              {product.name}
            </h1>

            <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF7E6] px-2.5 py-1 font-bold text-[#9A5B00]">
                <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" /> {product.rating.toFixed(1)}
              </span>
              <span className="font-semibold text-[#075CCC]">{product.reviewCount} Verified Reviews</span>
              <Badge tone="confirmed">{product.warrantySummary}</Badge>
            </div>

            {/* Price Block */}
            <div className="mt-5 rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-mono-id text-3xl font-extrabold text-[#071735]">
                  {formatINR(activeOffer.pricePaise)}
                </span>
                {discountPct > 0 && (
                  <>
                    <span className="font-mono-id text-sm text-[#64748B] line-through">
                      {formatINR(activeVariant.mrpPaise)}
                    </span>
                    <Badge tone="install">{discountPct}% OFF</Badge>
                  </>
                )}
              </div>
              <p className="mt-1 text-xs text-[#475569]">
                Incl. 18% GST • Selected Seller: <strong className="text-[#071735]">{activeOffer.sellerName}</strong>{" "}
                ({activeOffer.deliveryChargePaise === 0 ? "FREE Delivery" : `+${formatINR(activeOffer.deliveryChargePaise)} Delivery`})
              </p>
            </div>

            {/* Variant Selector */}
            {product.variants.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#475569]">Select Variant</p>
                <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {product.variants.map((v) => {
                    const active = v.id === activeVariant.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVariantId(v.id)}
                        className={`rounded-2xl border p-3 text-left transition ${
                          active
                            ? "border-2 border-[#075CCC] bg-[#EBF4FF]"
                            : "border-[#DCE6F5] bg-white hover:border-[#075CCC]"
                        }`}
                      >
                        <p className="text-xs font-bold text-[#071735]">{v.label}</p>
                        <p className="font-mono-id mt-0.5 text-sm font-extrabold text-[#075CCC]">
                          {formatINR(v.pricePaise)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Purchase & Installation Mode */}
            <div className="mt-5 rounded-2xl border border-[#DCE6F5] bg-[#F8FBFF] p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-[#071735]">
                  Purchase & Installation Mode
                </p>
                <Badge tone="confirmed">Certified Engineers</Badge>
              </div>

              <div className="relative mt-3 grid grid-cols-3 rounded-full border border-[#DCE6F5] bg-white p-1">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1 top-1 left-1 w-[calc(33.333%-3px)] rounded-full bg-[#071735] transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transform: `translateX(${
                      purchaseMode === "product-only" ? 0 : purchaseMode === "product-plus-install" ? 100 : 200
                    }%)`,
                  }}
                />
                {(
                  [
                    { id: "product-only", label: "Product Only" },
                    { id: "product-plus-install", label: "Product + Install" },
                    { id: "install-only", label: "Install Only" },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={purchaseMode === m.id}
                    onClick={() => setPurchaseMode(m.id)}
                    className={`relative z-10 min-h-[38px] rounded-full px-2 py-2 text-xs font-bold transition-colors ${
                      purchaseMode === m.id ? "text-white" : "text-[#475569] hover:text-[#071735]"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {purchaseMode !== "product-only" && (
                <div className="mt-3 space-y-3 border-t border-[#DCE6F5] pt-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="pdp-date" className="text-[11px] font-semibold text-[#475569]">
                        Preferred Visit Date
                      </label>
                      <input
                        id="pdp-date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#DCE6F5] bg-white px-3 py-2 text-xs text-[#071735]"
                      />
                    </div>
                    <div>
                      <label htmlFor="pdp-notes" className="text-[11px] font-semibold text-[#475569]">
                        Site / Cabling Notes (Optional)
                      </label>
                      <input
                        id="pdp-notes"
                        value={installNotes}
                        onChange={(e) => setInstallNotes(e.target.value)}
                        placeholder="e.g. Concealed PVC conduit, existing router"
                        className="mt-1 w-full rounded-xl border border-[#DCE6F5] bg-white px-3 py-2 text-xs text-[#071735]"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    {product.installFeePaise !== null ? (
                      <p className="text-[#334155]">
                        Product: <strong className="font-mono-id">{formatINR(activeOffer.pricePaise)}</strong> + Standard Installation:{" "}
                        <strong className="font-mono-id text-[#075CCC]">{formatINR(product.installFeePaise)}</strong>
                      </p>
                    ) : (
                      <p className="font-semibold text-[#B85000]">
                        Installation: Estimate pending (excluded from payable hardware total until site quote is approved)
                      </p>
                    )}
                    <Link href={`/services/request?category=${product.category}`} className="font-semibold text-[#075CCC] hover:underline">
                      Need Custom Quote?
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* PIN Serviceability Check */}
            <div className="mt-4">
              <div className="flex gap-2">
                <input
                  value={pinInput}
                  maxLength={6}
                  onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ""))}
                  aria-label="Check PIN code serviceability"
                  placeholder="Enter 6-digit PIN"
                  className="font-mono-id flex-1 rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2 text-sm text-[#071735]"
                />
                <span className="inline-flex items-center rounded-xl border border-[#DCE6F5] bg-white px-3 text-xs font-semibold text-[#475569]">
                  {serviceability.city}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge tone={serviceability.deliveryAvailable ? "confirmed" : "danger"}>
                  <Truck className="h-3.5 w-3.5" />
                  Delivery: {serviceability.deliveryAvailable ? serviceability.estDeliveryDays : "Unavailable"}
                </Badge>
                <Badge tone={serviceability.installationAvailable ? "confirmed" : "warning"}>
                  <Wrench className="h-3.5 w-3.5" />
                  Installation: {serviceability.installationAvailable ? "Certified Technician Available" : "Not yet active in this PIN"}
                </Badge>
              </div>
            </div>

            {/* Out of stock guard with alternative seller suggestion */}
            {isOutOfStock && (
              <div className="mt-4 rounded-2xl border border-[#FAC7C7] bg-[#FEECEC] p-3.5 text-xs text-[#B91C1C]">
                <p className="font-bold flex items-center gap-1.5">
                  <AlertTriangle className="h-4 w-4" /> This variant/seller is currently out of stock.
                </p>
                {alternativeInStockOffer ? (
                  <button
                    type="button"
                    onClick={() => setSelectedOfferId(alternativeInStockOffer.id)}
                    className="mt-2 rounded-full bg-[#071735] px-3.5 py-1.5 text-xs font-semibold text-white"
                  >
                    Switch to {alternativeInStockOffer.sellerName} ({formatINR(alternativeInStockOffer.pricePaise)})
                  </button>
                ) : (
                  <p className="mt-1">Select another variant above or save to wishlist for restock alerts.</p>
                )}
              </div>
            )}

            {/* Primary Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {purchaseMode !== "install-only" && (
                <div className="inline-flex h-12 items-center rounded-full border border-[#DCE6F5] bg-[#F6F9FF] px-2">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="font-mono-id w-8 text-center text-sm font-bold">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => handleAddToCart(false)}
                disabled={isOutOfStock && purchaseMode !== "install-only"}
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border-2 border-[#071735] bg-white px-5 text-sm font-bold text-[#071735] hover:bg-[#F6F9FF] disabled:opacity-40"
              >
                <ShoppingCart className="h-4 w-4" />
                {purchaseMode === "install-only" ? "Book Installation Only" : "Add to Cart"}
              </button>

              {purchaseMode !== "install-only" && (
                <button
                  type="button"
                  onClick={() => handleAddToCart(true)}
                  disabled={isOutOfStock}
                  className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-gradient-to-r from-[#071735] to-[#075CCC] px-5 text-sm font-bold text-white shadow-md hover:brightness-110 disabled:opacity-40"
                >
                  Buy Now
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Compare Verified Sellers Section */}
      <section id="sellers" className="lm-card mt-8 p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <Badge tone="info">Multi-Seller Marketplace</Badge>
            <h2 className="font-display mt-2 text-2xl font-extrabold text-[#071735]">
              Compare Verified Sellers ({variantOffers.length} Offer{variantOffers.length !== 1 ? "s" : ""})
            </h2>
          </div>
          <p className="text-xs text-[#475569]">All sellers include genuine GST invoice & manufacturer warranty.</p>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {variantOffers.map((offer) => {
            const selected = offer.id === activeOffer.id;
            const totalPayable = offer.pricePaise + offer.deliveryChargePaise;
            const unavailable = offer.stock <= 0;
            return (
              <div
                key={offer.id}
                className={`rounded-2xl border p-5 transition ${
                  selected
                    ? "border-2 border-[#075CCC] bg-[#F6F9FF]"
                    : "border-[#DCE6F5] bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  {offer.badge ? (
                    <Badge tone={offer.badge === "Lowest Total Price" ? "confirmed" : offer.badge === "Fastest Delivery" ? "install" : "info"}>
                      {offer.badge}
                    </Badge>
                  ) : (
                    <Badge tone={unavailable ? "danger" : "neutral"}>{unavailable ? "Out of Stock" : "Verified Offer"}</Badge>
                  )}
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF7E6] px-2 py-0.5 text-xs font-bold text-[#9A5B00]">
                    <Star className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" /> {offer.rating.toFixed(1)}
                  </span>
                </div>

                <h3 className="font-display mt-3 flex items-center gap-1.5 text-base font-bold text-[#071735]">
                  {offer.sellerName}
                  <ShieldCheck className="h-4 w-4 text-[#075CCC]" />
                </h3>
                <p className="text-xs text-[#475569]">
                  {offer.sellerCity} • {unavailable ? "0 In Stock" : `${offer.stock} In Stock`}
                </p>

                <dl className="mt-4 space-y-1.5 border-t border-[#EDF3FE] pt-3 text-xs">
                  <div className="flex justify-between">
                    <dt className="text-[#475569]">Product Price</dt>
                    <dd className="font-mono-id font-semibold text-[#071735]">{formatINR(offer.pricePaise)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#475569]">Delivery</dt>
                    <dd className={`font-mono-id font-semibold ${offer.deliveryChargePaise === 0 ? "text-[#0A7B3F]" : "text-[#071735]"}`}>
                      {offer.deliveryChargePaise === 0 ? "FREE" : formatINR(offer.deliveryChargePaise)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#475569]">Est. Delivery</dt>
                    <dd className="font-semibold text-[#071735]">{offer.estDeliveryLabel}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#475569]">Warranty</dt>
                    <dd className="font-medium text-[#334155]">{offer.warrantyLabel}</dd>
                  </div>
                  <div className="flex justify-between border-t border-[#EDF3FE] pt-2 text-sm font-extrabold">
                    <dt className="text-[#071735]">Total Payable</dt>
                    <dd className="font-mono-id text-[#071735]">{formatINR(totalPayable)}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  disabled={unavailable}
                  onClick={() => setSelectedOfferId(offer.id)}
                  className={`lm-btn-press mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-bold transition ${
                    selected
                      ? "bg-[#071735] text-white shadow-sm"
                      : "border border-[#DCE6F5] bg-[#F6F9FF] text-[#071735] hover:border-[#075CCC]"
                  } disabled:opacity-40`}
                >
                  {selected && (
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="#10A657" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="lm-check-draw" />
                    </svg>
                  )}
                  <span>{unavailable ? "Unavailable" : selected ? "Selected Seller" : "Select Seller"}</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Product Specifications & Details Accordions */}
      <section className="lm-card mt-6 p-6">
        <h2 className="font-display text-xl font-extrabold text-[#071735]">Product Specifications & Details</h2>
        <div className="mt-4 space-y-2.5">
          {[
            {
              id: "overview",
              title: "Product Overview & Key Features",
              content: <p className="text-sm leading-relaxed text-[#475569]">{product.overview}</p>,
            },
            {
              id: "specs",
              title: "Technical Specifications & Compatibility",
              content: (
                <div className="grid gap-4 md:grid-cols-2">
                  <dl className="space-y-2 text-sm">
                    {Object.entries(product.specs).map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4 border-b border-[#EDF3FE] pb-1.5">
                        <dt className="font-semibold text-[#475569]">{k}</dt>
                        <dd className="text-right font-medium text-[#071735]">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div>
                    <p className="text-xs font-bold uppercase text-[#475569]">Verified Compatibility</p>
                    <ul className="mt-2 space-y-1.5 text-sm text-[#071735]">
                      {product.compatibility.map((c) => (
                        <li key={c} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-[#10A657]" /> {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ),
            },
            {
              id: "box",
              title: "Package Contents & Warranty",
              content: (
                <div className="space-y-2 text-sm text-[#334155]">
                  <p className="font-semibold text-[#0A7B3F]">{product.warrantySummary}</p>
                  <ul className="list-disc pl-5 space-y-1">
                    {product.boxContents.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ),
            },
            {
              id: "reviews",
              title: `Customer Reviews (${product.reviewCount})`,
              content:
                product.reviews.length > 0 ? (
                  <div className="space-y-3">
                    {product.reviews.map((r) => (
                      <div key={r.id} className="rounded-xl bg-white p-3.5 border border-[#EDF3FE]">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-[#071735]">{r.author} • {r.city}</span>
                          <span className="text-[#475569]">{r.date}</span>
                        </div>
                        <p className="mt-1 text-sm font-bold text-[#071735]">{r.title}</p>
                        <p className="mt-0.5 text-sm text-[#475569]">{r.comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-[#475569]">Verified customer reviews appear here after delivery & installation handover.</p>
                ),
            },
          ].map((sec) => {
            const isOpen = openAccordion === sec.id;
            return (
              <div key={sec.id} className="rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF]">
                <button
                  type="button"
                  onClick={() => setOpenAccordion(isOpen ? "" : sec.id)}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-left text-sm font-bold text-[#071735]"
                >
                  <span>{sec.title}</span>
                  {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>
                {isOpen && <div className="border-t border-[#DCE6F5] px-4 py-4">{sec.content}</div>}
              </div>
            );
          })}
        </div>
      </section>

      {/* Recommended Accessories */}
      {accessories.length > 0 && (
        <section className="lm-card mt-6 p-6">
          <h2 className="font-display text-xl font-extrabold text-[#071735]">Recommended Accessories</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {accessories.map((acc) => (
              <Link
                key={acc.id}
                href={`/products/${acc.slug}`}
                className="flex items-center gap-3.5 rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-3.5 hover:border-[#075CCC]"
              >
                <div className="h-14 w-14 shrink-0 rounded-xl bg-white p-1.5">
                  <ProductIllustration type={acc.illustrationType} />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#071735]">{acc.name}</p>
                  <p className="font-mono-id text-xs font-extrabold text-[#075CCC]">
                    {formatINR(Math.min(...acc.offers.map((o) => o.pricePaise)))}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

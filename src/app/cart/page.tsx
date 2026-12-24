"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Store, Minus, Plus, CheckCircle2, ShoppingBag, ArrowRight, ShieldCheck, AlertTriangle } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { ProductIllustration } from "@/components/brand/ProductIllustration";
import { Badge } from "@/components/ui/Badge";
import { calculateCartTotals, formatINR, validateCoupon } from "@/lib/money";

export default function CartPage() {
  const router = useRouter();
  const {
    products,
    cart,
    savedForLater,
    couponCode,
    setCouponCode,
    updateCartQty,
    removeFromCart,
    toggleCartInstall,
    saveItemForLater,
    moveSavedToCart,
    toggleWishlist,
    addToCart,
    isAuthenticated,
    openAuthModal,
  } = usePortal();

  const [couponInput, setCouponInput] = useState(couponCode);
  const [couponFeedback, setCouponFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const enrichedCart = useMemo(() => {
    return cart
      .map((ci) => {
        const product = products.find((p) => p.id === ci.productId);
        if (!product) return null;
        const variant = product.variants.find((v) => v.id === ci.variantId) ?? product.variants[0];
        const offer = product.offers.find((o) => o.id === ci.offerId) ?? product.offers[0];
        return { ci, product, variant, offer };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [cart, products]);

  // Group by verified seller
  const sellerGroups = useMemo(() => {
    const map = new Map<string, { sellerName: string; deliveryPaise: number; eta: string; items: typeof enrichedCart }>();
    for (const row of enrichedCart) {
      const existing = map.get(row.offer.sellerId);
      if (existing) {
        existing.items.push(row);
      } else {
        map.set(row.offer.sellerId, {
          sellerName: row.offer.sellerName,
          deliveryPaise: row.offer.deliveryChargePaise,
          eta: row.offer.estDeliveryLabel,
          items: [row],
        });
      }
    }
    return Array.from(map.entries());
  }, [enrichedCart]);

  const hasUnavailableItem = enrichedCart.some((r) => r.offer.stock <= 0);

  const totals = useMemo(() => {
    const seenSellerDelivery = new Set<string>();
    return calculateCartTotals({
      lines: enrichedCart.map((r) => {
        const deliveryChargePaise = seenSellerDelivery.has(r.offer.sellerId) ? 0 : r.offer.deliveryChargePaise;
        seenSellerDelivery.add(r.offer.sellerId);
        return {
          unitPricePaise: r.offer.pricePaise,
          quantity: r.ci.quantity,
          deliveryChargePaise,
          purchaseMode: r.ci.purchaseMode,
          installQuotedPaise: r.ci.installQuotedPaise,
        };
      }),
      couponCode,
    });
  }, [enrichedCart, couponCode]);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateCoupon(couponInput, totals.hardwareSubtotalPaise);
    setCouponFeedback({ ok: res.valid, msg: res.message });
    if (res.valid) setCouponCode(res.code);
    else setCouponCode("");
  };

  const handleProceed = () => {
    if (hasUnavailableItem) return;
    if (!isAuthenticated) {
      openAuthModal("Sign in with OTP to confirm your delivery address and pay securely via Razorpay.", "/checkout/address");
      return;
    }
    router.push("/checkout/address");
  };

  const accessories = products.filter((p) => p.id === "prod-tplink-poe-8" || p.id === "prod-matter-hub");

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-[#071735]">Shopping Cart</h1>
          <p className="mt-1 text-sm text-[#475569]">Grouped by verified seller with optional certified installation.</p>
        </div>
        <div className="rounded-full bg-[#EBF4FF] px-4 py-1.5 text-xs font-bold text-[#075CCC]">
          Cart → Address → Review → Payment → Confirmation
        </div>
      </div>

      {enrichedCart.length === 0 ? (
        <div className="lm-card flex flex-col items-center justify-center p-12 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EBF4FF] text-[#075CCC]">
            <ShoppingBag className="h-7 w-7" />
          </div>
          <h2 className="font-display mt-4 text-2xl font-extrabold text-[#071735]">Your cart is empty</h2>
          <p className="mt-1.5 max-w-md text-sm text-[#475569]">
            Browse genuine CCTV kits, smart locks, and networking gear, or submit a standalone installation request if you already own the equipment.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/products" className="rounded-full bg-[#071735] px-6 py-3 text-sm font-bold text-white">
              Shop Products
            </Link>
            <Link href="/services/request" className="rounded-full border border-[#DCE6F5] bg-white px-6 py-3 text-sm font-bold text-[#075CCC]">
              Request Installation Only
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Seller-grouped cart items */}
          <div className="space-y-5 lg:col-span-8">
            {sellerGroups.map(([sellerId, group]) => (
              <div key={sellerId} className="lm-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EDF3FE] pb-3.5">
                  <div className="flex items-center gap-2">
                    <Store className="h-4 w-4 text-[#075CCC]" />
                    <span className="font-display text-sm font-extrabold text-[#071735]">Seller: {group.sellerName}</span>
                    <Badge tone={group.deliveryPaise === 0 ? "confirmed" : "install"}>
                      {group.deliveryPaise === 0 ? "Verified • Free Delivery" : `Delivery ${formatINR(group.deliveryPaise)}`}
                    </Badge>
                  </div>
                  <span className="text-xs font-semibold text-[#475569]">Est. Delivery: {group.eta}</span>
                </div>

                <div className="divide-y divide-[#EDF3FE]">
                  {group.items.map(({ ci, product, variant, offer }) => {
                    const outOfStock = offer.stock <= 0;
                    return (
                      <div key={ci.id} className="py-4 first:pt-4 last:pb-0">
                        <div className="flex flex-col gap-4 sm:flex-row">
                          <Link
                            href={`/products/${product.slug}`}
                            className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-[#F4F8FF] p-2.5"
                          >
                            <ProductIllustration type={product.illustrationType} />
                          </Link>

                          <div className="flex-1">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div>
                                <Link href={`/products/${product.slug}`} className="font-display text-base font-bold text-[#071735] hover:text-[#075CCC]">
                                  {product.name}
                                </Link>
                                <p className="text-xs text-[#475569]">
                                  Variant: {variant.label} • {offer.warrantyLabel}
                                </p>
                              </div>
                              <p className="font-mono-id text-lg font-extrabold text-[#071735]">
                                {formatINR(offer.pricePaise * ci.quantity)}
                              </p>
                            </div>

                            {outOfStock && (
                              <p className="mt-2 flex items-center gap-1.5 text-xs font-bold text-[#B91C1C]">
                                <AlertTriangle className="h-3.5 w-3.5" /> Out of stock — remove or switch seller on product page before checkout.
                              </p>
                            )}

                            {/* Certified Installation Toggle */}
                            {product.installAvailable && (
                              <label className="mt-3 flex cursor-pointer flex-wrap items-center justify-between gap-2 rounded-xl border border-[#C5DEFF] bg-[#F6F9FF] px-3.5 py-2.5 text-xs">
                                <span className="flex items-center gap-2 font-bold text-[#071735]">
                                  <input
                                    type="checkbox"
                                    checked={ci.purchaseMode === "product-plus-install"}
                                    onChange={(e) => toggleCartInstall(ci.id, e.target.checked, product.installFeePaise)}
                                    className="h-4 w-4 accent-[#075CCC]"
                                  />
                                  <span>
                                    Include Certified Installation{" "}
                                    {product.installFeePaise !== null
                                      ? `(+${formatINR(product.installFeePaise)})`
                                      : "(Estimate pending — excluded from total)"}
                                  </span>
                                </span>
                                {ci.purchaseMode === "product-plus-install" && (
                                  <span className="font-mono-id font-semibold text-[#075CCC]">
                                    {ci.installationSlot ?? "Slot confirmed post-delivery"}
                                  </span>
                                )}
                              </label>
                            )}

                            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
                              <div className="inline-flex items-center rounded-full border border-[#DCE6F5] bg-[#F6F9FF] px-1.5 py-0.5">
                                <button
                                  type="button"
                                  onClick={() => updateCartQty(ci.id, -1)}
                                  aria-label="Decrease quantity"
                                  className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="font-mono-id w-7 text-center text-xs font-bold">{ci.quantity}</span>
                                <button
                                  type="button"
                                  onClick={() => updateCartQty(ci.id, 1)}
                                  aria-label="Increase quantity"
                                  className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>

                              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
                                <button type="button" onClick={() => saveItemForLater(ci.id)} className="text-[#075CCC] hover:underline">
                                  Save for Later
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    toggleWishlist(product.id);
                                    removeFromCart(ci.id);
                                  }}
                                  className="text-[#075CCC] hover:underline"
                                >
                                  Move to Wishlist
                                </button>
                                <button type="button" onClick={() => removeFromCart(ci.id)} className="text-[#DC2626] hover:underline">
                                  Remove
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Save for later */}
            {savedForLater.length > 0 && (
              <div className="lm-card p-5">
                <h2 className="font-display text-base font-extrabold text-[#071735]">Saved for Later ({savedForLater.length})</h2>
                <div className="mt-3 space-y-2.5">
                  {savedForLater.map((s) => {
                    const p = products.find((x) => x.id === s.productId);
                    if (!p) return null;
                    return (
                      <div key={s.id} className="flex items-center justify-between rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] p-3 text-sm">
                        <span className="font-bold text-[#071735]">{p.name}</span>
                        <button type="button" onClick={() => moveSavedToCart(s.id)} className="rounded-full bg-[#071735] px-3.5 py-1.5 text-xs font-bold text-white">
                          Move to Cart
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Recommended Accessories */}
            <div className="lm-card p-5">
              <h2 className="font-display text-base font-extrabold text-[#071735]">Recommended Accessories</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {accessories.map((acc) => (
                  <div key={acc.id} className="flex items-center justify-between rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-12 w-12 shrink-0 rounded-xl bg-white p-1.5">
                        <ProductIllustration type={acc.illustrationType} />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-[#071735]">{acc.name}</p>
                        <p className="font-mono-id text-xs font-extrabold text-[#075CCC]">{formatINR(acc.offers[0].pricePaise)}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          productId: acc.id,
                          variantId: acc.variants[0].id,
                          offerId: acc.offers[0].id,
                          quantity: 1,
                          purchaseMode: "product-only",
                          installQuotedPaise: null,
                        })
                      }
                      className="shrink-0 rounded-full bg-[#071735] px-3.5 py-1.5 text-xs font-bold text-white"
                    >
                      + Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <aside className="lg:col-span-4">
            <div className="lm-card sticky top-20 p-6">
              <h2 className="font-display text-xl font-extrabold text-[#071735]">Order Summary</h2>

              <form onSubmit={handleApplyCoupon} className="mt-4 flex gap-2">
                <input
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Coupon (try LEADMART10)"
                  aria-label="Coupon code"
                  className="font-mono-id flex-1 rounded-full border border-[#DCE6F5] bg-[#F6F9FF] px-4 py-2 text-xs text-[#071735]"
                />
                <button type="submit" className="rounded-full bg-[#071735] px-4 py-2 text-xs font-bold text-white hover:bg-[#0B2A72]">
                  Apply
                </button>
              </form>
              {couponFeedback && (
                <p className={`mt-2 text-xs font-semibold ${couponFeedback.ok ? "text-[#0A7B3F]" : "text-[#DC2626]"}`}>
                  {couponFeedback.msg}
                </p>
              )}

              <dl className="mt-5 space-y-2.5 border-t border-[#EDF3FE] pt-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#475569]">Hardware Subtotal ({totals.itemCount} items)</dt>
                  <dd className="font-mono-id font-bold text-[#071735]">{formatINR(totals.hardwareSubtotalPaise)}</dd>
                </div>

                {(totals.quotedInstallationPaise > 0 || totals.hasPendingInstallEstimate) && (
                  <div className="flex justify-between">
                    <dt className="text-[#475569]">Certified Installation</dt>
                    <dd className="font-mono-id font-bold text-[#071735]">
                      {totals.quotedInstallationPaise > 0 ? formatINR(totals.quotedInstallationPaise) : "Estimate pending"}
                    </dd>
                  </div>
                )}

                {totals.hasPendingInstallEstimate && (
                  <p className="rounded-xl bg-[#FEF7E6] p-2 text-[11px] font-medium text-[#9A5B00]">
                    Unquoted installation stays &quot;Estimate pending&quot; and is excluded from today&apos;s payable total.
                  </p>
                )}

                <div className="flex justify-between">
                  <dt className="text-[#475569]">Delivery Charges</dt>
                  <dd className="font-mono-id font-bold text-[#071735]">
                    {totals.deliveryChargesPaise === 0 ? "FREE" : formatINR(totals.deliveryChargesPaise)}
                  </dd>
                </div>

                {totals.discountPaise > 0 && (
                  <div className="flex justify-between text-[#0A7B3F]">
                    <dt>Coupon ({couponCode})</dt>
                    <dd className="font-mono-id font-bold">-{formatINR(totals.discountPaise)}</dd>
                  </div>
                )}

                <div className="flex justify-between text-xs text-[#64748B]">
                  <dt>Included GST (18%: 9% CGST + 9% SGST)</dt>
                  <dd className="font-mono-id">{formatINR(totals.includedGstPaise)}</dd>
                </div>

                <div className="flex justify-between border-t border-[#DCE6F5] pt-3 text-base font-extrabold text-[#071735]">
                  <dt>Total Payable</dt>
                  <dd className="font-mono-id text-xl">{formatINR(totals.totalPayablePaise)}</dd>
                </div>
              </dl>

              <button
                type="button"
                disabled={hasUnavailableItem}
                onClick={handleProceed}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#071735] to-[#075CCC] py-3.5 text-sm font-bold text-white shadow-md hover:brightness-110 disabled:opacity-40"
              >
                Proceed to Checkout <ArrowRight className="h-4 w-4" />
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-medium text-[#64748B]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#10A657]" /> 100% Genuine Products • Razorpay Secured
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

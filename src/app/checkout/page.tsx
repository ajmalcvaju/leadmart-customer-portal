"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";
import { ProductIllustration } from "@/components/brand/ProductIllustration";
import { calculateCartTotals, formatINR } from "@/lib/money";

export default function CheckoutReviewPage() {
  const router = useRouter();
  const {
    user,
    products,
    cart,
    couponCode,
    addresses,
    selectedCheckoutAddressId,
    useBusinessGstCheckout,
    setUseBusinessGstCheckout,
  } = usePortal();

  const deliveryAddr = addresses.find((a) => a.id === selectedCheckoutAddressId) ?? addresses[0];

  const [gstCompany, setGstCompany] = useState(user?.businessProfile?.companyName ?? "Skyline Bay Hospitality & Tech Pvt Ltd");
  const [gstin, setGstin] = useState(user?.businessProfile?.gstin ?? "32AAECS4412M1Z9");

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

  const sellerGroups = useMemo(() => {
    const map = new Map<string, { sellerName: string; deliveryPaise: number; eta: string; items: typeof enrichedCart }>();
    for (const r of enrichedCart) {
      const g = map.get(r.offer.sellerId);
      if (g) g.items.push(r);
      else map.set(r.offer.sellerId, { sellerName: r.offer.sellerName, deliveryPaise: r.offer.deliveryChargePaise, eta: r.offer.estDeliveryLabel, items: [r] });
    }
    return Array.from(map.entries());
  }, [enrichedCart]);

  const totals = useMemo(() => {
    const seen = new Set<string>();
    return calculateCartTotals({
      lines: enrichedCart.map((r) => {
        const deliveryChargePaise = seen.has(r.offer.sellerId) ? 0 : r.offer.deliveryChargePaise;
        seen.add(r.offer.sellerId);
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

  return (
    <AuthGuard returnPath="/checkout" title="Sign in to review your checkout">
      <div className="mx-auto max-w-[1200px] px-4 py-8 pb-28 sm:px-6 md:pb-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display text-3xl font-extrabold text-[#071735]">Multi-Seller Checkout</h1>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#EBF4FF] px-4 py-1.5 text-xs font-bold text-[#075CCC]">
              3. Checkout Review
            </span>
            <Badge tone="confirmed">256-Bit SSL</Badge>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            {/* Delivery & Billing Address */}
            <div className="lm-card p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-extrabold text-[#071735]">Customer &amp; Delivery Address</h2>
                <Link href="/checkout/address" className="text-xs font-bold text-[#075CCC] hover:underline">
                  Change Address
                </Link>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4">
                  <Badge tone="info">Delivery Address</Badge>
                  <p className="mt-2 text-sm font-bold text-[#071735]">
                    {deliveryAddr?.recipientName} • {deliveryAddr?.phone}
                  </p>
                  <p className="mt-0.5 text-xs text-[#475569]">
                    {deliveryAddr?.line1}, {deliveryAddr?.city}, {deliveryAddr?.state} {deliveryAddr?.pinCode}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4">
                  <Badge tone="confirmed">Billing Address</Badge>
                  <p className="mt-2 text-sm font-bold text-[#071735]">Same as Delivery Address</p>
                  <p className="mt-0.5 text-xs text-[#475569]">{user?.email || "Receipt sent via SMS & Portal"}</p>
                </div>
              </div>
            </div>

            {/* Seller-Wise Shipments */}
            <div className="lm-card p-6">
              <h2 className="font-display text-lg font-extrabold text-[#071735]">Seller-Wise Order &amp; Installation Summary</h2>
              <div className="mt-4 space-y-4">
                {sellerGroups.map(([sellerId, grp], idx) => (
                  <div key={sellerId} className="rounded-2xl border border-[#DCE6F5] bg-[#F8FBFF] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EDF3FE]">
                      <span className="text-sm font-extrabold text-[#071735]">
                        Shipment {idx + 1} • {grp.sellerName}
                      </span>
                      <Badge tone={idx === 0 ? "confirmed" : "install"}>Est. Delivery: {grp.eta}</Badge>
                    </div>
                    <div className="mt-3 space-y-3">
                      {grp.items.map(({ ci, product, offer }) => (
                        <div key={ci.id} className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="h-12 w-12 shrink-0 rounded-xl bg-white p-1.5 border border-[#DCE6F5]">
                              <ProductIllustration type={product.illustrationType} />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-[#071735]">
                                {product.name} (Qty: {ci.quantity})
                              </p>
                              {ci.purchaseMode === "product-plus-install" ? (
                                <p className="text-xs font-semibold text-[#075CCC]">
                                  Linked Installation: {ci.installationSlot ?? "Post-delivery"} (
                                  {ci.installQuotedPaise !== null ? formatINR(ci.installQuotedPaise) : "Estimate pending"})
                                </p>
                              ) : (
                                <p className="text-xs text-[#475569]">
                                  Product Only • {grp.deliveryPaise === 0 ? "Free Delivery" : `Delivery ${formatINR(grp.deliveryPaise)}`}
                                </p>
                              )}
                            </div>
                          </div>
                          <span className="font-mono-id text-sm font-extrabold text-[#071735]">
                            {formatINR(offer.pricePaise * ci.quantity + (ci.installQuotedPaise ?? 0))}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Business GST Tax Invoice */}
            <div className="lm-card p-6">
              <label className="flex cursor-pointer items-center gap-2.5 text-sm font-extrabold text-[#071735]">
                <input
                  type="checkbox"
                  checked={useBusinessGstCheckout}
                  onChange={(e) => setUseBusinessGstCheckout(e.target.checked)}
                  className="h-4 w-4 accent-[#075CCC]"
                />
                <span>Business Purchase — I need a GST Tax Invoice</span>
              </label>

              {useBusinessGstCheckout && (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <input
                    value={gstCompany}
                    onChange={(e) => setGstCompany(e.target.value)}
                    placeholder="Company Legal Name"
                    className="rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm"
                  />
                  <input
                    value={gstin}
                    maxLength={15}
                    onChange={(e) => setGstin(e.target.value.toUpperCase())}
                    placeholder="15-Digit GSTIN"
                    className="font-mono-id rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Price & GST Breakdown */}
          <aside className="lg:col-span-4">
            <div className="lm-card sticky top-20 p-6">
              <h2 className="font-display text-xl font-extrabold text-[#071735]">Price &amp; GST Breakdown</h2>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#475569]">Product Subtotal</dt>
                  <dd className="font-mono-id font-bold">{formatINR(totals.hardwareSubtotalPaise)}</dd>
                </div>
                {totals.quotedInstallationPaise > 0 && (
                  <div className="flex justify-between">
                    <dt className="text-[#475569]">Installation Services</dt>
                    <dd className="font-mono-id font-bold">{formatINR(totals.quotedInstallationPaise)}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-[#475569]">Delivery Charges</dt>
                  <dd className="font-mono-id font-bold">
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
                  <dt>CGST (9%) + SGST (9%) Included</dt>
                  <dd className="font-mono-id">{formatINR(totals.includedGstPaise)}</dd>
                </div>
                <div className="flex justify-between border-t border-[#DCE6F5] pt-3 text-base font-extrabold text-[#071735]">
                  <dt>Final Payable</dt>
                  <dd className="font-mono-id text-xl">{formatINR(totals.totalPayablePaise)}</dd>
                </div>
              </dl>

              <button
                type="button"
                disabled={enrichedCart.length === 0}
                onClick={() => router.push("/checkout/payment")}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#071735] py-3.5 text-sm font-bold text-white hover:bg-[#0B2A72] disabled:opacity-40"
              >
                Proceed to Razorpay Payment <ArrowRight className="h-4 w-4" />
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#64748B]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#10A657]" /> Server-validated totals • Safe idempotent handoff
              </p>
            </div>
          </aside>
        </div>

        {/* Compact Mobile Bottom Task Bar */}
        <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#DCE6F5] bg-white p-3.5 shadow-xl md:hidden">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold text-[#475569]">Final Payable</p>
              <p className="font-mono-id text-lg font-extrabold text-[#071735]">{formatINR(totals.totalPayablePaise)}</p>
            </div>
            <button
              type="button"
              disabled={enrichedCart.length === 0}
              onClick={() => router.push("/checkout/payment")}
              className="rounded-full bg-[#071735] px-6 py-3 text-sm font-bold text-white"
            >
              Pay with Razorpay →
            </button>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}

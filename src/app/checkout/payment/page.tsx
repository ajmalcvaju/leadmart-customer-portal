"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CreditCard, Landmark, Smartphone, Wallet, CheckCircle2, AlertTriangle, Clock } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";
import { calculateCartTotals, formatINR } from "@/lib/money";

export default function RazorpayPaymentPage() {
  const router = useRouter();
  const { products, cart, couponCode, placeOrder, pushToast } = usePortal();

  const [method, setMethod] = useState<"UPI" | "Credit Card" | "Debit Card" | "Net Banking" | "Wallets">("UPI");
  const [upiId, setUpiId] = useState("ajmal.khan@okicici");
  const [idempotencyKey] = useState(() => `idem_${Date.now()}`);
  const [paymentOutcome, setPaymentOutcome] = useState<"idle" | "processing" | "pending" | "failed" | "cancelled">("idle");

  const totals = useMemo(() => {
    const seen = new Set<string>();
    const lines = cart
      .map((ci) => {
        const product = products.find((p) => p.id === ci.productId);
        if (!product) return null;
        const offer = product.offers.find((o) => o.id === ci.offerId) ?? product.offers[0];
        const deliveryChargePaise = seen.has(offer.sellerId) ? 0 : offer.deliveryChargePaise;
        seen.add(offer.sellerId);
        return {
          unitPricePaise: offer.pricePaise,
          quantity: ci.quantity,
          deliveryChargePaise,
          purchaseMode: ci.purchaseMode,
          installQuotedPaise: ci.installQuotedPaise,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
    return calculateCartTotals({ lines, couponCode });
  }, [cart, products, couponCode]);

  const handlePaySuccess = async () => {
    setPaymentOutcome("processing");
    try {
      // 1. Server-side order creation & catalogue price validation
      const orderRes = await fetch("/api/checkout/razorpay-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((c) => ({
            productId: c.productId,
            variantId: c.variantId,
            offerId: c.offerId,
            quantity: c.quantity,
            purchaseMode: c.purchaseMode,
          })),
          couponCode,
          idempotencyKey,
        }),
      });
      if (!orderRes.ok) {
        setPaymentOutcome("failed");
        pushToast("Order validation failed. Please review item availability.", "error");
        return;
      }
      const orderPayload = (await orderRes.json()) as { razorpayOrderId: string };
      const razorpayPaymentId = `pay_${Math.random().toString(36).slice(2, 12)}`;

      // 2. Server-side payment signature / idempotency verification
      const verifyRes = await fetch("/api/checkout/verify-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          razorpayOrderId: orderPayload.razorpayOrderId,
          razorpayPaymentId,
          idempotencyKey,
        }),
      });
      const verifyData = (await verifyRes.json()) as { verified: boolean };
      if (!verifyData.verified) {
        setPaymentOutcome("failed");
        return;
      }

      const order = placeOrder({
        paymentMethod: method === "UPI" ? `Razorpay UPI (${upiId})` : `Razorpay ${method}`,
        paymentStatus: "paid",
        razorpayRef: razorpayPaymentId,
        idempotencyKey,
      });
      router.push(`/checkout/confirmation?orderId=${order.id}`);
    } catch {
      setPaymentOutcome("failed");
    }
  };

  return (
    <AuthGuard returnPath="/checkout/payment">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
          <Link href="/checkout" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#071735]">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Checkout
          </Link>
          <span className="font-display text-sm font-extrabold text-[#071735]">
            LeadMart<span className="text-[#075CCC]">360</span> • Razorpay Checkout (Demo Sandbox)
          </span>
          <Badge tone="confirmed">PCI-DSS Secured</Badge>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lm-card p-6 lg:col-span-7">
            <div className="flex items-center justify-between">
              <h1 className="font-display text-2xl font-extrabold text-[#071735]">Select Payment Method</h1>
              <Badge tone="info">Razorpay Trusted</Badge>
            </div>

            <div className="mt-5 space-y-3">
              {/* UPI */}
              <div
                onClick={() => setMethod("UPI")}
                className={`cursor-pointer rounded-2xl border p-4 transition ${
                  method === "UPI" ? "border-2 border-[#075CCC] bg-[#F6F9FF]" : "border-[#DCE6F5]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Smartphone className="h-5 w-5 text-[#075CCC]" />
                    <div>
                      <p className="text-sm font-bold text-[#071735]">UPI (Google Pay, PhonePe, Paytm, BHIM)</p>
                      <p className="text-xs text-[#475569]">Zero convenience fee • Instant verification</p>
                    </div>
                  </div>
                  <Badge tone="confirmed">Recommended</Badge>
                </div>
                {method === "UPI" && (
                  <div className="mt-3 flex items-center gap-2">
                    <input
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      aria-label="UPI ID"
                      className="font-mono-id flex-1 rounded-xl border border-[#DCE6F5] bg-white px-3.5 py-2 text-sm"
                    />
                    <Badge tone="confirmed"><CheckCircle2 className="h-3.5 w-3.5" /> Verified</Badge>
                  </div>
                )}
              </div>

              {[
                { id: "Credit Card", icon: CreditCard, title: "Credit Card (Visa, Mastercard, RuPay, Amex)", desc: "No-Cost EMI available on orders above ₹10,000" },
                { id: "Debit Card", icon: CreditCard, title: "Debit Card", desc: "All major Indian bank debit cards supported" },
                { id: "Net Banking", icon: Landmark, title: "Net Banking", desc: "HDFC, ICICI, SBI, Axis, Kotak & 50+ banks" },
                { id: "Wallets", icon: Wallet, title: "Supported Wallets", desc: "Amazon Pay, Mobikwik, Freecharge, JioMoney" },
              ].map((m) => {
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMethod(m.id as typeof method)}
                    className={`flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition ${
                      method === m.id ? "border-2 border-[#075CCC] bg-[#F6F9FF]" : "border-[#DCE6F5] bg-white"
                    }`}
                  >
                    <Icon className="h-5 w-5 text-[#075CCC]" />
                    <div>
                      <p className="text-sm font-bold text-[#071735]">{m.title}</p>
                      <p className="text-xs text-[#475569]">{m.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Inline outcome feedback for failed / pending / cancelled */}
            {paymentOutcome === "failed" && (
              <div className="mt-4 rounded-2xl border border-[#FAC7C7] bg-[#FEECEC] p-4 text-xs text-[#B91C1C]">
                <p className="font-bold flex items-center gap-1.5">
                  <AlertTriangle className="h-4 w-4" /> Payment Failed — Bank declined due to daily UPI limit. No amount was deducted.
                </p>
                <p className="mt-1">Switch to Credit Card / Net Banking above or click Pay Now to retry safely.</p>
              </div>
            )}
            {paymentOutcome === "pending" && (
              <div className="mt-4 rounded-2xl border border-[#FDE2A7] bg-[#FEF7E6] p-4 text-xs text-[#9A5B00]">
                <p className="font-bold flex items-center gap-1.5">
                  <Clock className="h-4 w-4" /> Payment Pending — Approve the collect request in your UPI app before attempting another payment.
                </p>
                <button
                  type="button"
                  onClick={handlePaySuccess}
                  className="mt-2 rounded-full bg-[#071735] px-4 py-1.5 text-xs font-bold text-white"
                >
                  Check Status (Verify Now)
                </button>
              </div>
            )}
            {paymentOutcome === "cancelled" && (
              <div className="mt-4 rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4 text-xs text-[#334155]">
                Payment cancelled by customer. Your cart remains intact so you can retry whenever ready.
              </div>
            )}
          </div>

          <aside className="lm-card h-fit p-6 lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#075CCC]">Razorpay Secure Handoff</p>
            <div className="mt-1 flex items-baseline justify-between">
              <h2 className="font-display text-xl font-extrabold text-[#071735]">Order Total</h2>
              <span className="font-mono-id text-2xl font-extrabold text-[#071735]">{formatINR(totals.totalPayablePaise)}</span>
            </div>

            <div className="mt-4 space-y-2 rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4 text-xs">
              <div className="flex justify-between">
                <span className="text-[#475569]">Selected Method</span>
                <span className="font-bold text-[#071735]">{method}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#475569]">Merchant</span>
                <span className="font-bold text-[#071735]">LeadMart360 Technologies</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#475569]">Idempotency Key</span>
                <span className="font-mono-id text-[#075CCC]">{idempotencyKey}</span>
              </div>
            </div>

            <button
              type="button"
              disabled={paymentOutcome === "processing" || totals.totalPayablePaise === 0}
              onClick={handlePaySuccess}
              className="mt-5 w-full rounded-full bg-gradient-to-r from-[#071735] to-[#075CCC] py-3.5 text-sm font-bold text-white shadow-md hover:brightness-110 disabled:opacity-50"
            >
              {paymentOutcome === "processing"
                ? "Confirming with Razorpay..."
                : `Pay ${formatINR(totals.totalPayablePaise)} Now`}
            </button>

            {/* Sandbox test controls for failed/pending/cancelled */}
            <div className="mt-4 rounded-2xl border border-[#DCE6F5] bg-[#F8FBFF] p-3">
              <p className="text-[11px] font-bold uppercase text-[#64748B]">Sandbox Callback Simulator</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <button type="button" onClick={() => setPaymentOutcome("pending")} className="rounded-full bg-[#FEF7E6] px-3 py-1 text-xs font-bold text-[#9A5B00]">
                  Simulate Pending
                </button>
                <button type="button" onClick={() => setPaymentOutcome("failed")} className="rounded-full bg-[#FEECEC] px-3 py-1 text-xs font-bold text-[#B91C1C]">
                  Simulate Failed
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPaymentOutcome("cancelled");
                    pushToast("Payment cancelled. No charge made.", "info");
                  }}
                  className="rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-bold text-[#334155]"
                >
                  Cancel
                </button>
              </div>
            </div>

            <Link
              href="/checkout/payment-states"
              className="mt-3 block w-full rounded-full border border-[#DCE6F5] bg-white py-2.5 text-center text-xs font-bold text-[#071735] hover:border-[#075CCC]"
            >
              Inspect All Payment States
            </Link>
          </aside>
        </div>
      </div>
    </AuthGuard>
  );
}

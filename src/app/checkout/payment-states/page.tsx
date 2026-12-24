"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, RefreshCw, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

export default function PaymentStatesPage() {
  const [retryMethod, setRetryMethod] = useState("Credit Card (No-Cost EMI)");

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6">
      <div className="lm-card mb-6 flex items-center justify-between px-5 py-3.5">
        <Link href="/checkout/payment" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#071735]">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Payment
        </Link>
        <span className="font-display text-sm font-extrabold">LeadMart<span className="text-[#075CCC]">360</span> • Razorpay States</span>
        <Badge tone="info" className="font-mono-id">LM-ORD-99241</Badge>
      </div>

      <h1 className="font-display text-3xl font-extrabold text-[#071735]">Razorpay Payment States</h1>
      <p className="mt-1 text-sm text-[#475569]">
        All transaction feedback states for processing, success, failure, pending approval, retry, timeout, and network interruption.
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <div className="lm-card p-6 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EBF4FF] text-[#075CCC]">
            <RefreshCw className="h-5 w-5" />
          </span>
          <Badge tone="info" className="mt-3">Processing</Badge>
          <h2 className="font-display mt-2 text-lg font-extrabold text-[#071735]">Payment Processing...</h2>
          <p className="mt-1 text-xs text-[#475569]">Confirming ₹48,688 with Razorpay &amp; ICICI UPI. Do not refresh.</p>
          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#EDF3FE]">
            <div className="lm-spectrum-bar h-full w-2/3 rounded-full" />
          </div>
        </div>

        <div className="lm-card border-[#BCEAD0] p-6 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E6F7EE] text-[#0A7B3F]">
            <CheckCircle2 className="h-6 w-6" />
          </span>
          <Badge tone="confirmed" className="mt-3">Successful</Badge>
          <h2 className="font-display mt-2 text-lg font-extrabold text-[#071735]">Payment Successful</h2>
          <p className="mt-1 text-xs text-[#475569]">₹48,688 received via UPI. TXN: <span className="font-mono-id">pay_Pz91K8m2Q</span></p>
          <Link href="/checkout/confirmation" className="mt-4 inline-block rounded-full bg-[#071735] px-5 py-2 text-xs font-bold text-white">
            View Order Confirmation →
          </Link>
        </div>

        <div className="lm-card border-[#FDE2A7] p-6 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FEF7E6] text-[#9A5B00]">
            <Clock className="h-5 w-5" />
          </span>
          <Badge tone="warning" className="mt-3">Pending</Badge>
          <h2 className="font-display mt-2 text-lg font-extrabold text-[#071735]">Payment Pending</h2>
          <p className="mt-1 text-xs text-[#475569]">Approve the ₹48,688 collect request in Google Pay / PhonePe within 04:12 mins.</p>
          <Link href="/checkout/payment" className="mt-4 inline-block rounded-full border border-[#DCE6F5] px-5 py-2 text-xs font-bold text-[#071735]">
            Check Status
          </Link>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="lm-card border-[#FAC7C7] p-6 text-center lg:col-span-4">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FEECEC] text-[#B91C1C]">
            <AlertCircle className="h-6 w-6" />
          </span>
          <Badge tone="danger" className="mt-3">Failed</Badge>
          <h2 className="font-display mt-2 text-lg font-extrabold text-[#071735]">Payment Failed</h2>
          <p className="mt-1 text-xs text-[#475569]">Bank declined due to daily UPI limit. No amount was deducted.</p>
          <Link href="/checkout/payment" className="mt-4 inline-block rounded-full bg-[#B91C1C] px-5 py-2 text-xs font-bold text-white">
            Retry Payment
          </Link>
        </div>

        <div className="lm-card border-2 border-[#075CCC] p-6 lg:col-span-8">
          <div className="flex items-center justify-between">
            <Badge tone="install">Retry Payment</Badge>
            <span className="font-mono-id text-xs font-bold text-[#075CCC]">LM-ORD-99241</span>
          </div>
          <h2 className="font-display mt-2 text-xl font-extrabold text-[#071735]">
            Switch Method &amp; Complete Order (₹48,688)
          </h2>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
            {["Credit Card (No-Cost EMI)", "Net Banking (HDFC / ICICI)", "Another UPI ID"].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setRetryMethod(m)}
                className={`rounded-full border px-3.5 py-2.5 text-xs font-bold ${
                  retryMethod === m ? "border-2 border-[#075CCC] bg-[#EBF4FF] text-[#075CCC]" : "border-[#DCE6F5] bg-white text-[#334155]"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          <Link href="/checkout/payment" className="mt-4 inline-block rounded-full bg-gradient-to-r from-[#071735] to-[#075CCC] px-6 py-2.5 text-xs font-bold text-white">
            Retry ₹48,688 via {retryMethod} →
          </Link>
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div className="lm-card p-5">
          <Badge tone="warning">Session Expired</Badge>
          <h2 className="font-display mt-2 text-lg font-extrabold text-[#071735]">Payment Session Timed Out</h2>
          <p className="mt-1 text-xs text-[#475569]">No amount was debited. Restart checkout to generate a fresh Razorpay session.</p>
          <Link href="/checkout" className="mt-4 inline-block rounded-full bg-[#071735] px-5 py-2 text-xs font-bold text-white">
            Return to Checkout
          </Link>
        </div>
        <div className="lm-card p-5">
          <Badge tone="info">Connection Interrupted</Badge>
          <h2 className="font-display mt-2 text-lg font-extrabold text-[#071735]">Network Drop During Confirmation</h2>
          <p className="mt-1 text-xs text-[#475569]">Check My Orders before retrying to avoid duplicate payments, or verify status with Support.</p>
          <div className="mt-4 flex gap-2">
            <Link href="/orders" className="rounded-full bg-[#EBF4FF] px-4 py-2 text-xs font-bold text-[#075CCC]">Check My Orders</Link>
            <Link href="/support" className="rounded-full border border-[#DCE6F5] px-4 py-2 text-xs font-bold text-[#071735]">Support</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

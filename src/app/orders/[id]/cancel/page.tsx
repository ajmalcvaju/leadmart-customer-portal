"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";
import { formatINR } from "@/lib/money";

export default function OrderCancellationPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { orders, cancelOrderItem } = usePortal();

  const order = orders.find((o) => o.id === params.id) ?? orders[0];
  const allLines = order ? order.shipments.flatMap((s) => s.lines.map((l) => ({ ...l, sellerName: s.sellerName }))) : [];

  const [selectedLineId, setSelectedLineId] = useState(allLines[0]?.id ?? "");
  const [reason, setReason] = useState("Ordered by mistake / changing specification");
  const [comments, setComments] = useState("");

  const selectedLine = allLines.find((l) => l.id === selectedLineId) ?? allLines[0];

  const handleCancel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!order || !selectedLine) return;
    cancelOrderItem(order.id, selectedLine.id, 1, reason);
    router.push(`/orders/${order.id}`);
  };

  return (
    <AuthGuard returnPath={`/orders/${params.id}/cancel`}>
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6">
        <div className="mb-5 flex items-center justify-between">
          <Link href={`/orders/${order?.id}`} className="inline-flex items-center gap-1.5 text-xs font-bold text-[#071735]">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Order #{order?.id}
          </Link>
          <Badge tone="warning">Partial Item Cancellation Supported</Badge>
        </div>

        <h1 className="font-display text-3xl font-extrabold text-[#071735]">Request Order Cancellation</h1>
        <p className="mt-1 text-sm text-[#475569]">
          Select eligible items to cancel. Unaffected items and separate installation appointments remain intact unless requested.
        </p>

        <form onSubmit={handleCancel} className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <div className="lm-card p-6">
              <h2 className="font-display text-base font-extrabold text-[#071735]">1. Select Eligible Item to Cancel</h2>
              <div className="mt-4 space-y-3">
                {allLines.map((line) => (
                  <label
                    key={line.id}
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl border p-4 ${
                      selectedLineId === line.id ? "border-2 border-[#075CCC] bg-[#F6F9FF]" : "border-[#DCE6F5]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="cancelLine"
                        checked={selectedLineId === line.id}
                        onChange={() => setSelectedLineId(line.id)}
                        className="h-4 w-4 accent-[#075CCC]"
                      />
                      <div>
                        <p className="text-sm font-bold text-[#071735]">{line.productName}</p>
                        <p className="text-xs text-[#475569]">
                          Seller: {line.sellerName} • Qty: {line.quantity} ({line.cancelledQty} cancelled)
                        </p>
                      </div>
                    </div>
                    <span className="font-mono-id text-sm font-extrabold text-[#071735]">
                      {formatINR(line.unitPricePaise)}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="lm-card p-6">
              <h2 className="font-display text-base font-extrabold text-[#071735]">2. Cancellation Reason</h2>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="mt-3 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-4 py-3 text-sm"
              >
                <option>Ordered by mistake / changing specification</option>
                <option>Expected delivery date is too late</option>
                <option>Found a better seller offer on LeadMart360</option>
                <option>Project schedule postponed</option>
              </select>
              <textarea
                rows={3}
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Additional comments for the seller or support team (optional)..."
                className="mt-3 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] p-3.5 text-sm"
              />
              <div className="mt-5 flex justify-end gap-3">
                <Link href={`/orders/${order?.id}`} className="rounded-full border border-[#DCE6F5] px-5 py-2.5 text-sm font-semibold">
                  Keep Order
                </Link>
                <button type="submit" className="rounded-full bg-[#071735] px-6 py-2.5 text-sm font-bold text-white">
                  Confirm Item Cancellation
                </button>
              </div>
            </div>
          </div>

          <aside className="lm-card h-fit p-6 lg:col-span-4">
            <h2 className="font-display text-lg font-extrabold text-[#071735]">Refund Information</h2>
            <div className="mt-3 flex justify-between text-sm">
              <span className="text-[#475569]">Selected Item Estimate</span>
              <span className="font-mono-id text-lg font-extrabold text-[#071735]">
                {selectedLine ? formatINR(selectedLine.unitPricePaise) : "₹0"}
              </span>
            </div>
            <div className="mt-4 flex items-start gap-2 rounded-2xl bg-[#EBF4FF] p-3.5 text-xs text-[#075CCC]">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              <p>
                Submitting sends a cancellation request subject to seller dispatch verification. Refunds return to your original payment method.
              </p>
            </div>
            <p className="mt-3 text-xs text-[#475569]">
              Note: Cancelling a hardware item does not automatically cancel separate site-survey or installation bookings.
            </p>
            <Link href="/legal/cancellations" className="mt-3 inline-block text-xs font-bold text-[#075CCC] hover:underline">
              Read Cancellation &amp; Refund Policy →
            </Link>
          </aside>
        </form>
      </div>
    </AuthGuard>
  );
}

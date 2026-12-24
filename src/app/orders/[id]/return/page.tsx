"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Upload } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";
import { formatINR } from "@/lib/money";

export default function ReturnRequestPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { orders, createReturnRequest } = usePortal();

  const order = orders.find((o) => o.id === params.id) ?? orders.find((o) => o.status === "Delivered") ?? orders[0];
  const firstLine = order?.shipments[0]?.lines[0];

  const [reason, setReason] = useState("Missing accessories");
  const [description, setDescription] = useState("RFID key tags (2 pcs) listed in package contents were missing inside the sealed box.");
  const [resolution, setResolution] = useState<"Replacement" | "Refund">("Replacement");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!order || !firstLine) return;
    createReturnRequest({
      orderId: order.id,
      productName: firstLine.productName,
      sellerName: order.shipments[0].sellerName,
      quantity: 1,
      resolution,
      reason,
      description,
      amountPaise: firstLine.unitPricePaise,
    });
    router.push("/returns");
  };

  return (
    <AuthGuard returnPath={`/orders/${params.id}/return`}>
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex items-center justify-between px-5 py-3.5">
          <Link href="/orders" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> My Orders
          </Link>
          <h1 className="font-display text-lg font-extrabold text-[#071735]">Return &amp; Replacement Request</h1>
          <Link href="/returns" className="rounded-full bg-[#EBF4FF] px-3.5 py-1.5 text-xs font-bold text-[#075CCC]">
            Track Returns
          </Link>
        </div>

        {order && firstLine && (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="lm-card p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-base font-extrabold text-[#071735]">Select Item(s) from Order {order.id}</h2>
                  <p className="text-xs text-[#475569]">Partial return supported across multi-seller items.</p>
                </div>
                <Badge tone="confirmed">Return &amp; Replacement Eligible</Badge>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#071735] bg-[#F6F9FF] p-4">
                <div>
                  <p className="text-sm font-bold text-[#071735]">{firstLine.productName}</p>
                  <p className="text-xs text-[#475569]">Seller: {order.shipments[0].sellerName} • Qty: 1 of {firstLine.quantity}</p>
                </div>
                <span className="font-mono-id text-base font-extrabold text-[#071735]">{formatINR(firstLine.unitPricePaise)}</span>
              </div>
            </div>

            <div className="lm-card grid gap-6 p-6 md:grid-cols-2">
              <div className="space-y-3">
                <h2 className="font-display text-base font-extrabold text-[#071735]">Reason for Return / Replacement</h2>
                <select value={reason} onChange={(e) => setReason(e.target.value)} className="w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm">
                  <option>Missing accessories</option>
                  <option>Defective on arrival</option>
                  <option>Damaged outer packaging</option>
                  <option>Wrong model / variant delivered</option>
                </select>
                <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-3.5 text-sm" />
                <div className="flex gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#075CCC] bg-[#F6F9FF] px-3.5 py-1.5 text-xs font-bold text-[#075CCC]">
                    <Upload className="h-3.5 w-3.5" /> Unboxing Photo Ready
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="font-display text-base font-extrabold text-[#071735]">Preferred Resolution &amp; Pickup</h2>
                <div className="grid grid-cols-2 gap-3">
                  {(["Replacement", "Refund"] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setResolution(r)}
                      className={`rounded-2xl border p-3.5 text-left ${
                        resolution === r ? "border-2 border-[#071735] bg-[#EBF4FF]" : "border-[#DCE6F5] bg-[#F6F9FF]"
                      }`}
                    >
                      <p className="text-sm font-bold text-[#071735]">{r}</p>
                      <p className="text-[11px] text-[#475569]">{r === "Replacement" ? "Swap with complete kit" : "To original payment method"}</p>
                    </button>
                  ))}
                </div>
                <div className="rounded-2xl bg-[#F6F9FF] p-3.5 text-xs">
                  <p className="font-bold text-[#075CCC]">Pickup Address</p>
                  <p className="mt-0.5 text-[#071735]">
                    {order.deliveryAddress.line1}, {order.deliveryAddress.city}, {order.deliveryAddress.pinCode}
                  </p>
                </div>
                <button type="submit" className="w-full rounded-full bg-[#071735] py-3 text-sm font-bold text-white">
                  Submit Return / Replacement Request
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </AuthGuard>
  );
}

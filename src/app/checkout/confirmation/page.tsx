"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { Badge } from "@/components/ui/Badge";
import { formatINR } from "@/lib/money";

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const orderIdParam = searchParams.get("orderId");
  const { orders, user } = usePortal();

  const order = orders.find((o) => o.id === orderIdParam) ?? orders[0];

  if (!order) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-extrabold">No recent order found</h1>
        <Link href="/products" className="mt-4 inline-block rounded-full bg-[#071735] px-6 py-2.5 text-sm font-bold text-white">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="lm-card p-8 text-center sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E6F7EE] text-[#0A7B3F]">
          <CheckCircle2 className="h-9 w-9" />
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Badge tone="info" className="font-mono-id">ORDER ID: {order.id}</Badge>
          <Badge tone="confirmed" className="font-mono-id">Paid {formatINR(order.totalPayablePaise)}</Badge>
        </div>

        <h1 className="font-display mt-4 text-3xl font-extrabold text-[#071735] sm:text-4xl">
          Thank You{user ? `, ${user.fullName.split(" ")[0]}` : ""}! Order Confirmed
        </h1>
        <p className="mx-auto mt-2 max-w-lg text-sm text-[#475569]">
          {order.linkedServiceRequestId
            ? "Your security hardware order and linked certified installation request have been scheduled."
            : "Your hardware order is confirmed and sent to our verified seller(s) for dispatch."}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <Link href={`/orders/${order.id}/track`} className="rounded-full bg-gradient-to-r from-[#071735] to-[#075CCC] px-5 py-2.5 text-xs font-bold text-white">
            Track Order
          </Link>
          {order.linkedServiceRequestId && (
            <Link href={`/services/requests/${order.linkedServiceRequestId}/track`} className="rounded-full bg-[#EBF4FF] px-5 py-2.5 text-xs font-bold text-[#075CCC]">
              Track Installation
            </Link>
          )}
          <Link href={`/orders/${order.id}`} className="rounded-full border border-[#DCE6F5] bg-white px-5 py-2.5 text-xs font-bold text-[#071735]">
            View Order Details
          </Link>
          <Link href="/account/invoices" className="rounded-full border border-[#DCE6F5] bg-white px-5 py-2.5 text-xs font-bold text-[#071735]">
            Download GST Invoice
          </Link>
        </div>

        <div className="mt-4">
          <Link href="/products" className="text-xs font-bold text-[#075CCC] hover:underline">
            Continue Shopping →
          </Link>
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div className="lm-card p-5">
          <h2 className="font-display text-base font-extrabold text-[#071735]">Delivery Address</h2>
          <p className="mt-2 text-sm font-bold text-[#071735]">
            {order.deliveryAddress.recipientName} • {order.deliveryAddress.phone}
          </p>
          <p className="mt-0.5 text-xs text-[#475569]">
            {order.deliveryAddress.line1}, {order.deliveryAddress.city}, {order.deliveryAddress.state} {order.deliveryAddress.pinCode}
          </p>
        </div>

        <div className="lm-card p-5">
          <h2 className="font-display text-base font-extrabold text-[#071735]">Linked Installation Reference</h2>
          {order.linkedServiceRequestId ? (
            <>
              <p className="font-mono-id mt-2 text-sm font-extrabold text-[#075CCC]">{order.linkedServiceRequestId}</p>
              <p className="mt-0.5 text-xs text-[#475569]">Certified Engineer assigned and coordinated after hardware dispatch.</p>
              <Link href={`/services/requests/${order.linkedServiceRequestId}`} className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#075CCC] hover:underline">
                View Service Request <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </>
          ) : (
            <p className="mt-2 text-xs text-[#475569]">
              Product-Only Order. Need installation later?{" "}
              <Link href="/services/request" className="font-bold text-[#075CCC] underline">Request Installation</Link>
            </p>
          )}
        </div>
      </div>

      <div className="lm-card mt-6 p-6">
        <h2 className="font-display text-base font-extrabold text-[#071735]">Seller-Wise Shipments</h2>
        <div className="mt-3 space-y-2.5">
          {order.shipments.map((s) => (
            <div key={s.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4">
              <div>
                <p className="text-sm font-bold text-[#071735]">
                  {s.sellerName} • {s.lines.map((l) => l.productName).join(", ")}
                </p>
                <p className="text-xs text-[#475569]">Expected Delivery: {s.etaLabel} • Courier: {s.courierName}</p>
              </div>
              <span className="font-mono-id text-sm font-extrabold text-[#071735]">
                {formatINR(s.lines.reduce((acc, l) => acc + l.unitPricePaise * l.quantity, 0) + s.deliveryChargePaise)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl p-8"><div className="lm-skeleton h-96 rounded-3xl" /></div>}>
      <ConfirmationContent />
    </Suspense>
  );
}

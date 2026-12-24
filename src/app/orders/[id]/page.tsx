"use client";

import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Wrench } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";
import { ProductIllustration } from "@/components/brand/ProductIllustration";
import { formatINR } from "@/lib/money";

export default function OrderDetailsPage() {
  const params = useParams<{ id: string }>();
  const { orders } = usePortal();
  const order = orders.find((o) => o.id === params.id) ?? orders[0];

  return (
    <AuthGuard returnPath={`/orders/${params.id}`}>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
          <div className="flex items-center gap-3">
            <Link href="/orders" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
              <ArrowLeft className="h-3.5 w-3.5" /> My Orders
            </Link>
            <span className="font-mono-id text-sm font-extrabold text-[#071735]">Order #{order?.id}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/account/invoices" className="rounded-full border border-[#DCE6F5] bg-white px-3.5 py-1.5 text-xs font-bold">
              Download GST Invoice
            </Link>
            <Link href={`/orders/${order?.id}/cancel`} className="rounded-full bg-[#FEECEC] px-3.5 py-1.5 text-xs font-bold text-[#B91C1C]">
              Cancel Order
            </Link>
            <Link href="/support/tickets/new" className="rounded-full bg-[#FFF1E5] px-3.5 py-1.5 text-xs font-bold text-[#B85000]">
              Contact Support
            </Link>
          </div>
        </div>

        {order && (
          <>
            <div className="lm-card mb-6 flex flex-wrap items-center justify-between gap-4 p-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="confirmed">Payment Verified</Badge>
                  <Badge tone="info">{order.shipments.length} Seller Shipment{order.shipments.length > 1 ? "s" : ""}</Badge>
                </div>
                <h1 className="font-display mt-2 text-3xl font-extrabold text-[#071735]">
                  Order Details — {order.id}
                </h1>
                <p className="mt-1 text-xs text-[#475569]">
                  Placed on {order.placedAt} • Razorpay Ref: <strong className="font-mono-id text-[#071735]">{order.razorpayRef}</strong>
                </p>
              </div>
              {order.linkedServiceRequestId && (
                <Link
                  href={`/services/requests/${order.linkedServiceRequestId}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#071735] px-5 py-2.5 text-xs font-bold text-white"
                >
                  <Wrench className="h-4 w-4 text-[#FF7900]" /> Linked Install: {order.linkedServiceRequestId}
                </Link>
              )}
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-8">
                {order.shipments.map((s, idx) => (
                  <div key={s.id} className="lm-card p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EDF3FE] pb-3">
                      <div>
                        <p className="font-mono-id text-[11px] font-bold uppercase text-[#64748B]">
                          SHIPMENT {idx + 1} OF {order.shipments.length} • COURIER: {s.courierName}
                        </p>
                        <p className="text-sm font-extrabold text-[#071735]">
                          Seller: {s.sellerName} <span className="font-mono-id text-xs font-normal text-[#475569]">(GSTIN: {s.sellerGstin})</span>
                        </p>
                      </div>
                      <Badge tone={s.status === "Delivered" ? "confirmed" : "info"}>
                        {s.status} • {s.etaLabel}
                      </Badge>
                    </div>

                    <div className="mt-4 space-y-3">
                      {s.lines.map((line) => (
                        <div key={line.id} className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="h-14 w-14 shrink-0 rounded-2xl bg-[#F4F8FF] p-2">
                              <ProductIllustration type={line.illustrationType} />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-[#071735]">{line.productName}</p>
                              <p className="text-xs text-[#475569]">
                                Model: {line.modelCode} • Qty: {line.quantity}
                                {line.cancelledQty > 0 ? ` (${line.cancelledQty} cancelled)` : ""} •{" "}
                                {line.purchaseMode === "product-plus-install" ? "Includes Certified Installation" : "Product Only"}
                              </p>
                              <p className="font-mono-id mt-0.5 text-xs font-bold text-[#075CCC]">AWB: {s.awb}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-mono-id text-base font-extrabold text-[#071735]">
                              {formatINR(line.unitPricePaise * line.quantity)}
                            </p>
                            <Link
                              href={`/orders/${order.id}/track?shipment=${s.id}`}
                              className="mt-1 inline-block rounded-full bg-[#EBF4FF] px-3.5 py-1 text-xs font-bold text-[#075CCC]"
                            >
                              Track Shipment →
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="lm-card p-5">
                    <h2 className="font-display text-sm font-extrabold text-[#071735]">Delivery Address</h2>
                    <p className="mt-2 text-xs font-bold text-[#071735]">{order.deliveryAddress.recipientName} • {order.deliveryAddress.phone}</p>
                    <p className="mt-0.5 text-xs text-[#475569]">
                      {order.deliveryAddress.line1}, {order.deliveryAddress.city}, {order.deliveryAddress.state} {order.deliveryAddress.pinCode}
                    </p>
                  </div>
                  <div className="lm-card p-5">
                    <h2 className="font-display text-sm font-extrabold text-[#071735]">Billing &amp; GST Details</h2>
                    <p className="mt-2 text-xs font-bold text-[#071735]">
                      {order.businessGst ? `${order.businessGst.companyName}` : `${order.billingAddress.recipientName} • Personal`}
                    </p>
                    <p className="font-mono-id mt-0.5 text-xs text-[#075CCC]">
                      {order.businessGst ? `GSTIN: ${order.businessGst.gstin}` : "GST Unregistered"}
                    </p>
                  </div>
                </div>
              </div>

              <aside className="lm-card h-fit p-6 lg:col-span-4">
                <h2 className="font-display text-lg font-extrabold text-[#071735]">Payment &amp; GST Summary</h2>
                <dl className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-[#475569]">Hardware Subtotal</dt>
                    <dd className="font-mono-id font-bold">{formatINR(order.subtotalPaise)}</dd>
                  </div>
                  {order.installationPaise > 0 && (
                    <div className="flex justify-between">
                      <dt className="text-[#475569]">Installation Booking</dt>
                      <dd className="font-mono-id font-bold">{formatINR(order.installationPaise)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-[#475569]">Delivery Charges</dt>
                    <dd className="font-mono-id font-bold">{order.deliveryPaise === 0 ? "FREE" : formatINR(order.deliveryPaise)}</dd>
                  </div>
                  {order.discountPaise > 0 && (
                    <div className="flex justify-between text-[#0A7B3F]">
                      <dt>Coupon ({order.couponCode})</dt>
                      <dd className="font-mono-id font-bold">-{formatINR(order.discountPaise)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-xs text-[#64748B]">
                    <dt>CGST (9%) + SGST (9%) Included</dt>
                    <dd className="font-mono-id">{formatINR(order.gstPaise)}</dd>
                  </div>
                  <div className="flex justify-between border-t border-[#DCE6F5] pt-3 text-base font-extrabold">
                    <dt>Total Paid</dt>
                    <dd className="font-mono-id text-lg">{formatINR(order.totalPayablePaise)}</dd>
                  </div>
                </dl>

                <div className="mt-4 rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-3.5 text-xs">
                  <p className="text-[10px] font-bold uppercase text-[#64748B]">Payment Method</p>
                  <p className="mt-0.5 font-bold text-[#071735]">{order.paymentMethod}</p>
                  <p className="font-mono-id text-[#075CCC]">Ref: {order.razorpayRef}</p>
                </div>

                <div className="mt-4 space-y-2">
                  {order.linkedServiceRequestId && (
                    <Link href={`/services/requests/${order.linkedServiceRequestId}/track`} className="block w-full rounded-full bg-[#071735] py-2.5 text-center text-xs font-bold text-white">
                      Track Linked Installation
                    </Link>
                  )}
                  <div className="grid grid-cols-2 gap-2">
                    <Link href={`/orders/${order.id}/return`} className="rounded-full bg-[#FFF1E5] py-2 text-center text-xs font-bold text-[#B85000]">
                      Return / Replace
                    </Link>
                    <Link href="/account/reviews" className="rounded-full bg-[#FEF7E6] py-2 text-center text-xs font-bold text-[#9A5B00]">
                      Rate &amp; Review
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </>
        )}
      </div>
    </AuthGuard>
  );
}

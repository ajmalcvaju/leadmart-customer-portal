"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Package } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";
import { ProductIllustration } from "@/components/brand/ProductIllustration";
import { formatINR } from "@/lib/money";
import { t } from "@/lib/i18n";

const TABS = ["All Orders", "Processing", "Shipped", "Delivered", "Cancelled"] as const;

export default function MyOrdersPage() {
  const { orders, locale } = usePortal();
  const [tab, setTab] = useState<string>("All Orders");
  const [search, setSearch] = useState("");

  const filtered = orders.filter((o) => {
    if (tab === "Processing" && o.status !== "Processing" && o.status !== "Confirmed") return false;
    if (tab === "Shipped" && o.status !== "Shipped" && o.status !== "Out for Delivery") return false;
    if (tab === "Delivered" && o.status !== "Delivered") return false;
    if (tab === "Cancelled" && o.status !== "Cancelled") return false;
    if (search.trim()) {
      const hay = `${o.id} ${o.shipments.map((s) => s.lines.map((l) => l.productName).join(" ")).join(" ")}`.toLowerCase();
      if (!hay.includes(search.toLowerCase())) return false;
    }
    return true;
  });

  return (
    <AuthGuard returnPath="/orders" title="Sign in to view your orders">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge tone="info">Post-Purchase Hub • Customer Portal</Badge>
            <h1 className="font-display mt-2 text-3xl font-extrabold text-[#071735]">
              {t(locale, "nav.orders")}
            </h1>
            <p className="mt-1 text-sm text-[#475569]">
              Track multi-seller hardware shipments, download GST invoices, and manage linked installations.
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Order ID or product..."
              className="w-full rounded-full border border-[#DCE6F5] bg-white py-2.5 pl-10 pr-4 text-sm"
            />
          </div>
        </div>

        <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
          {TABS.map((tb) => (
            <button
              key={tb}
              type="button"
              onClick={() => setTab(tb)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold ${
                tab === tb ? "bg-[#071735] text-white" : "border border-[#DCE6F5] bg-white text-[#475569]"
              }`}
            >
              {tb}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="lm-card mt-6 flex flex-col items-center justify-center p-12 text-center">
            <Package className="h-10 w-10 text-[#FF7900]" />
            <h2 className="font-display mt-3 text-xl font-bold text-[#071735]">No Orders Found</h2>
            <p className="mt-1 text-sm text-[#475569]">No orders match the selected filter or search term.</p>
            <button type="button" onClick={() => { setTab("All Orders"); setSearch(""); }} className="mt-4 rounded-full bg-[#071735] px-5 py-2 text-xs font-bold text-white">
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {filtered.map((ord) => (
              <div key={ord.id} className="lm-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDF3FE] pb-3.5">
                  <div className="flex flex-wrap gap-6 text-xs">
                    <div>
                      <p className="text-[10px] font-bold uppercase text-[#64748B]">Order Number</p>
                      <p className="font-mono-id font-extrabold text-[#071735]">{ord.id}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase text-[#64748B]">Purchase Date</p>
                      <p className="font-semibold text-[#071735]">{ord.placedAt}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase text-[#64748B]">Seller(s)</p>
                      <p className="font-semibold text-[#071735]">{ord.shipments.map((s) => s.sellerName).join(", ")}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase text-[#64748B]">Total Amount</p>
                      <p className="font-mono-id font-extrabold text-[#071735]">{formatINR(ord.totalPayablePaise)}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge tone="confirmed">Paid</Badge>
                    <Badge tone={ord.status === "Delivered" ? "confirmed" : ord.status === "Cancelled" ? "danger" : "info"}>
                      {ord.status}
                    </Badge>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="h-14 w-14 shrink-0 rounded-2xl bg-[#F4F8FF] p-2">
                      <ProductIllustration type={ord.shipments[0]?.lines[0]?.illustrationType ?? "cctv-surveillance"} />
                    </div>
                    <div>
                      <p className="font-display text-base font-bold text-[#071735]">
                        {ord.shipments[0]?.lines[0]?.productName}
                        {ord.shipments.length > 1 ? ` + ${ord.shipments.length - 1} more shipment` : ""}
                      </p>
                      <p className="text-xs text-[#475569]">
                        Delivering to {ord.deliveryAddress.line1}, {ord.deliveryAddress.city}
                        {ord.linkedServiceRequestId ? ` • Linked Install: ${ord.linkedServiceRequestId}` : ""}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Link href={`/orders/${ord.id}`} className="rounded-full border border-[#DCE6F5] bg-white px-4 py-2 text-xs font-bold text-[#071735]">
                      View Details
                    </Link>
                    <Link href={`/orders/${ord.id}/track`} className="rounded-full bg-[#071735] px-4 py-2 text-xs font-bold text-white">
                      Track Shipment
                    </Link>
                    <Link href="/account/invoices" className="rounded-full bg-[#EBF4FF] px-4 py-2 text-xs font-bold text-[#075CCC]">
                      GST Invoice
                    </Link>
                    {ord.status === "Delivered" ? (
                      <Link href={`/orders/${ord.id}/return`} className="rounded-full bg-[#FFF1E5] px-4 py-2 text-xs font-bold text-[#B85000]">
                        Return / Replace
                      </Link>
                    ) : (
                      ord.status !== "Cancelled" && (
                        <Link href={`/orders/${ord.id}/cancel`} className="rounded-full bg-[#FEECEC] px-4 py-2 text-xs font-bold text-[#B91C1C]">
                          Cancel Item
                        </Link>
                      )
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AuthGuard>
  );
}

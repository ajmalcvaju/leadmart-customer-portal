"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, FileText, Download, Search, Printer } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";
import { formatINR } from "@/lib/money";

export default function InvoicesPage() {
  const { user, orders, pushToast } = usePortal();
  const [filter, setFilter] = useState<"all" | "business" | "personal">("all");
  const [search, setSearch] = useState("");

  const invoiceList = orders.map((o) => ({
    id: `INV-2026-${o.id.slice(-5)}`,
    orderId: o.id,
    title: o.shipments.map((s) => s.lines[0]?.productName).filter(Boolean).join(" + "),
    date: o.placedAt,
    isBusiness: Boolean(o.businessGst),
    gstin: o.businessGst?.gstin,
    companyName: o.businessGst?.companyName,
    totalPaise: o.totalPayablePaise,
    gstPaise: o.gstPaise,
    basePaise: o.totalPayablePaise - o.gstPaise,
  }));

  const filtered = invoiceList.filter((inv) => {
    if (filter === "business" && !inv.isBusiness) return false;
    if (filter === "personal" && inv.isBusiness) return false;
    if (search.trim() && !`${inv.id} ${inv.orderId} ${inv.title}`.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <AuthGuard returnPath="/account/invoices">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <Link href="/account" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> My Account
          </Link>
          <h1 className="font-display text-lg font-extrabold text-[#071735]">My Invoices &amp; GST Tax Statements</h1>
          {user?.businessProfile?.gstin && (
            <Badge tone="info" className="font-mono-id">GSTIN: {user.businessProfile.gstin}</Badge>
          )}
        </div>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            {(
              [
                ["all", `All Invoices (${invoiceList.length})`],
                ["business", "Business GST"],
                ["personal", "Personal"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setFilter(id)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold ${
                  filter === id ? "bg-[#071735] text-white" : "border border-[#DCE6F5] bg-white text-[#475569]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Invoice or Order ID..."
              className="w-full rounded-full border border-[#DCE6F5] bg-white py-2 pl-9 pr-4 text-xs"
            />
          </div>
        </div>

        <div className="space-y-4">
          {filtered.map((inv) => (
            <div key={inv.id} className="lm-card flex flex-wrap items-center justify-between gap-4 p-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EBF4FF] text-[#075CCC]">
                  <FileText className="h-5 w-5" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-id text-sm font-extrabold text-[#071735]">{inv.id}</span>
                    <Badge tone={inv.isBusiness ? "confirmed" : "info"}>
                      {inv.isBusiness ? "Business GST • Paid" : "Personal • Paid"}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#071735]">{inv.title}</p>
                  <p className="font-mono-id mt-0.5 text-xs text-[#475569]">
                    Order {inv.orderId} • {inv.date} {inv.gstin ? `• GSTIN: ${inv.gstin}` : "• Personal Billing"}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className="text-right">
                  <p className="font-mono-id text-lg font-extrabold text-[#071735]">{formatINR(inv.totalPaise)}</p>
                  <p className="font-mono-id text-[11px] text-[#475569]">
                    Base {formatINR(inv.basePaise)} + 18% GST {formatINR(inv.gstPaise)}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link href={`/orders/${inv.orderId}`} className="rounded-full border border-[#DCE6F5] bg-[#F6F9FF] px-4 py-2 text-xs font-bold text-[#071735]">
                    View Order
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      pushToast(`Prepared printable GST Invoice ${inv.id} (Demo PDF).`, "success");
                      if (typeof window !== "undefined") window.print();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#071735] px-4 py-2 text-xs font-bold text-white"
                  >
                    <Download className="h-3.5 w-3.5" /> Download PDF
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AuthGuard>
  );
}

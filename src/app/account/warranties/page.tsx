"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";
import { ProductIllustration } from "@/components/brand/ProductIllustration";

export default function WarrantiesPage() {
  const { warranties, warrantyClaims, pushToast } = usePortal();
  const [tab, setTab] = useState<"All" | "Active" | "Expiring Soon" | "Expired">("All");

  const filtered = tab === "All" ? warranties : warranties.filter((w) => w.status === tab);

  return (
    <AuthGuard returnPath="/account/warranties">
      <div className="mx-auto max-w-[1150px] px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
          <Link href="/account" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> My Account
          </Link>
          <h1 className="font-display text-lg font-extrabold text-[#071735]">My Warranties &amp; Coverage</h1>
          <Link href="/account/warranties/tracking" className="rounded-full bg-[#EBF4FF] px-3.5 py-1.5 text-xs font-bold text-[#075CCC]">
            Track Claims ({warrantyClaims.length})
          </Link>
        </div>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(["All", "Active", "Expiring Soon", "Expired"] as const).map((tb) => (
              <button
                key={tb}
                type="button"
                onClick={() => setTab(tb)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold ${
                  tab === tb ? "bg-[#071735] text-white" : "border border-[#DCE6F5] bg-white text-[#475569]"
                }`}
              >
                {tb}
              </button>
            ))}
          </div>
          <Link href="/account/warranties/claim" className="rounded-full bg-[#071735] px-5 py-2 text-xs font-bold text-white">
            Raise Warranty Claim
          </Link>
        </div>

        <div className="space-y-4">
          {filtered.map((w) => (
            <div key={w.id} className="lm-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="h-16 w-16 shrink-0 rounded-2xl bg-[#F4F8FF] p-2">
                    <ProductIllustration type={w.illustrationType} />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={w.status === "Active" ? "confirmed" : w.status === "Expiring Soon" ? "warning" : "danger"}>
                        {w.status}
                      </Badge>
                      <Badge tone="info">{w.source}</Badge>
                    </div>
                    <h2 className="font-display mt-1.5 text-lg font-extrabold text-[#071735]">{w.productName}</h2>
                    <p className="font-mono-id mt-0.5 text-xs text-[#475569]">
                      Model: {w.modelCode} • Serial: {w.serialNumber} • Invoice: {w.invoiceId}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[11px] text-[#64748B]">Provider</p>
                  <p className="text-sm font-bold text-[#071735]">{w.provider}</p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-[#F6F9FF] p-4 text-xs sm:grid-cols-4">
                <div><p className="text-[#64748B]">Purchase Date</p><p className="font-mono-id mt-0.5 font-bold">{w.purchaseDate}</p></div>
                <div><p className="text-[#64748B]">Start Date</p><p className="font-mono-id mt-0.5 font-bold">{w.startDate}</p></div>
                <div><p className="text-[#64748B]">Expiry Date</p><p className="font-mono-id mt-0.5 font-bold">{w.expiryDate}</p></div>
                <div><p className="text-[#64748B]">Remaining</p><p className="font-mono-id mt-0.5 font-bold text-[#0A7B3F]">{w.daysRemaining} Days</p></div>
              </div>

              <div className="mt-3">
                <div className="flex justify-between text-xs text-[#475569]">
                  <span>Coverage: {w.coverageSummary}</span>
                  <span className="font-mono-id font-bold text-[#071735]">{w.percentRemaining}% remaining</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EDF3FE]">
                  <div
                    className={`h-full rounded-full ${w.status === "Active" ? "bg-[#10A657]" : w.status === "Expiring Soon" ? "bg-[#F59E0B]" : "bg-[#CBD5E1]"}`}
                    style={{ width: `${w.percentRemaining}%` }}
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap justify-end gap-2">
                {w.status === "Expired" ? (
                  <Link href="/services/request" className="rounded-full bg-[#EBF4FF] px-4 py-2 text-xs font-bold text-[#075CCC]">
                    Paid Service Help
                  </Link>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => pushToast(`Warranty PDF for ${w.serialNumber} prepared (Demo).`, "info")}
                      className="rounded-full border border-[#DCE6F5] bg-[#F6F9FF] px-4 py-2 text-xs font-bold text-[#071735]"
                    >
                      Download Warranty PDF
                    </button>
                    <Link href={`/account/warranties/claim?warrantyId=${w.id}`} className="rounded-full bg-[#071735] px-5 py-2 text-xs font-bold text-white">
                      Raise Warranty Claim
                    </Link>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AuthGuard>
  );
}

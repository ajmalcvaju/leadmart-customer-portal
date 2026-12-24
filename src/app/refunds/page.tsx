"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";
import { formatINR } from "@/lib/money";

const TABS = ["All Refunds", "Pending", "Processing", "Partial Refund", "Completed", "Failed"] as const;

export default function RefundsPage() {
  const { refunds } = usePortal();
  const [tab, setTab] = useState<string>("All Refunds");

  const filtered = tab === "All Refunds" ? refunds : refunds.filter((r) => r.status === tab);

  return (
    <AuthGuard returnPath="/refunds">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex items-center justify-between px-5 py-3.5">
          <Link href="/account" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> My Account
          </Link>
          <h1 className="font-display text-lg font-extrabold text-[#071735]">My Refunds &amp; Settlements</h1>
          <Link href="/support/tickets/new" className="rounded-full bg-[#FEECEC] px-3.5 py-1.5 text-xs font-bold text-[#B91C1C]">
            Report Refund Issue
          </Link>
        </div>

        <div className="mb-5 flex flex-wrap gap-2">
          {TABS.map((tb) => (
            <button
              key={tb}
              type="button"
              onClick={() => setTab(tb)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                tab === tb ? "bg-[#071735] text-white" : "border border-[#DCE6F5] bg-white text-[#475569]"
              }`}
            >
              {tb}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filtered.map((rf) => (
            <div
              key={rf.id}
              className={`lm-card p-6 ${rf.status === "Failed" ? "border-[#FAC7C7]" : ""}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-id text-sm font-extrabold text-[#071735]">{rf.id}</span>
                    <Badge
                      tone={
                        rf.status === "Completed"
                          ? "confirmed"
                          : rf.status === "Failed"
                          ? "danger"
                          : rf.status === "Partial Refund"
                          ? "install"
                          : "info"
                      }
                    >
                      {rf.status}
                    </Badge>
                  </div>
                  <p className="font-display mt-1.5 text-base font-bold text-[#071735]">{rf.title}</p>
                  <p className="mt-0.5 text-xs text-[#475569]">
                    Order {rf.orderId} • Original Method: {rf.originalMethod} • Initiated {rf.initiatedAt}
                  </p>
                  {rf.failureReason && <p className="mt-1 text-xs font-semibold text-[#B91C1C]">{rf.failureReason}</p>}
                </div>

                <div className="text-right">
                  <p className="font-mono-id text-xl font-extrabold text-[#071735]">{formatINR(rf.amountPaise)}</p>
                  {rf.razorpayRef && <p className="font-mono-id text-[11px] text-[#475569]">Ref: {rf.razorpayRef}</p>}
                  {rf.creditedAt && <p className="text-[11px] font-bold text-[#0A7B3F]">Credited {rf.creditedAt}</p>}
                  {rf.status === "Failed" && (
                    <Link href="/support/tickets/new" className="mt-2 inline-block rounded-full bg-[#FEECEC] px-3.5 py-1.5 text-xs font-bold text-[#B91C1C]">
                      Report Refund Issue
                    </Link>
                  )}
                </div>
              </div>

              {rf.status === "Processing" && (
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {["1. Initiated", "2. Bank Processing", "3. Settled", "4. Credited"].map((s, i) => (
                    <span
                      key={s}
                      className={`rounded-full py-1.5 text-center text-xs font-bold ${
                        i + 1 < rf.stepIndex
                          ? "bg-[#E6F7EE] text-[#0A7B3F]"
                          : i + 1 === rf.stepIndex
                          ? "border-2 border-[#075CCC] bg-[#EBF4FF] text-[#075CCC]"
                          : "bg-[#F1F5F9] text-[#64748B]"
                      }`}
                    >
                      {s} {i + 1 < rf.stepIndex ? "✓" : ""}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </AuthGuard>
  );
}

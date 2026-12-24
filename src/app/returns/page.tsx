"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";

const RMA_STEPS = ["1. Submitted", "2. Review", "3. Approved", "4. Pickup Set", "5. Collected", "6. QC Check", "7. Refund / Swap", "8. Completed"];

export default function ReturnsTrackingPage() {
  const { returns } = usePortal();
  const [selectedId, setSelectedId] = useState(returns[0]?.id ?? "");
  const rma = returns.find((r) => r.id === selectedId) ?? returns[0];

  return (
    <AuthGuard returnPath="/returns">
      <div className="mx-auto max-w-[1150px] px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex items-center justify-between px-5 py-3.5">
          <Link href="/orders" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> My Orders
          </Link>
          <h1 className="font-display text-lg font-extrabold text-[#071735]">Return &amp; Replacement Tracking</h1>
          <Link href="/refunds" className="rounded-full bg-[#E6F7EE] px-4 py-1.5 text-xs font-bold text-[#0A7B3F]">
            My Refunds
          </Link>
        </div>

        <div className="mb-5 flex flex-wrap gap-2">
          {returns.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setSelectedId(r.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold ${
                rma?.id === r.id ? "bg-[#071735] text-white" : "border border-[#DCE6F5] bg-white text-[#475569]"
              }`}
            >
              {r.resolution} Journey ({r.id})
            </button>
          ))}
        </div>

        {rma && (
          <div className="lm-card p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-mono-id text-xs font-bold text-[#075CCC]">{rma.id} • Order {rma.orderId}</p>
                <h2 className="font-display mt-1 text-2xl font-extrabold text-[#071735]">
                  {rma.resolution} — {rma.productName}
                </h2>
                <p className="mt-0.5 text-xs text-[#475569]">
                  Seller: {rma.sellerName} • Reason: {rma.reason} • {rma.description}
                </p>
              </div>
              <Badge tone="info">{rma.status}</Badge>
            </div>

            <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[#EDF3FE]" aria-hidden="true">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#10A657] to-[#075CCC] transition-[width] duration-500 ease-out"
                style={{ width: `${Math.round(((rma.stepIndex - 1) / (RMA_STEPS.length - 1)) * 100)}%` }}
              />
            </div>

            <ol aria-label="Return and replacement progress" className="mt-4 flex flex-wrap gap-2">
              {RMA_STEPS.map((s, i) => {
                const idx = i + 1;
                const done = idx < rma.stepIndex;
                const active = idx === rma.stepIndex;
                return (
                  <li
                    key={s}
                    aria-current={active ? "step" : undefined}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      done
                        ? "bg-[#E6F7EE] text-[#0A7B3F]"
                        : active
                        ? "border-2 border-[#071735] bg-[#EBF4FF] text-[#071735] shadow-sm"
                        : "bg-[#F1F5F9] text-[#64748B]"
                    }`}
                  >
                    {s} {done ? "✓" : ""}
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </div>
    </AuthGuard>
  );
}

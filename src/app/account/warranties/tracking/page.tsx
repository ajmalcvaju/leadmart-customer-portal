"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Upload, AlertTriangle } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";
import { t } from "@/lib/i18n";

const STEPS = ["1. Submitted", "2. Under Review", "3. Verified", "4. Approved", "5. Scheduled", "6. Repair / Swap", "7. Completed"];

export default function WarrantyTrackingPage() {
  const { warrantyClaims, resubmitWarrantyEvidence, locale } = usePortal();
  const [selectedId, setSelectedId] = useState(warrantyClaims[0]?.id ?? "");
  const [extraNote, setExtraNote] = useState("");

  const claim = warrantyClaims.find((c) => c.id === selectedId) ?? warrantyClaims[0];

  return (
    <AuthGuard returnPath="/account/warranties/tracking">
      <div className="mx-auto max-w-[1150px] px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex items-center justify-between px-5 py-3.5">
          <Link href="/account/warranties" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> My Warranties
          </Link>
          <h1 className="font-display text-lg font-extrabold text-[#071735]">Warranty Claim Tracking</h1>
          <Link href="/support" className="rounded-full bg-[#EBF4FF] px-3.5 py-1.5 text-xs font-bold text-[#075CCC]">
            Contact Support
          </Link>
        </div>

        <div className="mb-5 flex flex-wrap gap-2">
          {warrantyClaims.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedId(c.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold ${
                claim?.id === c.id ? "bg-[#071735] text-white" : "border border-[#DCE6F5] bg-white text-[#475569]"
              }`}
            >
              {c.status === "Rejected" && locale === "ml" ? t(locale, "status.warrantyRejected") : `${c.status} (${c.id})`}
            </button>
          ))}
        </div>

        {claim && (
          <div className="lm-card p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-mono-id text-xs font-bold text-[#075CCC]">{claim.id} • {claim.provider}</p>
                <h2 className="font-display mt-1 text-2xl font-extrabold text-[#071735]">{claim.productName}</h2>
                <p className="text-xs text-[#475569]">Serial: {claim.serialNumber} • {claim.issueDescription}</p>
              </div>
              <Badge tone={claim.status === "Rejected" ? "danger" : claim.status === "Additional Info Requested" ? "warning" : "info"}>
                {claim.status === "Rejected" ? t(locale, "status.warrantyRejected") : claim.status}
              </Badge>
            </div>

            {/* 7-step pill tracker */}
            <ol aria-label="Warranty claim progress" className="mt-6 flex flex-wrap gap-2">
              {STEPS.map((s, i) => {
                const idx = i + 1;
                const done = idx < claim.stepIndex && claim.status !== "Rejected";
                const active = idx === claim.stepIndex;
                return (
                  <li
                    key={s}
                    aria-current={active ? "step" : undefined}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      claim.status === "Rejected" && active
                        ? "border-2 border-[#B91C1C] bg-[#FEECEC] text-[#B91C1C]"
                        : done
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

            {/* Recovery paths for Additional Info Requested or Rejected Claim */}
            {(claim.status === "Additional Info Requested" || claim.status === "Rejected") && (
              <div className={`mt-6 rounded-2xl border p-5 ${claim.status === "Rejected" ? "border-[#FAC7C7] bg-[#FEECEC]" : "border-[#FDE2A7] bg-[#FEF7E6]"}`}>
                <p className="flex items-center gap-2 text-sm font-bold text-[#071735]">
                  <AlertTriangle className="h-4 w-4 text-[#B91C1C]" />
                  {claim.status === "Rejected" ? "Claim Rejected — Recovery Options Available" : "Additional Evidence Requested"}
                </p>
                <p className="mt-1 text-xs text-[#334155]">{claim.reviewerNote}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <input
                    value={extraNote}
                    onChange={(e) => setExtraNote(e.target.value)}
                    placeholder="Add explanation or appeal note..."
                    className="flex-1 min-w-[200px] rounded-full border border-[#DCE6F5] bg-white px-4 py-2 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      resubmitWarrantyEvidence(claim.id, extraNote || "Uploaded latch diagnostic video", "diagnostic_followup.mp4");
                      setExtraNote("");
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#071735] px-4 py-2 text-xs font-bold text-white"
                  >
                    <Upload className="h-3.5 w-3.5" /> Submit Evidence / Appeal
                  </button>
                  {claim.status === "Rejected" && (
                    <Link href="/services/request" className="rounded-full bg-white border border-[#DCE6F5] px-4 py-2 text-xs font-bold text-[#075CCC]">
                      Book Paid Repair Instead
                    </Link>
                  )}
                </div>
              </div>
            )}

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#F6F9FF] p-4">
                <p className="font-display text-sm font-bold text-[#071735]">Service Appointment</p>
                <p className="mt-1 text-xs text-[#475569]">{claim.appointmentInfo ?? "Scheduled once verification completes"}</p>
                {claim.engineerInfo && <p className="mt-0.5 text-xs font-semibold text-[#071735]">Engineer: {claim.engineerInfo}</p>}
              </div>
              <div className="rounded-2xl bg-[#F6F9FF] p-4">
                <p className="font-display text-sm font-bold text-[#071735]">Supporting Documents</p>
                <p className="font-mono-id mt-1 text-xs text-[#071735]">{claim.documents.join(" • ")}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </AuthGuard>
  );
}

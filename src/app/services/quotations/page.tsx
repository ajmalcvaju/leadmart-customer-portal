"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ShieldCheck, RefreshCw } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";
import { formatINR } from "@/lib/money";

export default function QuotationsPage() {
  const router = useRouter();
  const { quotations, updateQuotationStatus, pushToast } = usePortal();
  const [tab, setTab] = useState<"Pending" | "Accepted" | "Declined" | "Expired">("Pending");
  const [revisionNote, setRevisionNote] = useState("");
  const [showRevisionBox, setShowRevisionBox] = useState(false);

  const list = quotations.filter((q) => {
    if (tab === "Pending") return q.status === "Pending" || q.status === "Revision Requested";
    return q.status === tab;
  });

  const activeQuote = list[0] ?? quotations[0];

  return (
    <AuthGuard returnPath="/services/quotations">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
          <Link href="/services/requests" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> My Requests
          </Link>
          <h1 className="font-display text-lg font-extrabold text-[#071735]">My Quotations</h1>
          <div className="flex gap-2">
            <button type="button" onClick={() => pushToast("Quotation PDF prepared (Demo).", "info")} className="rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-bold">
              Download PDF
            </button>
            <Link href="/support/tickets/new" className="rounded-full bg-[#FFF1E5] px-3.5 py-1.5 text-xs font-bold text-[#B85000]">
              Ask a Question
            </Link>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {(["Pending", "Accepted", "Declined", "Expired"] as const).map((tb) => {
            const count = quotations.filter((q) =>
              tb === "Pending" ? q.status === "Pending" || q.status === "Revision Requested" : q.status === tb
            ).length;
            return (
              <button
                key={tb}
                type="button"
                onClick={() => setTab(tb)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold ${
                  tab === tb ? "bg-[#071735] text-white" : "border border-[#DCE6F5] bg-white text-[#475569]"
                }`}
              >
                {tb} ({count})
              </button>
            );
          })}
        </div>

        {!activeQuote || list.length === 0 ? (
          <div className="lm-card p-10 text-center text-sm text-[#475569]">
            No quotations in the <strong>{tab}</strong> tab.
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lm-card p-6 sm:p-8 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="install" className="font-mono-id">{activeQuote.id}</Badge>
                <Badge tone="info">Valid until {activeQuote.validUntil}</Badge>
                <Badge tone={activeQuote.status === "Accepted" ? "confirmed" : activeQuote.status === "Expired" ? "danger" : "confirmed"}>
                  {activeQuote.status}
                </Badge>
              </div>

              <h2 className="font-display mt-3 text-3xl font-extrabold text-[#071735]">{activeQuote.title}</h2>
              <p className="mt-1 text-xs text-[#475569]">
                Linked Request: <Link href={`/services/requests/${activeQuote.serviceRequestId}`} className="font-mono-id font-bold text-[#075CCC] underline">{activeQuote.serviceRequestId}</Link> • Issued {activeQuote.issuedAt}
              </p>

              <div className="mt-4">
                <p className="text-[10px] font-bold uppercase text-[#64748B]">Installer Company</p>
                <p className="text-sm font-extrabold text-[#071735]">{activeQuote.installerCompany}</p>
                <p className="font-mono-id text-xs text-[#475569]">GSTIN: {activeQuote.installerGstin}</p>
              </div>

              {/* Double-Charge Protection Banner */}
              {activeQuote.doubleChargeProtected && (
                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#BCEAD0] bg-[#E6F7EE] p-4 text-xs text-[#0A7B3F]">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
                  <div>
                    <p className="font-bold text-sm">Double-Charge Protection Active</p>
                    <p className="mt-0.5">
                      Hardware already purchased on LeadMart360 is excluded from billing (₹0) — you only pay for installation, labour, and additional site materials.
                    </p>
                  </div>
                </div>
              )}

              {/* Itemized Table */}
              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#DCE6F5] text-[11px] font-bold uppercase text-[#64748B]">
                      <th className="py-2.5">Item / Service Description</th>
                      <th className="py-2.5 text-center">Qty</th>
                      <th className="py-2.5 text-right">Unit Price</th>
                      <th className="py-2.5 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDF3FE]">
                    {activeQuote.lines.map((l) => (
                      <tr key={l.id}>
                        <td className="py-3.5 pr-4">
                          <p className="font-bold text-[#071735]">{l.description}</p>
                          {l.subtext && <p className="text-xs text-[#0A7B3F]">{l.subtext}</p>}
                        </td>
                        <td className="font-mono-id py-3.5 text-center">{l.qty}</td>
                        <td className="font-mono-id py-3.5 text-right">{formatINR(l.unitPricePaise)}</td>
                        <td className={`font-mono-id py-3.5 text-right font-bold ${l.excludedPrePaid ? "text-[#0A7B3F]" : "text-[#071735]"}`}>
                          {formatINR(l.unitPricePaise * l.qty)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 grid gap-4 border-t border-[#EDF3FE] pt-4 text-xs text-[#475569] sm:grid-cols-2">
                <div>
                  <p className="font-bold uppercase text-[#64748B]">Warranty</p>
                  <p className="mt-1">{activeQuote.warrantyTerms}</p>
                </div>
                <div>
                  <p className="font-bold uppercase text-[#64748B]">Terms &amp; Escrow</p>
                  <p className="mt-1">{activeQuote.escrowTerms}</p>
                </div>
              </div>
            </div>

            <aside className="lm-card h-fit p-6 lg:col-span-4">
              <h2 className="font-display text-lg font-extrabold text-[#071735]">Quotation Summary</h2>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#475569]">Installation + Labour + Materials</dt>
                  <dd className="font-mono-id font-bold">
                    {formatINR(activeQuote.lines.reduce((s, l) => s + l.unitPricePaise * l.qty, 0))}
                  </dd>
                </div>
                {activeQuote.loyaltyDiscountPaise > 0 && (
                  <div className="flex justify-between text-[#0A7B3F]">
                    <dt>Loyalty Discount</dt>
                    <dd className="font-mono-id font-bold">-{formatINR(activeQuote.loyaltyDiscountPaise)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-xs text-[#64748B]">
                  <dt>GST (18%)</dt>
                  <dd className="font-mono-id">{formatINR(activeQuote.gstPaise)}</dd>
                </div>
                <div className="flex justify-between border-t border-[#DCE6F5] pt-3 text-base font-extrabold">
                  <dt>Grand Total</dt>
                  <dd className="font-mono-id text-xl">{formatINR(activeQuote.grandTotalPaise)}</dd>
                </div>
              </dl>

              <div className="mt-5 space-y-2.5">
                {activeQuote.status === "Expired" ? (
                  <button
                    type="button"
                    onClick={() => updateQuotationStatus(activeQuote.id, "Pending")}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#071735] py-3 text-xs font-bold text-white"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> Request Quote Renewal
                  </button>
                ) : activeQuote.status === "Pending" || activeQuote.status === "Revision Requested" ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        updateQuotationStatus(activeQuote.id, "Accepted");
                        router.push("/services/appointments");
                      }}
                      className="w-full rounded-full bg-[#071735] py-3 text-xs font-bold text-white hover:bg-[#0B2A72]"
                    >
                      Accept &amp; Schedule Appointment →
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowRevisionBox((v) => !v)}
                      className="w-full rounded-full bg-[#EBF4FF] py-2.5 text-xs font-bold text-[#075CCC]"
                    >
                      Request Revision
                    </button>
                    {showRevisionBox && (
                      <div className="space-y-2 rounded-2xl bg-[#F6F9FF] p-3">
                        <textarea
                          rows={2}
                          value={revisionNote}
                          onChange={(e) => setRevisionNote(e.target.value)}
                          placeholder="Describe cable length or scope adjustment..."
                          className="w-full rounded-xl border border-[#DCE6F5] bg-white p-2 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            updateQuotationStatus(activeQuote.id, "Revision Requested", revisionNote);
                            setShowRevisionBox(false);
                          }}
                          className="w-full rounded-full bg-[#075CCC] py-2 text-xs font-bold text-white"
                        >
                          Send Revision Note
                        </button>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => updateQuotationStatus(activeQuote.id, "Declined")}
                      className="w-full rounded-full bg-[#FEECEC] py-2.5 text-xs font-bold text-[#B91C1C]"
                    >
                      Decline Quotation
                    </button>
                  </>
                ) : (
                  <p className="rounded-2xl bg-[#F6F9FF] p-3 text-center text-xs font-semibold text-[#475569]">
                    This quotation is marked <strong>{activeQuote.status}</strong>.
                  </p>
                )}

                <Link
                  href={`/services/requests/${activeQuote.serviceRequestId}`}
                  className="block w-full rounded-full border border-[#DCE6F5] bg-white py-2.5 text-center text-xs font-bold text-[#071735]"
                >
                  Return to Service Request
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </AuthGuard>
  );
}

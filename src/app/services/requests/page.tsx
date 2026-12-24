"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Star } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";
import { formatINR } from "@/lib/money";

const TABS = ["All Requests", "Pending Assignment", "Quotation Received", "Site Visit Scheduled", "Completed"] as const;

export default function MyServiceRequestsPage() {
  const { serviceRequests } = usePortal();
  const [tab, setTab] = useState<string>("All Requests");

  const filtered =
    tab === "All Requests"
      ? serviceRequests
      : serviceRequests.filter((r) => r.status === tab);

  return (
    <AuthGuard returnPath="/services/requests" title="Sign in to view your service requests">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge tone="install">Certified Installation Hub</Badge>
            <h1 className="font-display mt-2 text-3xl font-extrabold text-[#071735]">My Service Requests</h1>
            <p className="mt-1 text-sm text-[#475569]">
              Manage site surveys, installer assignments, itemised quotations, and scheduled installations.
            </p>
          </div>
          <Link
            href="/services/request"
            className="inline-flex items-center gap-2 rounded-full bg-[#071735] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0B2A72]"
          >
            <Plus className="h-4 w-4" /> New Service Request
          </Link>
        </div>

        <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold ${
                tab === t ? "bg-[#071735] text-white" : "border border-[#DCE6F5] bg-white text-[#475569]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {filtered.map((sr) => (
            <div key={sr.id} className="lm-card flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-id text-sm font-extrabold text-[#071735]">{sr.id}</span>
                  <Badge
                    tone={
                      sr.status === "Completed"
                        ? "confirmed"
                        : sr.status === "Quotation Received"
                        ? "install"
                        : sr.status === "Pending Assignment"
                        ? "warning"
                        : "info"
                    }
                  >
                    {sr.status}
                  </Badge>
                </div>

                <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-[#075CCC]">
                  {sr.category.replace(/-/g, " ")}
                </p>
                <h2 className="font-display mt-1 text-lg font-extrabold text-[#071735]">{sr.title}</h2>
                <p className="mt-1 text-xs text-[#475569]">
                  {sr.city} • Submitted {sr.submittedAt}
                  {sr.linkedOrderId ? ` • Linked Order: ${sr.linkedOrderId}` : ""}
                </p>

                <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] px-4 py-3 text-xs">
                  {sr.installer ? (
                    <>
                      <span>
                        Installer: <strong className="text-[#071735]">{sr.installer.company}</strong>
                      </span>
                      {sr.status === "Quotation Received" && sr.estimatedQuotePaise ? (
                        <span className="font-mono-id font-extrabold text-[#071735]">{formatINR(sr.estimatedQuotePaise)}</span>
                      ) : (
                        <Badge tone="confirmed">
                          <Star className="h-3 w-3 fill-current" /> {sr.installer.rating} Verified
                        </Badge>
                      )}
                    </>
                  ) : (
                    <span className="text-[#475569]">Matching certified local engineers near {sr.city}...</span>
                  )}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {sr.status === "Quotation Received" ? (
                  <Link href="/services/quotations" className="rounded-full bg-[#071735] py-2.5 text-center text-xs font-bold text-white">
                    Review Quotation
                  </Link>
                ) : sr.status === "Completed" ? (
                  <Link href={`/services/requests/${sr.id}/complete`} className="rounded-full bg-[#E6F7EE] py-2.5 text-center text-xs font-bold text-[#0A7B3F]">
                    View Completion
                  </Link>
                ) : (
                  <Link href={`/services/requests/${sr.id}/track`} className="rounded-full bg-[#071735] py-2.5 text-center text-xs font-bold text-white">
                    Track Request
                  </Link>
                )}
                <Link href={`/services/requests/${sr.id}`} className="rounded-full border border-[#DCE6F5] bg-white py-2.5 text-center text-xs font-bold text-[#071735]">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AuthGuard>
  );
}

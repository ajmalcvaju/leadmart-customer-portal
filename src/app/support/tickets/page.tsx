"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";

const TABS = ["All Tickets", "Open", "In Progress", "Awaiting Response", "Resolved"] as const;

export default function MySupportTicketsPage() {
  const { tickets } = usePortal();
  const [tab, setTab] = useState<string>("All Tickets");
  const [search, setSearch] = useState("");

  const filtered = tickets.filter((t) => {
    if (tab !== "All Tickets" && t.status !== tab) return false;
    if (search.trim() && !`${t.id} ${t.subject}`.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <AuthGuard returnPath="/support/tickets">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <Link href="/support" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> Help Centre
          </Link>
          <h1 className="font-display text-lg font-extrabold text-[#071735]">My Support Tickets</h1>
          <Link href="/support/tickets/new" className="rounded-full bg-[#071735] px-4 py-1.5 text-xs font-bold text-white">
            New Ticket
          </Link>
        </div>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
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
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search Ticket ID or subject..." className="w-full rounded-full border border-[#DCE6F5] bg-white py-2 pl-9 pr-4 text-xs" />
          </div>
        </div>

        <div className="space-y-3">
          {filtered.map((tk) => (
            <div key={tk.id} className="lm-card flex flex-wrap items-center justify-between gap-4 p-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-id text-sm font-extrabold text-[#071735]">{tk.id}</span>
                  <Badge tone={tk.status === "Resolved" ? "confirmed" : tk.status === "Awaiting Response" ? "warning" : "info"}>
                    {tk.status}
                  </Badge>
                  {tk.unreadCount > 0 && <Badge tone="install">{tk.unreadCount} Unread Reply</Badge>}
                </div>
                <p className="font-display mt-1.5 text-base font-bold text-[#071735]">{tk.subject}</p>
                <p className="mt-0.5 text-xs text-[#475569]">
                  {tk.category}
                  {tk.relatedOrderId ? ` • Order ${tk.relatedOrderId}` : ""}
                  {tk.relatedRequestId ? ` • Request ${tk.relatedRequestId}` : ""} • Updated {tk.updatedAt}
                </p>
              </div>
              <Link href={`/support/tickets/${tk.id}`} className="rounded-full bg-[#071735] px-5 py-2 text-xs font-bold text-white">
                View Details
              </Link>
            </div>
          ))}
        </div>
      </div>
    </AuthGuard>
  );
}

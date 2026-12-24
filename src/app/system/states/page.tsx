"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, AlertCircle, Heart, Archive, BellOff } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { usePortal } from "@/context/PortalContext";

export default function SystemStatesPage() {
  const { isOfflineSimulated, setIsOfflineSimulated } = usePortal();

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
      <div className="lm-card mb-6 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
        <Link href="/account" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
          <ArrowLeft className="h-3.5 w-3.5" /> My Account
        </Link>
        <h1 className="font-display text-lg font-extrabold text-[#071735]">Portal UI States &amp; Feedback Gallery</h1>
        <div className="flex flex-wrap gap-2">
          <Link href="/system/maintenance" className="rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-bold text-[#071735]">Maintenance</Link>
          <Link href="/system/offline" className="rounded-full bg-[#FFF1E5] px-3 py-1 text-xs font-bold text-[#B85000]">Offline</Link>
          <Link href="/non-existent-zone" className="rounded-full bg-[#EBF4FF] px-3 py-1 text-xs font-bold text-[#075CCC]">404</Link>
        </div>
      </div>

      {/* Inline Success & Error/Retry Banners */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="flex items-start gap-3 rounded-2xl border border-[#BCEAD0] bg-[#E6F7EE] p-5 text-[#0A7B3F]">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-display text-base font-extrabold">Success Confirmation State</p>
            <p className="mt-0.5 text-xs">Installation slot confirmed for Tue, Dec 22 at 10:30 AM with Arjun Menon.</p>
          </div>
        </div>

        <div className="flex items-start justify-between gap-3 rounded-2xl border border-[#FAC7C7] bg-[#FEECEC] p-5 text-[#B91C1C]">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <p className="font-display text-base font-extrabold">Network / Payment Retry State</p>
              <p className="mt-0.5 text-xs">Unable to verify UPI intent. Please retry or switch payment method.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsOfflineSimulated(!isOfflineSimulated)}
            className="shrink-0 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#B91C1C] shadow-xs"
          >
            {isOfflineSimulated ? "Go Online" : "Simulate Offline"}
          </button>
        </div>
      </div>

      {/* Empty States */}
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {[
          { icon: Heart, bg: "bg-[#EBF4FF] text-[#075CCC]", title: "Empty Wishlist", desc: "Save CCTV kits, biometric locks, and PoE switches here for quick comparison.", cta: "Explore Products", href: "/products", primary: true },
          { icon: Archive, bg: "bg-[#FFF1E5] text-[#B85000]", title: "No Orders Found", desc: "No orders match the selected date range or status filter.", cta: "Reset Filters", href: "/orders", primary: false },
          { icon: BellOff, bg: "bg-[#E0F2FE] text-[#0369A1]", title: "All Caught Up", desc: "You have zero unread alerts across orders, installations, and quotes.", cta: "Alert Settings", href: "/account/notifications/preferences", primary: false },
        ].map((st) => {
          const Icon = st.icon;
          return (
            <div key={st.title} className="lm-card flex flex-col items-center p-7 text-center">
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${st.bg}`}>
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="font-display mt-4 text-lg font-extrabold text-[#071735]">{st.title}</h2>
              <p className="mt-1 text-xs text-[#475569]">{st.desc}</p>
              <Link
                href={st.href}
                className={`mt-5 rounded-full px-5 py-2 text-xs font-bold ${
                  st.primary ? "bg-[#071735] text-white" : "bg-[#F1F5F9] text-[#071735]"
                }`}
              >
                {st.cta}
              </Link>
            </div>
          );
        })}
      </div>

      {/* Loading Skeleton State */}
      <div className="lm-card mt-6 p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-extrabold text-[#071735]">Loading Skeleton State (Product &amp; Order Cards)</h2>
          <Badge tone="warning">Shimmer Preview</Badge>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-2xl border border-[#EDF3FE] p-4">
              <div className="lm-skeleton h-32 rounded-xl" />
              <div className="lm-skeleton mt-3 h-4 w-3/4 rounded-full" />
              <div className="lm-skeleton mt-2 h-3 w-1/2 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

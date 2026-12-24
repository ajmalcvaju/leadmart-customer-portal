"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BellOff } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";

const CATS = ["All Notifications", "Orders", "Installation", "Service Requests", "Quotations", "Appointments", "Payments", "Offers", "Support"] as const;

export default function NotificationsPage() {
  const { notifications, markNotificationRead, markAllNotificationsRead, clearNotifications } = usePortal();
  const [activeCat, setActiveCat] = useState<string>("All Notifications");

  const filtered =
    activeCat === "All Notifications"
      ? notifications
      : notifications.filter((n) => n.category === activeCat);

  const todayItems = filtered.filter((n) => n.group === "Today");
  const earlierItems = filtered.filter((n) => n.group !== "Today");

  return (
    <AuthGuard returnPath="/account/notifications">
      <div className="mx-auto max-w-[1040px] px-4 py-8 sm:px-6">
        <div className="lm-card mb-5 flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <Link href="/account" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> My Account
          </Link>
          <h1 className="font-display text-lg font-extrabold text-[#071735]">Notification Center</h1>
          <div className="flex items-center gap-2">
            <button type="button" onClick={markAllNotificationsRead} className="rounded-full bg-[#EBF4FF] px-3.5 py-1.5 text-xs font-bold text-[#075CCC]">
              Mark All Read
            </button>
            <Link href="/account/notifications/preferences" className="rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-bold text-[#071735]">
              Preferences
            </Link>
          </div>
        </div>

        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActiveCat(c)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                activeCat === c ? "bg-[#071735] text-white" : "border border-[#DCE6F5] bg-white text-[#475569]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="lm-card flex flex-col items-center justify-center p-12 text-center">
            <BellOff className="h-10 w-10 text-[#075CCC]" />
            <h2 className="font-display mt-3 text-xl font-bold text-[#071735]">All Caught Up</h2>
            <p className="mt-1 text-sm text-[#475569]">You have zero unread alerts in this category.</p>
            <Link href="/account/notifications/preferences" className="mt-5 rounded-full border border-[#DCE6F5] bg-white px-5 py-2 text-xs font-bold text-[#075CCC]">
              Alert Settings
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {[
              { label: "TODAY", list: todayItems },
              { label: "YESTERDAY & EARLIER", list: earlierItems },
            ].map(
              (grp) =>
                grp.list.length > 0 && (
                  <div key={grp.label}>
                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#64748B]">{grp.label}</p>
                    <div className="space-y-3">
                      {grp.list.map((n) => (
                        <div
                          key={n.id}
                          className={`lm-card flex flex-wrap items-center justify-between gap-4 p-5 ${
                            n.highlight === "orange" ? "border-[#FF7900]" : n.unread ? "border-[#075CCC]/40" : ""
                          }`}
                        >
                          <div>
                            <Badge tone={n.highlight === "orange" ? "install" : n.highlight === "green" ? "confirmed" : "info"}>
                              {n.badgeLabel}
                            </Badge>
                            <p className="font-display mt-2 text-base font-bold text-[#071735]">{n.title}</p>
                            <p className="mt-0.5 text-xs text-[#475569]">{n.subtitle}</p>
                          </div>
                          <Link
                            href={n.actionHref}
                            onClick={() => markNotificationRead(n.id)}
                            className={`rounded-full px-4 py-2 text-xs font-bold ${
                              n.highlight === "orange"
                                ? "bg-[#FFF1E5] text-[#B85000]"
                                : n.unread
                                ? "bg-[#071735] text-white"
                                : "bg-[#EBF4FF] text-[#075CCC]"
                            }`}
                          >
                            {n.actionLabel}
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>
                )
            )}

            <div className="flex justify-end">
              <button
                type="button"
                onClick={clearNotifications}
                className="rounded-full bg-[#FEECEC] px-4 py-2 text-xs font-bold text-[#B91C1C]"
              >
                Clear Notification History
              </button>
            </div>
          </div>
        )}
      </div>
    </AuthGuard>
  );
}

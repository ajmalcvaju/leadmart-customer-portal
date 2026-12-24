"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";

const DESCRIPTIONS: Record<string, string> = {
  "Order & Shipment Updates": "Order confirmation, dispatch, courier tracking, and delivery OTP",
  "Installation & Technician Dispatch": "Installer assignment, live arrival ETA, and completion sign-off",
  "Service Requests & Quotations": "New installer quotes, site survey confirmations, and revisions",
  "Payments, Refunds & GST Invoices": "Razorpay receipts, refund settlements, and GST invoice PDFs",
  "Wishlist Price Drops & Offers": "Deals on CCTV kits, smart locks, and security bundles",
};

export default function NotificationPreferencesPage() {
  const { notificationPrefs, updateNotificationPrefs } = usePortal();
  const [draft, setDraft] = useState(notificationPrefs);

  const toggle = (cat: string, ch: "push" | "email" | "sms" | "whatsapp") => {
    setDraft((prev) => ({
      ...prev,
      channels: {
        ...prev.channels,
        [cat]: { ...prev.channels[cat], [ch]: !prev.channels[cat][ch] },
      },
    }));
  };

  return (
    <AuthGuard returnPath="/account/notifications/preferences">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex items-center justify-between px-5 py-4">
          <Link href="/account/notifications" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> Notification Center
          </Link>
          <h1 className="font-display text-lg font-extrabold text-[#071735]">Notification Preferences</h1>
          <Link href="/account" className="rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            My Account
          </Link>
        </div>

        <div className="lm-card overflow-hidden p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EDF3FE]">
            <div>
              <h2 className="font-display text-xl font-extrabold text-[#071735]">Channel &amp; Alert Matrix</h2>
              <p className="text-xs text-[#475569]">Choose how LeadMart360 notifies you about orders, installations, quotes, and security.</p>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[540px] text-left">
              <thead>
                <tr className="border-b border-[#EDF3FE] text-xs font-bold uppercase text-[#64748B]">
                  <th className="py-3">Notification Category</th>
                  <th className="py-3 text-center">Push</th>
                  <th className="py-3 text-center">Email</th>
                  <th className="py-3 text-center">SMS</th>
                  <th className="py-3 text-center">WhatsApp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF3FE]">
                {Object.entries(draft.channels).map(([cat, vals]) => (
                  <tr key={cat}>
                    <td className="py-4 pr-4">
                      <p className="text-sm font-bold text-[#071735]">{cat}</p>
                      <p className="text-xs text-[#475569]">{DESCRIPTIONS[cat]}</p>
                    </td>
                    {(["push", "email", "sms", "whatsapp"] as const).map((ch) => (
                      <td key={ch} className="py-4 text-center">
                        <button
                          type="button"
                          onClick={() => toggle(cat, ch)}
                          aria-label={`${cat} via ${ch}`}
                          aria-pressed={vals[ch]}
                          className={`inline-flex h-7 w-7 items-center justify-center rounded-full border transition ${
                            vals[ch]
                              ? "border-[#071735] bg-[#071735] text-white"
                              : "border-[#CBD5E1] bg-white text-transparent"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lm-card mt-5 flex flex-wrap items-center justify-between gap-4 p-5">
          <div>
            <h2 className="font-display text-base font-bold text-[#071735]">Quiet Hours (Do Not Disturb)</h2>
            <p className="text-xs text-[#475569]">
              Pause promotional push and WhatsApp alerts overnight. Critical security &amp; delivery OTPs still arrive.
            </p>
          </div>
          <div className="font-mono-id flex items-center gap-2 text-xs font-bold">
            <span className="rounded-full bg-[#F1F5F9] px-3 py-1.5">{draft.quietStart}</span>
            <span className="text-[#64748B]">to</span>
            <span className="rounded-full bg-[#F1F5F9] px-3 py-1.5">{draft.quietEnd}</span>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <Link href="/account/notifications" className="rounded-full border border-[#DCE6F5] bg-white px-5 py-2.5 text-sm font-semibold text-[#475569]">
            Cancel
          </Link>
          <button
            type="button"
            onClick={() => updateNotificationPrefs(draft)}
            className="rounded-full bg-[#071735] px-6 py-2.5 text-sm font-bold text-white"
          >
            Save Preferences
          </button>
        </div>
      </div>
    </AuthGuard>
  );
}

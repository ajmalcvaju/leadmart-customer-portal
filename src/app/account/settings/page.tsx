"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Globe, ShieldCheck } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";

export default function AccountSettingsPage() {
  const router = useRouter();
  const { user, locale, setLocale, devices, updateProfile, logoutOtherDevices, logout } = usePortal();
  const [twoFa, setTwoFa] = useState(user?.twoFactorEnabled ?? true);

  return (
    <AuthGuard returnPath="/account/settings">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex items-center justify-between px-5 py-4">
          <Link href="/account" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> My Account
          </Link>
          <h1 className="font-display text-lg font-extrabold text-[#071735]">Account Settings &amp; Security</h1>
          <Link href="/account/profile" className="rounded-full bg-[#EBF4FF] px-3.5 py-1.5 text-xs font-bold text-[#075CCC]">
            Edit Profile
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="lm-card p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBF4FF] text-[#075CCC]">
                <Globe className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-base font-bold text-[#071735]">Language &amp; Region</h2>
                <p className="text-xs text-[#475569]">Portal display language and currency</p>
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="set-lang" className="block text-xs font-bold text-[#071735]">Preferred Language</label>
              <select
                id="set-lang"
                value={locale}
                onChange={(e) => setLocale(e.target.value as "en" | "ml")}
                className="mt-1.5 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm"
              >
                <option value="en">English (India)</option>
                <option value="ml">മലയാളം (Malayalam)</option>
              </select>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-[#475569]">
              <span>Currency &amp; Tax Format</span>
              <span className="font-mono-id font-bold text-[#071735]">INR (₹) • GST 18%</span>
            </div>
          </div>

          <div className="lm-card p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F7EE] text-[#0A7B3F]">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-base font-bold text-[#071735]">Login &amp; Two-Factor Security</h2>
                <p className="text-xs text-[#475569]">Protect orders, GST invoices, and saved addresses</p>
              </div>
            </div>

            <label className="mt-4 flex cursor-pointer items-center justify-between rounded-xl border border-[#EDF3FE] bg-[#F6F9FF] p-3">
              <div>
                <p className="text-sm font-bold text-[#071735]">SMS &amp; WhatsApp 2FA</p>
                <p className="font-mono-id text-xs text-[#475569]">+91 {user?.mobile}</p>
              </div>
              <input
                type="checkbox"
                checked={twoFa}
                onChange={(e) => {
                  setTwoFa(e.target.checked);
                  updateProfile({ twoFactorEnabled: e.target.checked });
                }}
                className="h-5 w-5 accent-[#071735]"
              />
            </label>
          </div>
        </div>

        {/* Active Sessions */}
        <div className="lm-card mt-5 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-bold text-[#071735]">Active Sessions</h2>
              <p className="font-mono-id text-xs text-[#475569]">Devices signed in to Customer ID {user?.id}</p>
            </div>
            <button
              type="button"
              onClick={logoutOtherDevices}
              className="rounded-full bg-[#FFF1E5] px-4 py-1.5 text-xs font-bold text-[#B85000]"
            >
              Sign Out Other Devices
            </button>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {devices.map((d) => (
              <div key={d.id} className="flex items-center justify-between rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4">
                <div>
                  <p className="text-sm font-bold text-[#071735]">{d.name}</p>
                  <p className="text-xs text-[#475569]">{d.location} • {d.lastActive}</p>
                </div>
                <Badge tone={d.isCurrent ? "confirmed" : "info"}>{d.isCurrent ? "This Device" : "Verified"}</Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="lm-card mt-5 flex flex-wrap items-center justify-between gap-3 p-5">
          <div>
            <h2 className="font-display text-sm font-bold text-[#071735]">Account Security, Sign Out &amp; Lifecycle</h2>
            <p className="text-xs text-[#475569]">Manage OTP recovery, active devices, or account deactivation.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/account/security" className="rounded-full bg-[#EBF4FF] px-4 py-2 text-xs font-bold text-[#075CCC]">
              Account Security
            </Link>
            <Link href="/account/lifecycle" className="rounded-full bg-[#071735] px-4 py-2 text-xs font-bold text-white">
              Session &amp; Lifecycle
            </Link>
            <button
              type="button"
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="rounded-full bg-[#FEECEC] px-4 py-2 text-xs font-bold text-[#B91C1C]"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}

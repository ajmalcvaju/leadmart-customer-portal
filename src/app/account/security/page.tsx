"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";

export default function AccountSecurityPage() {
  const { user, devices, logoutOtherDevices } = usePortal();

  return (
    <AuthGuard returnPath="/account/security">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex items-center justify-between px-5 py-4">
          <Link href="/account/settings" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> Account Settings
          </Link>
          <h1 className="font-display text-lg font-extrabold text-[#071735]">Account Security</h1>
          <Link href="/account/devices" className="rounded-full bg-[#EBF4FF] px-3.5 py-1.5 text-xs font-bold text-[#075CCC]">
            Manage Devices
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="lm-card p-6">
            <h2 className="font-display text-lg font-extrabold text-[#071735]">Verified Contact &amp; OTP</h2>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4">
                <div>
                  <p className="text-xs text-[#475569]">Primary Mobile Number</p>
                  <p className="font-mono-id text-sm font-bold text-[#071735]">+91 {user?.mobile}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge tone="confirmed">Verified</Badge>
                  <Link href="/account/profile" className="rounded-full border border-[#DCE6F5] bg-white px-3 py-1 text-xs font-semibold">
                    Change
                  </Link>
                </div>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4">
                <div>
                  <p className="text-xs text-[#475569]">Email Address</p>
                  <p className="text-sm font-bold text-[#071735]">{user?.email || "Not set"}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge tone="confirmed">Verified</Badge>
                  <Link href="/account/profile" className="rounded-full border border-[#DCE6F5] bg-white px-3 py-1 text-xs font-semibold">
                    Change
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="lm-card p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-extrabold text-[#071735]">Recent Security Activity</h2>
              <Link href="/account/devices" className="text-xs font-bold text-[#075CCC] hover:underline">
                {devices.length} Active Devices
              </Link>
            </div>
            <div className="mt-4 space-y-3">
              {devices.slice(0, 2).map((d) => (
                <div key={d.id} className="flex items-center justify-between rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-3.5">
                  <div>
                    <p className="text-sm font-bold text-[#071735]">{d.name}</p>
                    <p className="text-xs text-[#475569]">{d.location} • {d.lastActive}</p>
                  </div>
                  <Badge tone={d.isCurrent ? "confirmed" : "info"}>{d.isCurrent ? "Current" : "Verified"}</Badge>
                </div>
              ))}
              <button
                type="button"
                onClick={logoutOtherDevices}
                className="w-full rounded-full bg-[#FFF1E5] py-2.5 text-xs font-bold text-[#B85000]"
              >
                Logout All Other Devices
              </button>
            </div>
          </div>
        </div>

        <div className="lm-card mt-5 flex flex-wrap items-center justify-between gap-4 p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBF4FF] text-[#075CCC]">
              <Shield className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-sm font-bold text-[#071735]">Account Recovery &amp; Lifecycle</h2>
              <p className="text-xs text-[#475569]">Update recovery options or manage account deactivation &amp; deletion.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/auth/recovery" className="rounded-full bg-[#EBF4FF] px-4 py-2 text-xs font-bold text-[#075CCC]">
              Account Recovery
            </Link>
            <Link href="/account/lifecycle" className="rounded-full bg-[#FEECEC] px-4 py-2 text-xs font-bold text-[#B91C1C]">
              Deactivate / Delete Account
            </Link>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}

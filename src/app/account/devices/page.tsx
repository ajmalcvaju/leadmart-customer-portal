"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Laptop, Smartphone, Monitor } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";

export default function ActiveDevicesPage() {
  const { user, devices, revokeDevice, logoutOtherDevices } = usePortal();

  return (
    <AuthGuard returnPath="/account/devices">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <Link href="/account/security" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> Account Security
          </Link>
          <h1 className="font-display text-lg font-extrabold text-[#071735]">Active Device Management</h1>
          <button
            type="button"
            onClick={logoutOtherDevices}
            className="rounded-full bg-[#FFF1E5] px-4 py-1.5 text-xs font-bold text-[#B85000]"
          >
            Logout All Other Devices
          </button>
        </div>

        <div className="lm-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#EDF3FE]">
            <div>
              <h2 className="font-display text-xl font-extrabold text-[#071735]">Signed-In Devices</h2>
              <p className="font-mono-id text-xs text-[#475569]">Customer ID {user?.id} • Review and revoke access from unfamiliar sessions.</p>
            </div>
            <Badge tone="info">{devices.length} Active Session{devices.length !== 1 ? "s" : ""}</Badge>
          </div>

          <div className="mt-4 space-y-3">
            {devices.map((d) => (
              <div
                key={d.id}
                className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${
                  d.isCurrent ? "border-[#BCEAD0] bg-[#E6F7EE]/60" : "border-[#DCE6F5] bg-[#F6F9FF]"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${d.isCurrent ? "bg-[#E6F7EE] text-[#0A7B3F]" : "bg-[#EBF4FF] text-[#075CCC]"}`}>
                    {d.name.includes("iPhone") ? <Smartphone className="h-5 w-5" /> : d.name.includes("Windows") ? <Monitor className="h-5 w-5" /> : <Laptop className="h-5 w-5" />}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-[#071735]">{d.name}</p>
                      {d.isCurrent && <Badge tone="confirmed">This Device</Badge>}
                    </div>
                    <p className="font-mono-id text-xs text-[#475569]">
                      {d.location} • IP {d.ipMasked} • {d.lastActive}
                    </p>
                  </div>
                </div>

                {d.isCurrent ? (
                  <span className="text-xs font-bold text-[#0A7B3F]">Primary Session</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => revokeDevice(d.id)}
                    className="rounded-full bg-[#FEECEC] px-4 py-1.5 text-xs font-bold text-[#B91C1C] hover:bg-[#FAD6D6]"
                  >
                    Sign Out
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}

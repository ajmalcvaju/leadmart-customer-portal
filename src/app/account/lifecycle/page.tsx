"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";

export default function AccountLifecyclePage() {
  const router = useRouter();
  const { user, devices, logout, logoutOtherDevices, pushToast } = usePortal();
  const [deleteText, setDeleteText] = useState("");

  return (
    <AuthGuard returnPath="/account/lifecycle">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex items-center justify-between px-5 py-4">
          <Link href="/account/security" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> Account Security
          </Link>
          <h1 className="font-display text-lg font-extrabold text-[#071735]">Session &amp; Account Lifecycle</h1>
          <span className="font-mono-id text-xs font-bold text-[#475569]">{user?.id}</span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="lm-card flex flex-col justify-between p-6">
            <div>
              <Badge tone="info">Session Control</Badge>
              <h2 className="font-display mt-3 text-xl font-extrabold text-[#071735]">Logout Current Device</h2>
              <p className="mt-1 text-sm text-[#475569]">
                Ends your session on this browser. Your orders, warranties, and saved addresses remain safe.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="mt-5 w-full rounded-full bg-[#071735] py-3 text-sm font-bold text-white"
            >
              Confirm Logout
            </button>
          </div>

          <div className="lm-card flex flex-col justify-between p-6">
            <div>
              <Badge tone="install">All Sessions</Badge>
              <h2 className="font-display mt-3 text-xl font-extrabold text-[#071735]">Logout All Devices</h2>
              <p className="mt-1 text-sm text-[#475569]">
                Signs out all {devices.length} active devices immediately and requires fresh OTP verification to sign back in.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                logoutOtherDevices();
                logout();
                router.push("/auth/login");
              }}
              className="mt-5 w-full rounded-full bg-[#FFF1E5] py-3 text-sm font-bold text-[#B85000]"
            >
              Logout All {devices.length} Devices
            </button>
          </div>

          <div className="lm-card flex flex-col justify-between p-6">
            <div>
              <Badge tone="warning">Reversible</Badge>
              <h2 className="font-display mt-3 text-xl font-extrabold text-[#071735]">Deactivate Account Temporarily</h2>
              <p className="mt-1 text-sm text-[#475569]">
                Pauses notifications and portal access while preserving your GST invoices and warranty records. Reactivate anytime via OTP.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                pushToast("Account temporarily deactivated (Demo). Reactivate anytime via OTP.", "warning");
                logout();
                router.push("/");
              }}
              className="mt-5 w-full rounded-full bg-[#FEF7E6] py-3 text-sm font-bold text-[#9A5B00]"
            >
              Deactivate Temporarily
            </button>
          </div>

          <div className="rounded-3xl border-2 border-[#FAC7C7] bg-white p-6">
            <Badge tone="danger">Permanent Action</Badge>
            <h2 className="font-display mt-3 text-xl font-extrabold text-[#B91C1C]">Delete Account Permanently</h2>
            <p className="mt-1 text-xs leading-relaxed text-[#475569]">
              Permanently removes your profile, wishlist, and saved addresses. GST tax records are retained as required by Indian law.
            </p>
            <input
              value={deleteText}
              onChange={(e) => setDeleteText(e.target.value)}
              placeholder="Type DELETE to confirm"
              aria-label="Type DELETE to confirm permanent account deletion"
              className="font-mono-id mt-4 w-full rounded-xl border border-[#FAC7C7] bg-[#FFF8F8] px-3.5 py-2.5 text-sm"
            />
            <button
              type="button"
              disabled={deleteText !== "DELETE"}
              onClick={() => {
                pushToast("Permanent deletion request logged (Demo).", "error");
                logout();
                router.push("/");
              }}
              className="mt-3 w-full rounded-full bg-[#B91C1C] py-3 text-sm font-bold text-white disabled:opacity-40"
            >
              Request Permanent Deletion
            </button>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { Lock } from "lucide-react";
import { usePortal } from "@/context/PortalContext";

export function AuthGuard({
  children,
  returnPath,
  title = "Sign in to access your LeadMart360 account",
}: {
  children: React.ReactNode;
  returnPath: string;
  title?: string;
}) {
  const { isAuthenticated, openAuthModal } = usePortal();

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
        <div className="lm-card p-8 sm:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EBF4FF] text-[#075CCC]">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="font-display mt-4 text-2xl font-extrabold text-[#071735]">{title}</h1>
          <p className="mt-2 text-sm text-[#475569]">
            Verify your +91 mobile number with OTP to view your private orders, installations, GST invoices, and warranties.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => openAuthModal("Sign in with OTP to access your protected account records.", returnPath)}
              className="rounded-full bg-[#071735] px-6 py-3 text-sm font-bold text-white hover:bg-[#0B2A72]"
            >
              Sign In with OTP
            </button>
            <Link
              href="/auth/login"
              className="rounded-full border border-[#DCE6F5] bg-white px-6 py-3 text-sm font-bold text-[#075CCC]"
            >
              Full Sign-In Page
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

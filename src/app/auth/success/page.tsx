"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, User, ArrowRight } from "lucide-react";
import { usePortal } from "@/context/PortalContext";

const STATES = [
  { id: "login", label: "Login Successful", title: "Login Successful", desc: "Your session is verified and your saved cart & service preferences are ready." },
  { id: "register", label: "Registration Completed", title: "Registration Completed", desc: "Welcome to LeadMart360. Your customer profile is active across Kerala." },
  { id: "mobile", label: "Mobile Verified", title: "Mobile Verified", desc: "Your Indian mobile number is verified for OTP alerts and delivery security." },
  { id: "profile", label: "Profile Setup Completed", title: "Profile Setup Completed", desc: "Your personal and GST billing preferences are saved for faster checkout." },
] as const;

function AuthSuccessContent() {
  const searchParams = useSearchParams();
  const initial = searchParams.get("state") ?? "login";
  const [active, setActive] = useState(initial);
  const { user, cart } = usePortal();

  const current = STATES.find((s) => s.id === active) ?? STATES[0];

  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <div className="lm-card p-8 text-center sm:p-10">
        <div className="mb-3 flex justify-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#075CCC]" />
          <span className="h-2 w-2 rounded-full bg-[#FF7900]" />
          <span className="h-2 w-2 rounded-full bg-[#10A657]" />
          <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
          <span className="h-2 w-2 rounded-full bg-[#0085FF]" />
        </div>

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E6F7EE] text-[#0A7B3F]">
          <CheckCircle2 className="h-9 w-9" />
        </div>

        <h1 className="font-display mt-5 text-3xl font-extrabold text-[#071735]">{current.title}</h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#475569]">
          {user ? `Welcome back, ${user.fullName}. ` : ""}{current.desc}
        </p>

        <div className="mx-auto mt-6 flex max-w-md items-center justify-between rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4 text-left">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EBF4FF] text-[#075CCC]">
              <User className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#071735]">Quick Start: My Account</p>
              <p className="text-xs text-[#475569]">View orders, installations &amp; warranties</p>
            </div>
          </div>
          <Link href="/account" className="rounded-full bg-[#EBF4FF] px-3.5 py-1.5 text-xs font-bold text-[#075CCC]">
            Open
          </Link>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-full bg-[#071735] px-6 py-3 text-sm font-bold text-white hover:bg-[#0B2A72]"
          >
            Go to Customer Dashboard <ArrowRight className="h-4 w-4" />
          </Link>
          {cart.length > 0 && (
            <Link
              href="/checkout"
              className="rounded-full border border-[#DCE6F5] bg-white px-6 py-3 text-sm font-bold text-[#071735] hover:border-[#075CCC]"
            >
              Return to Checkout
            </Link>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {STATES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActive(s.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
              active === s.id ? "bg-[#071735] text-white" : "border border-[#DCE6F5] bg-white text-[#475569]"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function AuthSuccessPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-md p-8"><div className="lm-skeleton h-80 rounded-3xl" /></div>}>
      <AuthSuccessContent />
    </Suspense>
  );
}

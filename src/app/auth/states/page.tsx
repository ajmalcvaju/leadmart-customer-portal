"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Badge, type BadgeTone } from "@/components/ui/Badge";

const AUTH_STATES: Array<{ badge: string; tone: BadgeTone; title: string; desc: string; border: string }> = [
  { badge: "Invalid Mobile Number", tone: "danger", title: "Enter a Valid +91 Number", desc: "Mobile numbers must be 10 digits starting with 6, 7, 8, or 9.", border: "border-[#FAC7C7]" },
  { badge: "Incorrect OTP", tone: "danger", title: "Code Does Not Match", desc: "Please check the 6-digit SMS code. 2 attempts remaining.", border: "border-[#FAC7C7]" },
  { badge: "Expired OTP", tone: "warning", title: "OTP Validity Ended", desc: "Your code expired after 5 minutes. Tap Resend OTP for a fresh code.", border: "border-[#FDE2A7]" },
  { badge: "Session Expired", tone: "warning", title: "Signed Out for Security", desc: "Your session timed out. Sign in with OTP again to continue safely.", border: "border-[#FDE2A7]" },
  { badge: "Temporary Restriction", tone: "danger", title: "Too Many OTP Attempts", desc: "Please wait 15 minutes before requesting another verification code.", border: "border-[#FAC7C7]" },
  { badge: "Network Failure", tone: "install", title: "Connection Interrupted", desc: "Unable to reach LeadMart360 servers. Check Wi-Fi or mobile data.", border: "border-[#FFD5B0]" },
  { badge: "Server Unavailable", tone: "install", title: "Service Temporarily Busy", desc: "Our authentication gateway is refreshing. Please retry in a moment.", border: "border-[#FFD5B0]" },
  { badge: "Verification Pending", tone: "info", title: "GSTIN / Email Pending", desc: "Your contact verification is in progress. Check your inbox.", border: "border-[#C5DEFF]" },
  { badge: "Loading State", tone: "info", title: "Verifying Credentials...", desc: "Securing your Customer Portal session and loading saved cart.", border: "border-[#C5DEFF]" },
  { badge: "Success State", tone: "confirmed", title: "Identity Verified", desc: "Mobile number verified. Redirecting to your Customer Portal.", border: "border-[#BCEAD0]" },
  { badge: "Recovery Pending", tone: "warning", title: "Recovery Review in Progress", desc: "Ticket REC-2026-881 is awaiting manual identity verification.", border: "border-[#FDE2A7]" },
];

export default function AuthStatesPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
      <div className="lm-card mb-6 flex items-center justify-between px-5 py-4">
        <Link href="/auth/login" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Sign In
        </Link>
        <h1 className="font-display text-lg font-extrabold text-[#071735]">Authentication &amp; System States</h1>
        <Badge tone="info">11 States</Badge>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {AUTH_STATES.map((st) => (
          <div key={st.badge} className={`rounded-2xl border bg-white p-5 shadow-xs ${st.border}`}>
            <Badge tone={st.tone}>{st.badge}</Badge>
            <h2 className="font-display mt-3 text-base font-bold text-[#071735]">{st.title}</h2>
            <p className="mt-1 text-xs leading-relaxed text-[#475569]">{st.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

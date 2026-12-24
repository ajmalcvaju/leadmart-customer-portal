"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Sparkles, AlertTriangle, RefreshCw } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { SEED_CUSTOMERS } from "@/lib/seed";
import { Badge } from "@/components/ui/Badge";

type VerifyState = "sent" | "verifying" | "incorrect" | "expired" | "rate_limited" | "network_error" | "verified";

function VerifyOtpContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mobile = searchParams.get("mobile") ?? "9847055120";
  const flow = searchParams.get("flow") ?? "login";

  const { signInWithMobile, redirectAfterAuth, setRedirectAfterAuth } = usePortal();

  const [digits, setDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [countdown, setCountdown] = useState(28);
  const [verifyState, setVerifyState] = useState<VerifyState>("sent");
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    if (countdown <= 0) return;
    const id = setInterval(() => setCountdown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(id);
  }, [countdown]);

  const handleDigitChange = (idx: number, val: string) => {
    const clean = val.replace(/\D/g, "");
    if (clean.length > 1) {
      // Paste full 6-digit OTP
      const split = clean.slice(0, 6).split("");
      const next = ["", "", "", "", "", ""];
      split.forEach((d, i) => {
        next[i] = d;
      });
      setDigits(next);
      return;
    }
    const next = [...digits];
    next[idx] = clean;
    setDigits(next);
    if (clean && idx < 5) {
      document.getElementById(`otp-box-${idx + 1}`)?.focus();
    }
  };

  const handleAutofill = () => {
    setDigits(["4", "8", "2", "9", "1", "6"]);
    setVerifyState("sent");
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const code = digits.join("");
    if (code.length < 6) {
      setVerifyState("incorrect");
      return;
    }
    if (code === "000000") {
      setAttempts((a) => a + 1);
      setVerifyState(attempts >= 2 ? "rate_limited" : "incorrect");
      return;
    }
    if (code === "999999") {
      setVerifyState("expired");
      return;
    }

    setVerifyState("verifying");
    setTimeout(() => {
      setVerifyState("verified");
      const isKnownCustomer = Boolean(SEED_CUSTOMERS[mobile]);
      if (flow === "register" || !isKnownCustomer) {
        signInWithMobile(mobile);
        router.push(flow === "register" ? "/auth/account-type" : "/auth/register?verified=1&mobile=" + mobile);
        return;
      }
      signInWithMobile(mobile);
      const target = redirectAfterAuth;
      setRedirectAfterAuth(null);
      router.push(target && target.startsWith("/") ? target : "/auth/success");
    }, 350);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <div className="mb-8 flex items-center justify-between">
        <Link
          href="/auth/login"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-white px-4 py-2 text-xs font-semibold text-[#071735]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Edit Mobile Number
        </Link>
        <Badge tone="info">Step 2 of 2 • Identity Verification</Badge>
      </div>

      <div className="lm-card mx-auto max-w-md p-7 sm:p-8">
        <Badge tone="confirmed">SMS &amp; WhatsApp OTP</Badge>
        <h1 className="font-display mt-3 text-3xl font-extrabold text-[#071735]">Verify Your Mobile</h1>
        <p className="mt-1.5 text-sm text-[#475569]">
          Enter the 6-digit code sent to <strong className="font-mono-id text-[#071735]">+91 {mobile}</strong>{" "}
          <Link href="/auth/login" className="font-semibold text-[#075CCC] hover:underline">
            Change
          </Link>
        </p>

        <div className="mt-4 rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-xs text-[#334155]">
          Demo OTP sent to +91 {mobile}. Valid for 5 minutes. Use <strong className="font-mono-id">482916</strong> (or <span className="font-mono-id">000000</span> to test invalid).
        </div>

        <form onSubmit={handleVerify} className="mt-5">
          <div className="grid grid-cols-6 gap-2" role="group" aria-label="6-digit verification code">
            {digits.map((d, idx) => (
              <input
                key={idx}
                id={`otp-box-${idx}`}
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={d}
                onChange={(e) => handleDigitChange(idx, e.target.value)}
                aria-label={`OTP digit ${idx + 1}`}
                className="font-mono-id h-13 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] text-center text-lg font-bold text-[#071735] focus:border-[#075CCC] focus:bg-white outline-none"
              />
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={handleAutofill}
              className="inline-flex items-center gap-1 font-semibold text-[#075CCC] hover:underline"
            >
              <Sparkles className="h-3.5 w-3.5" /> Simulate SMS Autofill
            </button>
            <span className="font-mono-id text-[#475569]">
              {countdown > 0 ? `Resend in 00:${String(countdown).padStart(2, "0")}` : "Resend Ready"}
            </span>
          </div>

          {verifyState === "incorrect" && (
            <p className="mt-3 flex items-center gap-1.5 rounded-xl bg-[#FEECEC] px-3 py-2 text-xs font-semibold text-[#B91C1C]">
              <AlertTriangle className="h-4 w-4" /> Code does not match. Please verify the 6-digit OTP.
            </p>
          )}
          {verifyState === "expired" && (
            <p className="mt-3 flex items-center gap-1.5 rounded-xl bg-[#FEF7E6] px-3 py-2 text-xs font-semibold text-[#9A5B00]">
              <AlertTriangle className="h-4 w-4" /> OTP expired after 5 minutes. Tap Resend OTP for a fresh code.
            </p>
          )}
          {verifyState === "rate_limited" && (
            <p className="mt-3 flex items-center gap-1.5 rounded-xl bg-[#FEECEC] px-3 py-2 text-xs font-semibold text-[#B91C1C]">
              <AlertTriangle className="h-4 w-4" /> Too many attempts. Please wait 15 minutes or use Account Recovery.
            </p>
          )}
          {verifyState === "network_error" && (
            <p className="mt-3 flex items-center gap-1.5 rounded-xl bg-[#FFF1E5] px-3 py-2 text-xs font-semibold text-[#B85000]">
              <RefreshCw className="h-4 w-4" /> Connection interrupted. Check Wi-Fi/mobile data and retry.
            </p>
          )}

          <button
            type="submit"
            disabled={verifyState === "verifying"}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#071735] py-3.5 text-sm font-bold text-white hover:bg-[#0B2A72] disabled:opacity-50"
          >
            <CheckCircle2 className="h-4 w-4" />
            {verifyState === "verifying" ? "Verifying..." : "Verify & Continue"}
          </button>
        </form>

        <div className="mt-4 flex items-center justify-between text-xs">
          <button
            type="button"
            disabled={countdown > 0}
            onClick={() => {
              setCountdown(30);
              setVerifyState("sent");
            }}
            className="font-semibold text-[#075CCC] disabled:text-[#94A3B8]"
          >
            Resend OTP via SMS / WhatsApp
          </button>
          <Link href="/auth/recovery" className="text-[#475569] hover:text-[#071735]">
            Cannot receive SMS?
          </Link>
        </div>
      </div>

      {/* Preview Verification States (Dev/QA inspector) */}
      <div className="lm-card mx-auto mt-6 max-w-xl p-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Preview Verification States</p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {(
            [
              ["sent", "OTP Sent"],
              ["verifying", "Verifying"],
              ["incorrect", "Incorrect OTP"],
              ["expired", "Expired OTP"],
              ["rate_limited", "Too Many Attempts"],
              ["network_error", "Network Error"],
              ["verified", "Verified"],
            ] as const
          ).map(([st, label]) => (
            <button
              key={st}
              type="button"
              onClick={() => setVerifyState(st)}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                verifyState === st ? "bg-[#071735] text-white" : "bg-[#F1F5F9] text-[#334155]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-md p-8"><div className="lm-skeleton h-96 rounded-3xl" /></div>}>
      <VerifyOtpContent />
    </Suspense>
  );
}

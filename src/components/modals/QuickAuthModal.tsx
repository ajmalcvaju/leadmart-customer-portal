"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, ShieldCheck, X, Sparkles } from "lucide-react";
import { usePortal } from "@/context/PortalContext";

export function QuickAuthModal() {
  const router = useRouter();
  const { authModalOpen, authModalReason, closeAuthModal, signInWithMobile, redirectAfterAuth, setRedirectAfterAuth } =
    usePortal();
  const [step, setStep] = useState<"mobile" | "otp">("mobile");
  const [mobile, setMobile] = useState("9847055120");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!authModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAuthModal();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [authModalOpen, closeAuthModal]);

  if (!authModalOpen) return null;

  const handleRequestOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = mobile.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(cleaned)) {
      setError("Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.");
      return;
    }
    setError("");
    setStep("otp");
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(otp)) {
      setError("Enter the 6-digit verification code (Demo code: 482916).");
      return;
    }
    setError("");
    signInWithMobile(mobile);
    const target = redirectAfterAuth;
    setRedirectAfterAuth(null);
    setStep("mobile");
    setOtp("");
    if (target && target.startsWith("/")) {
      router.push(target);
    }
  };

  return (
    <div
      className="lm-backdrop-in fixed inset-0 z-50 flex items-end justify-center bg-[#071735]/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-auth-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAuthModal();
      }}
    >
      <div className="lm-sheet-in sm:lm-dialog-in relative w-full max-w-md rounded-t-3xl border-2 border-[#075CCC] bg-white p-6 shadow-2xl sm:rounded-3xl md:p-7">
        <button
          type="button"
          onClick={closeAuthModal}
          aria-label="Close sign in dialog"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-[#475569] hover:bg-[#EDF3FE]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EBF4FF] text-[#075CCC]">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#075CCC]">Quick OTP Sign-In</p>
            <h2 id="quick-auth-title" className="font-display text-xl font-extrabold text-[#071735]">
              Continue Securely
            </h2>
          </div>
        </div>

        <p className="mt-3 text-sm text-[#475569]">
          {authModalReason} Your cart items and service draft are preserved automatically.
        </p>

        {step === "mobile" ? (
          <form onSubmit={handleRequestOtp} className="mt-5 space-y-4">
            <div>
              <label htmlFor="quick-mobile" className="block text-xs font-semibold text-[#071735]">
                Indian Mobile Number
              </label>
              <div className="mt-1.5 flex overflow-hidden rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] focus-within:border-[#075CCC]">
                <span className="flex items-center border-r border-[#DCE6F5] px-3.5 text-sm font-semibold text-[#071735]">
                  +91
                </span>
                <input
                  id="quick-mobile"
                  type="tel"
                  maxLength={10}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                  placeholder="9847055120"
                  className="font-mono-id w-full bg-transparent px-3.5 py-3 text-base text-[#071735] outline-none"
                />
              </div>
            </div>

            {error && <p className="text-xs font-semibold text-[#DC2626]">{error}</p>}

            <div className="flex items-center gap-2.5">
              <button
                type="submit"
                className="flex-1 rounded-full bg-[#071735] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0B2A72]"
              >
                Continue with OTP
              </button>
              <button
                type="button"
                onClick={closeAuthModal}
                className="rounded-full border border-[#DCE6F5] px-4 py-3 text-sm font-semibold text-[#475569] hover:bg-[#F6F9FF]"
              >
                Keep Browsing
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleVerify} className="mt-5 space-y-4">
            <div className="rounded-xl border border-[#C5DEFF] bg-[#EBF4FF] px-3.5 py-2.5 text-xs text-[#075CCC]">
              Demo OTP sent to <strong className="font-mono-id">+91 {mobile}</strong>. Use code{" "}
              <strong className="font-mono-id">482916</strong>.
            </div>
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="quick-otp" className="text-xs font-semibold text-[#071735]">
                  6-Digit OTP
                </label>
                <button
                  type="button"
                  onClick={() => setOtp("482916")}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#075CCC] hover:underline"
                >
                  <Sparkles className="h-3.5 w-3.5" /> Simulate Autofill
                </button>
              </div>
              <input
                id="quick-otp"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                placeholder="482916"
                className="font-mono-id mt-1.5 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-4 py-3 text-center text-lg font-bold tracking-[0.4em] text-[#071735]"
              />
            </div>

            {error && <p className="text-xs font-semibold text-[#DC2626]">{error}</p>}

            <div className="flex items-center gap-2.5">
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#075CCC] px-5 py-3 text-sm font-semibold text-white hover:bg-[#054AA8]"
              >
                <ShieldCheck className="h-4 w-4" /> Verify & Continue
              </button>
              <button
                type="button"
                onClick={() => setStep("mobile")}
                className="rounded-full border border-[#DCE6F5] px-4 py-3 text-sm font-semibold text-[#475569]"
              >
                Edit
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

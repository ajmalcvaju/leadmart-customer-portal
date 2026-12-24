"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, MapPin, CheckCircle2 } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { Badge } from "@/components/ui/Badge";

function RegisterContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const alreadyVerified = searchParams.get("verified") === "1";
  const prefillMobile = searchParams.get("mobile") ?? "";

  const { location, setLocationModalOpen, signInWithMobile, updateProfile } = usePortal();

  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState(prefillMobile);
  const [email, setEmail] = useState("");
  const [accountType, setAccountType] = useState<"personal" | "business">("personal");
  const [agreed, setAgreed] = useState(true);
  const [whatsappOptIn, setWhatsappOptIn] = useState(true);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    const cleaned = mobile.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(cleaned)) {
      setError("Enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (!agreed) {
      setError("Please agree to the Terms of Service and Privacy Policy.");
      return;
    }
    setError("");

    if (alreadyVerified) {
      updateProfile({
        fullName: fullName.trim(),
        email: email.trim(),
        customerType: accountType,
        profileCompletion: 80,
      });
      router.push(accountType === "business" ? "/auth/business-register" : "/onboarding");
      return;
    }

    // New customer verifies mobile before completing setup
    signInWithMobile(cleaned, {
      fullName: fullName.trim(),
      email: email.trim(),
      customerType: accountType,
    });
    router.push(`/auth/verify-otp?mobile=${cleaned}&flow=register`);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <Link href="/auth/login" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-white px-4 py-2 text-xs font-semibold">
          <ArrowLeft className="h-3.5 w-3.5" /> Sign In
        </Link>
        <Badge tone="info">Customer Registration</Badge>
      </div>

      <form onSubmit={handleSubmit} className="lm-card p-6 sm:p-8">
        <h1 className="font-display text-3xl font-extrabold text-[#071735]">Create Your Customer Account</h1>
        <p className="mt-1 text-sm text-[#475569]">
          Set up your LeadMart360 profile for faster checkout, certified installations, and GST invoices.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="reg-name" className="block text-xs font-bold text-[#071735]">Full Name</label>
            <input
              id="reg-name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Ajmal Khan"
              className="mt-1.5 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label htmlFor="reg-mobile" className="block text-xs font-bold text-[#071735]">
              Mobile Number {alreadyVerified ? "(Verified)" : "(OTP Verification Next)"}
            </label>
            <div className={`mt-1.5 flex overflow-hidden rounded-xl border ${alreadyVerified ? "border-[#10A657] bg-[#E6F7EE]" : "border-[#DCE6F5] bg-[#F6F9FF]"}`}>
              <span className="flex items-center border-r border-[#DCE6F5] px-3 text-sm font-bold">+91</span>
              <input
                id="reg-mobile"
                value={mobile}
                readOnly={alreadyVerified}
                maxLength={10}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                placeholder="9847055120"
                className="font-mono-id w-full bg-transparent px-3 py-3 text-sm outline-none"
              />
              {alreadyVerified && <CheckCircle2 className="mr-3 self-center h-4 w-4 text-[#0A7B3F]" />}
            </div>
          </div>

          <div>
            <label htmlFor="reg-email" className="block text-xs font-bold text-[#071735]">Email Address</label>
            <input
              id="reg-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.in"
              className="mt-1.5 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#071735]">Location / City</label>
            <div className="mt-1.5 flex gap-2">
              <input
                readOnly
                value={`${location.city}, ${location.district}, KL ${location.pinCode}`}
                className="flex-1 rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-3 text-sm"
              />
              <button
                type="button"
                onClick={() => setLocationModalOpen(true)}
                className="inline-flex items-center gap-1 rounded-xl bg-[#EBF4FF] px-3.5 text-xs font-bold text-[#075CCC]"
              >
                <MapPin className="h-3.5 w-3.5" /> Map
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <p className="text-xs font-bold text-[#071735]">Account Type</p>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            {(
              [
                { id: "personal", title: "Personal Customer", desc: "Home CCTV, smart locks & Wi-Fi" },
                { id: "business", title: "Business Customer", desc: "GST billing, multi-site & AMC" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setAccountType(t.id)}
                className={`rounded-2xl border p-4 text-left transition ${
                  accountType === t.id ? "border-2 border-[#075CCC] bg-[#EBF4FF]" : "border-[#DCE6F5] bg-[#F6F9FF]"
                }`}
              >
                <p className="font-display text-sm font-bold text-[#071735]">{t.title}</p>
                <p className="mt-0.5 text-xs text-[#475569]">{t.desc}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 space-y-2 text-xs text-[#475569]">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="h-4 w-4 accent-[#071735]" />
            <span>
              I agree to the LeadMart360 <Link href="/legal/terms" className="text-[#075CCC] underline">Terms of Service</Link> and{" "}
              <Link href="/legal/privacy" className="text-[#075CCC] underline">Privacy Policy</Link>.
            </span>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={whatsappOptIn} onChange={(e) => setWhatsappOptIn(e.target.checked)} className="h-4 w-4 accent-[#071735]" />
            <span>Send me installation offers, security tips &amp; updates on WhatsApp (Optional).</span>
          </label>
        </div>

        {error && <p className="mt-4 text-xs font-semibold text-[#DC2626]">{error}</p>}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EDF3FE] pt-5">
          <Link href="/auth/account-type" className="text-xs font-bold text-[#075CCC] hover:underline">
            Compare Personal vs Business accounts
          </Link>
          <button type="submit" className="rounded-full bg-[#071735] px-7 py-3 text-sm font-bold text-white hover:bg-[#0B2A72]">
            {alreadyVerified ? "Save & Continue" : "Verify Mobile & Continue"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl p-8"><div className="lm-skeleton h-96 rounded-3xl" /></div>}>
      <RegisterContent />
    </Suspense>
  );
}

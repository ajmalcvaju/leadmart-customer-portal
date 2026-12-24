"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";

export default function EditProfilePage() {
  const { user, addresses, locale, setLocale, updateProfile, pushToast } = usePortal();

  const [fullName, setFullName] = useState(user?.fullName ?? "");
  const [customerType, setCustomerType] = useState<"personal" | "business" | "both">(user?.customerType ?? "both");
  const [mobile, setMobile] = useState(user?.mobile ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [preferredLanguage, setPreferredLanguage] = useState(locale);
  const [otpVerified, setOtpVerified] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;
    setLocale(preferredLanguage);
    updateProfile({
      fullName: fullName.trim(),
      customerType,
      email: email.trim(),
      preferredLanguage,
      profileCompletion: 95,
    });
  };

  return (
    <AuthGuard returnPath="/account/profile">
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex items-center justify-between px-5 py-3.5">
          <Link href="/account" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> My Account
          </Link>
          <h1 className="font-display text-base font-extrabold">Edit Profile</h1>
          <span className="font-mono-id text-xs font-bold text-[#075CCC]">{user?.id}</span>
        </div>

        <form onSubmit={handleSave} className="lm-card p-6 sm:p-8">
          <div className="flex items-center gap-4 border-b border-[#EDF3FE] pb-5">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#071735] font-display text-2xl font-extrabold text-white">
              {user?.initials}
            </span>
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#071735]">Personal &amp; Contact Details</h2>
              <p className="text-xs text-[#475569]">Changing your mobile number or email requires a 6-digit OTP verification.</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="prof-name" className="block text-xs font-bold text-[#071735]">Full Name</label>
              <input id="prof-name" value={fullName} onChange={(e) => setFullName(e.target.value)} className="mt-1.5 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-4 py-3 text-sm" />
            </div>

            <div>
              <label htmlFor="prof-type" className="block text-xs font-bold text-[#071735]">Customer Type</label>
              <select id="prof-type" value={customerType} onChange={(e) => setCustomerType(e.target.value as typeof customerType)} className="mt-1.5 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-4 py-3 text-sm">
                <option value="personal">Personal Customer</option>
                <option value="business">Business Customer</option>
                <option value="both">Personal &amp; Business</option>
              </select>
            </div>

            <div>
              <label htmlFor="prof-mobile" className="block text-xs font-bold text-[#071735]">Mobile Number</label>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="prof-mobile"
                  value={mobile}
                  onChange={(e) => {
                    setMobile(e.target.value.replace(/\D/g, "").slice(0, 10));
                    setOtpVerified(false);
                  }}
                  className="font-mono-id flex-1 rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-4 py-3 text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    setOtpVerified(true);
                    pushToast("OTP verified for updated contact number (Demo).", "success");
                  }}
                  className="rounded-xl bg-[#FFF1E5] px-3.5 text-xs font-bold text-[#B85000]"
                >
                  {otpVerified ? <CheckCircle2 className="h-4 w-4 text-[#0A7B3F]" /> : "Verify OTP"}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="prof-email" className="block text-xs font-bold text-[#071735]">Email Address</label>
              <input id="prof-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-4 py-3 text-sm" />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#071735]">Default Address</label>
              <input readOnly value={addresses.find((a) => a.isDefault)?.line1 ?? "Set in Saved Addresses"} className="mt-1.5 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-4 py-3 text-sm text-[#475569]" />
            </div>

            <div>
              <label htmlFor="prof-lang" className="block text-xs font-bold text-[#071735]">Preferred Language</label>
              <select id="prof-lang" value={preferredLanguage} onChange={(e) => setPreferredLanguage(e.target.value as "en" | "ml")} className="mt-1.5 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-4 py-3 text-sm">
                <option value="en">English (India)</option>
                <option value="ml">മലയാളം (Malayalam)</option>
              </select>
            </div>
          </div>

          <div className="mt-7 flex justify-end gap-3 border-t border-[#EDF3FE] pt-5">
            <Link href="/account" className="rounded-full border border-[#DCE6F5] px-5 py-2.5 text-sm font-semibold text-[#475569]">
              Cancel Changes
            </Link>
            <button type="submit" className="rounded-full bg-[#071735] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#0B2A72]">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </AuthGuard>
  );
}

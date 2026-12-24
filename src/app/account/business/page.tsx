"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";

export default function BusinessProfilePage() {
  const { user, updateBusinessProfile } = usePortal();
  const bp = user?.businessProfile;

  const [companyName, setCompanyName] = useState(bp?.companyName ?? "Skyline Bay Hospitality & Tech Pvt Ltd");
  const [category, setCategory] = useState(bp?.category ?? "Commercial Hospitality & Offices");
  const [businessMobile, setBusinessMobile] = useState(bp?.businessMobile ?? "4842398810");
  const [businessEmail, setBusinessEmail] = useState(bp?.businessEmail ?? "procurement@skylinebay.in");
  const [gstin, setGstin] = useState(bp?.gstin ?? "32AAECS4412M1Z9");
  const [registeredAddress, setRegisteredAddress] = useState(bp?.registeredAddress ?? "Tower B, Level 4, Infopark Phase 2, Kakkanad, Kochi, KL 682030");
  const [autoApplyGstin, setAutoApplyGstin] = useState(bp?.autoApplyGstin ?? true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateBusinessProfile({
      companyName,
      category,
      contactPerson: user?.fullName ?? "Ajmal Khan",
      gstin: gstin.toUpperCase(),
      gstinVerified: gstin.length === 15,
      businessEmail,
      businessMobile,
      registeredAddress,
      district: "Ernakulam",
      city: "Kochi",
      pinCode: "682030",
      autoApplyGstin,
    });
  };

  return (
    <AuthGuard returnPath="/account/business">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex items-center justify-between px-5 py-3.5">
          <Link href="/account" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> My Account
          </Link>
          <h1 className="font-display text-base font-extrabold">Business &amp; GST Billing Profile</h1>
          <Badge tone="confirmed">GSTIN Verified</Badge>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <form onSubmit={handleSave} className="lm-card p-6 sm:p-8 lg:col-span-8">
            <div className="flex items-center gap-4 border-b border-[#EDF3FE] pb-5">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#071735] font-display text-xl font-extrabold text-white">
                SB
              </span>
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#071735]">{companyName}</h2>
                <p className="font-mono-id text-xs font-semibold text-[#075CCC]">
                  GSTIN: {gstin} • Contact: {user?.fullName}
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-[11px] font-bold uppercase text-[#475569]">Business Name</label>
                <input value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-[#475569]">Business Category</label>
                <input value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-[#475569]">GSTIN (15-Digit)</label>
                <input value={gstin} maxLength={15} onChange={(e) => setGstin(e.target.value.toUpperCase())} className="font-mono-id mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-[#475569]">Business Email</label>
                <input value={businessEmail} onChange={(e) => setBusinessEmail(e.target.value)} className="mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold uppercase text-[#475569]">Registered GST Billing Address</label>
                <input value={registeredAddress} onChange={(e) => setRegisteredAddress(e.target.value)} className="mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
              </div>
            </div>

            <label className="mt-5 flex cursor-pointer items-center justify-between rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4">
              <div>
                <p className="text-sm font-bold text-[#071735]">Auto-Apply GSTIN on Checkout</p>
                <p className="text-xs text-[#475569]">Receive B2B GST tax invoices for Input Tax Credit (ITC) claims.</p>
              </div>
              <input type="checkbox" checked={autoApplyGstin} onChange={(e) => setAutoApplyGstin(e.target.checked)} className="h-5 w-5 accent-[#071735]" />
            </label>

            <div className="mt-6 flex justify-end">
              <button type="submit" className="rounded-full bg-[#071735] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#0B2A72]">
                Save Business Profile
              </button>
            </div>
          </form>

          <aside className="lm-card h-fit p-6 lg:col-span-4">
            <h2 className="font-display text-lg font-extrabold text-[#071735]">Business Locations (2)</h2>
            <div className="mt-4 space-y-3">
              <div className="rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4">
                <Badge tone="info">HQ / Billing</Badge>
                <p className="mt-2 text-sm font-bold text-[#071735]">Infopark Phase 2, Kakkanad</p>
                <p className="text-xs text-[#475569]">Kochi, KL 682030</p>
              </div>
              <div className="rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4">
                <Badge tone="confirmed">Branch Site</Badge>
                <p className="mt-2 text-sm font-bold text-[#071735]">Skyline Marine Drive Suites</p>
                <p className="text-xs text-[#475569]">Ernakulam, Kochi 682018</p>
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              <Link href="/account/addresses" className="flex items-center justify-center gap-1 rounded-full bg-[#F6F9FF] py-2.5 text-xs font-bold text-[#075CCC]">
                Manage All Locations <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/account/invoices" className="flex items-center justify-center gap-1 rounded-full bg-[#EBF4FF] py-2.5 text-xs font-bold text-[#075CCC]">
                View GST Tax Invoices <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/checkout" className="flex items-center justify-center gap-1 rounded-full bg-[#E6F7EE] py-2.5 text-xs font-bold text-[#0A7B3F]">
                Proceed to B2B Checkout <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </AuthGuard>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Building2, CheckCircle2 } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { KERALA_DISTRICTS } from "@/lib/serviceability";
import { Badge } from "@/components/ui/Badge";

export default function BusinessRegisterPage() {
  const router = useRouter();
  const { user, updateBusinessProfile } = usePortal();

  const [companyName, setCompanyName] = useState(user?.businessProfile?.companyName ?? "");
  const [category, setCategory] = useState(user?.businessProfile?.category ?? "Hospitality & Commercial");
  const [contactPerson, setContactPerson] = useState(user?.fullName ?? "");
  const [gstin, setGstin] = useState(user?.businessProfile?.gstin ?? "");
  const [businessEmail, setBusinessEmail] = useState(user?.email ?? "");
  const [registeredAddress, setRegisteredAddress] = useState(user?.businessProfile?.registeredAddress ?? "");
  const [district, setDistrict] = useState("Ernakulam");
  const [city, setCity] = useState("Kochi");
  const [pinCode, setPinCode] = useState("682018");
  const [autoApplyGstin, setAutoApplyGstin] = useState(true);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim()) {
      setError("Company or Organisation name is required.");
      return;
    }
    if (gstin.trim() && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(gstin.trim().toUpperCase())) {
      setError("Enter a valid 15-character GSTIN (e.g. 32AAECS4412M1Z9).");
      return;
    }
    updateBusinessProfile({
      companyName: companyName.trim(),
      category,
      contactPerson: contactPerson.trim() || user?.fullName || "Authorised Signatory",
      gstin: gstin.trim().toUpperCase(),
      gstinVerified: Boolean(gstin.trim()),
      businessEmail: businessEmail.trim(),
      businessMobile: user?.mobile ?? "9847055120",
      registeredAddress: registeredAddress.trim() || `${city}, ${district}, Kerala ${pinCode}`,
      district,
      city,
      pinCode,
      autoApplyGstin,
    });
    router.push("/auth/success?state=profile");
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <Link href="/auth/account-type" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-white px-4 py-2 text-xs font-semibold">
          <ArrowLeft className="h-3.5 w-3.5" /> Account Type
        </Link>
        <Link href="/dashboard" className="rounded-full border border-[#DCE6F5] bg-white px-4 py-2 text-xs font-semibold text-[#075CCC]">
          Complete Business Details Later
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="lm-card p-6 sm:p-8">
        <Badge tone="install"><Building2 className="h-3.5 w-3.5" /> Business &amp; GST Billing Setup</Badge>
        <h1 className="font-display mt-3 text-3xl font-extrabold text-[#071735]">Business Customer Registration</h1>
        <p className="mt-1 text-sm text-[#475569]">
          Enable GST tax invoices, multi-site installations, and commercial quotation workflows.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-[#071735]">Company / Organisation Name</label>
            <input value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="Skyline Bay Hospitality & Tech Pvt Ltd" className="mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#071735]">Business Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm">
              <option>Hospitality &amp; Commercial</option>
              <option>IT Office &amp; Coworking</option>
              <option>Retail &amp; Showrooms</option>
              <option>Warehousing &amp; Industrial</option>
              <option>Healthcare &amp; Education</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#071735]">Authorised Contact Person</label>
            <input value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} className="mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#071735]">GSTIN (15-Digit)</label>
            <input value={gstin} onChange={(e) => setGstin(e.target.value.toUpperCase())} maxLength={15} placeholder="32AAECS4412M1Z9" className="font-mono-id mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#071735]">Business Email</label>
            <input type="email" value={businessEmail} onChange={(e) => setBusinessEmail(e.target.value)} className="mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#071735]">Verified Mobile</label>
            <div className="font-mono-id mt-1 flex items-center justify-between rounded-xl border border-[#BCEAD0] bg-[#E6F7EE] px-3.5 py-2.5 text-sm font-semibold text-[#0A7B3F]">
              <span>+91 {user?.mobile ?? "9847055120"}</span>
              <CheckCircle2 className="h-4 w-4" />
            </div>
          </div>
        </div>

        <div className="mt-4">
          <label className="block text-xs font-bold text-[#071735]">Registered Office Address</label>
          <input value={registeredAddress} onChange={(e) => setRegisteredAddress(e.target.value)} placeholder="Tower B, Infopark Phase 2, Kakkanad" className="mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-bold text-[#071735]">District</label>
            <select value={district} onChange={(e) => setDistrict(e.target.value)} className="mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3 py-2.5 text-sm">
              {KERALA_DISTRICTS.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#071735]">City</label>
            <input value={city} onChange={(e) => setCity(e.target.value)} className="mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3 py-2.5 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#071735]">PIN Code</label>
            <input value={pinCode} maxLength={6} onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ""))} className="font-mono-id mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3 py-2.5 text-sm" />
          </div>
        </div>

        <label className="mt-5 flex cursor-pointer items-center justify-between rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4">
          <div>
            <p className="text-sm font-bold text-[#071735]">Enable B2B GST Invoice</p>
            <p className="text-xs text-[#475569]">Auto-generate B2B GST Tax Invoice (18% GST) for hardware &amp; installation orders</p>
          </div>
          <input type="checkbox" checked={autoApplyGstin} onChange={(e) => setAutoApplyGstin(e.target.checked)} className="h-5 w-5 accent-[#071735]" />
        </label>

        {error && <p className="mt-3 text-xs font-semibold text-[#DC2626]">{error}</p>}

        <div className="mt-6 flex items-center justify-between border-t border-[#EDF3FE] pt-5">
          <Link href="/dashboard" className="text-sm font-semibold text-[#475569] hover:text-[#071735]">
            Skip for now
          </Link>
          <button type="submit" className="rounded-full bg-[#071735] px-7 py-3 text-sm font-bold text-white hover:bg-[#0B2A72]">
            Save Business Profile &amp; Continue
          </button>
        </div>
      </form>
    </div>
  );
}

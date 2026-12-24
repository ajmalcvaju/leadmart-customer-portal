"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Home, Building2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { usePortal } from "@/context/PortalContext";

export default function AccountTypePage() {
  const router = useRouter();
  const { updateProfile } = usePortal();
  const [selected, setSelected] = useState<"personal" | "business">("personal");

  const handleContinue = () => {
    updateProfile({ customerType: selected });
    router.push(selected === "business" ? "/auth/business-register" : "/onboarding");
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex items-center justify-between">
        <Link href="/auth/register" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-white px-4 py-2 text-xs font-semibold">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Registration
        </Link>
        <Badge tone="info">Choose Account Type</Badge>
      </div>

      <div className="text-center">
        <h1 className="font-display text-3xl font-extrabold text-[#071735] sm:text-4xl">
          How Will You Use LeadMart360?
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[#475569]">
          Select the account type that best fits your security and smart technology needs. Business details remain optional for personal buyers.
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <button
          type="button"
          onClick={() => setSelected("personal")}
          className={`lm-card p-6 text-left transition ${
            selected === "personal" ? "border-2 border-[#075CCC] bg-[#F6F9FF]" : ""
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EBF4FF] text-[#075CCC]">
              <Home className="h-6 w-6" />
            </span>
            <Badge tone={selected === "personal" ? "info" : "neutral"}>
              {selected === "personal" ? "Selected" : "Standard"}
            </Badge>
          </div>
          <h2 className="font-display mt-4 text-2xl font-extrabold text-[#071735]">Personal Customer</h2>
          <p className="mt-1.5 text-sm text-[#475569]">
            Ideal for homeowners, apartments, and villas upgrading home security &amp; smart automation.
          </p>
          <ul className="mt-4 space-y-2 text-xs font-medium text-[#334155]">
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#10A657]" /> Home CCTV, smart locks &amp; video door phones</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#10A657]" /> Certified local technician booking</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#10A657]" /> Instant warranty tracking &amp; easy returns</li>
          </ul>
          <p className="mt-5 border-t border-[#EDF3FE] pt-3 text-xs font-bold text-[#075CCC]">
            Standard Retail Billing →
          </p>
        </button>

        <button
          type="button"
          onClick={() => setSelected("business")}
          className={`lm-card p-6 text-left transition ${
            selected === "business" ? "border-2 border-[#075CCC] bg-[#F6F9FF]" : ""
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF1E5] text-[#B85000]">
              <Building2 className="h-6 w-6" />
            </span>
            <Badge tone="install">B2B &amp; GST</Badge>
          </div>
          <h2 className="font-display mt-4 text-2xl font-extrabold text-[#071735]">Business Customer</h2>
          <p className="mt-1.5 text-sm text-[#475569]">
            Designed for offices, retail stores, hospitality, warehouses, and institutions.
          </p>
          <ul className="mt-4 space-y-2 text-xs font-medium text-[#334155]">
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#10A657]" /> GSTIN tax invoices &amp; input tax credit support</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#10A657]" /> Multi-site installation &amp; quotation requests</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#10A657]" /> Priority enterprise SLA &amp; AMC renewals</li>
          </ul>
          <p className="mt-5 border-t border-[#EDF3FE] pt-3 text-xs font-bold text-[#B85000]">
            GST Tax Invoice Enabled →
          </p>
        </button>
      </div>

      <div className="mt-8 text-center">
        <button
          type="button"
          onClick={handleContinue}
          className="inline-flex items-center gap-2 rounded-full bg-[#071735] px-8 py-3.5 text-sm font-bold text-white hover:bg-[#0B2A72]"
        >
          Continue as {selected === "personal" ? "Personal" : "Business"} Customer <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

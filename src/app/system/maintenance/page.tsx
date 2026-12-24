import React from "react";
import Link from "next/link";
import { Radio } from "lucide-react";
import { LeadMartLogo } from "@/components/brand/LeadMartLogo";

export const metadata = { title: "Scheduled Maintenance" };

export default function MaintenancePage() {
  return (
    <div className="lm-dark-band flex min-h-[75vh] items-center px-4 py-14 text-white sm:px-6">
      <div className="mx-auto grid w-full max-w-3xl items-center gap-8 rounded-3xl border border-white/10 bg-white/[0.04] p-8 sm:p-10 md:grid-cols-12">
        <div className="flex justify-center md:col-span-5">
          <div className="flex h-40 w-40 items-center justify-center rounded-full border border-dashed border-sky-400/40 bg-[#075CCC]/20">
            <Radio className="h-14 w-14 text-[#10A657]" />
          </div>
        </div>
        <div className="md:col-span-7">
          <div className="mb-4">
            <LeadMartLogo dark compact />
          </div>
          <span className="inline-block rounded-full bg-[#FEF7E6] px-3 py-1 text-xs font-bold text-[#9A5B00]">
            Scheduled Maintenance
          </span>
          <h1 className="font-display mt-3 text-3xl font-extrabold leading-tight">
            We&apos;re upgrading LeadMart360 for faster security &amp; service tracking.
          </h1>
          <p className="mt-3 text-sm text-slate-300">
            Our Customer Portal is briefly offline for routine platform maintenance. Scheduled technician visits and active deliveries continue without interruption.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/" className="rounded-full bg-[#38BDF8] px-5 py-2.5 text-xs font-extrabold text-[#071735]">
              Retry Connection
            </Link>
            <Link href="/contact" className="rounded-full border border-white/25 px-5 py-2.5 text-xs font-bold text-white">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

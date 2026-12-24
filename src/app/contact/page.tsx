"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import { usePortal } from "@/context/PortalContext";

export default function ContactPage() {
  const { user, pushToast } = usePortal();
  const [name, setName] = useState(user?.fullName ?? "");
  const [mobile, setMobile] = useState(user?.mobile ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, mobile, email, category, message }),
      });
      const data = (await res.json()) as { ok?: boolean; referenceId?: string; error?: string };
      if (!res.ok || !data.ok) {
        pushToast(data.error || "Please complete all required fields with a valid 10-digit Indian mobile number.", "error");
        return;
      }
      setSubmittedRef(data.referenceId ?? "ENQ-2026-0001");
      pushToast(`Enquiry ${data.referenceId} submitted successfully.`, "success");
    } catch {
      pushToast("Unable to submit enquiry right now. Please try again.", "error");
    }
  };

  return (
    <div className="mx-auto max-w-[1150px] px-4 py-8 sm:px-6">
      <div className="lm-card mb-6 flex items-center justify-between px-5 py-3.5">
        <Link href="/" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
          <ArrowLeft className="h-3.5 w-3.5" /> Homepage
        </Link>
        <h1 className="font-display text-lg font-extrabold text-[#071735]">
          Contact LeadMart<span className="text-[#075CCC]">360</span>
        </h1>
        <Link href="/support" className="rounded-full bg-[#EBF4FF] px-3.5 py-1.5 text-xs font-bold text-[#075CCC]">
          Help Centre
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <div className="lm-dark-band rounded-3xl p-7 text-white">
            <span className="rounded-full bg-[#075CCC]/40 px-3 py-1 text-xs font-bold text-sky-200">
              Customer &amp; Business Enquiries
            </span>
            <h2 className="font-display mt-4 text-3xl font-extrabold">We&apos;re here to help.</h2>
            <p className="mt-2 text-sm text-slate-300">
              Reach out for product guidance, bulk commercial quotes, or account assistance. For active order or installation issues, use Support Tickets for fastest routing.
            </p>
            <div className="mt-6 space-y-4 border-t border-white/10 pt-5 text-xs">
              <div>
                <p className="font-bold uppercase tracking-wider text-sky-300">Support Phone (Configurable)</p>
                <p className="mt-0.5 text-slate-200">[Official Support Phone — Pending Owner Approval]</p>
              </div>
              <div>
                <p className="font-bold uppercase tracking-wider text-sky-300">Support Email (Configurable)</p>
                <p className="mt-0.5 text-slate-200">[Official Support Email — Pending Owner Approval]</p>
              </div>
              <div>
                <p className="font-bold uppercase tracking-wider text-sky-300">Registered Office (Configurable)</p>
                <p className="mt-0.5 text-slate-200">[Registered Office Address — Pending Owner Approval]</p>
              </div>
            </div>
          </div>

          <div className="lm-card p-5">
            <h3 className="font-display text-base font-extrabold text-[#071735]">Quick Support Options</h3>
            <div className="mt-3 space-y-2">
              <Link href="/support/tickets/new" className="flex items-center justify-between rounded-2xl bg-[#F6F9FF] px-4 py-3 text-xs font-bold text-[#071735] hover:bg-[#EBF4FF]">
                <span>Raise an Order / Install Ticket</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/support/faqs" className="flex items-center justify-between rounded-2xl bg-[#F6F9FF] px-4 py-3 text-xs font-bold text-[#071735] hover:bg-[#EBF4FF]">
                <span>Browse Frequently Asked Questions</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="lm-card p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-display text-2xl font-extrabold text-[#071735]">Send an Enquiry</h2>
          <p className="mt-1 text-xs text-[#475569]">All fields marked * are required. Server-side submission validation applies in production.</p>

          {submittedRef ? (
            <div className="mt-6 rounded-2xl border border-[#BCEAD0] bg-[#E6F7EE] p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#0A7B3F]" />
              <h3 className="font-display mt-3 text-lg font-extrabold text-[#071735]">Enquiry Received</h3>
              <p className="font-mono-id mt-1 text-xs font-bold text-[#0A7B3F]">Reference: {submittedRef}</p>
              <p className="mt-1 text-sm text-[#334155]">Thank you, {name}. Our Kerala customer desk has logged your enquiry.</p>
              <button type="button" onClick={() => setSubmittedRef(null)} className="mt-4 rounded-full bg-[#071735] px-5 py-2 text-xs font-bold text-white">
                Send Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#071735]">Full Name *</label>
                  <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Ajmal Khan" className="mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#071735]">Indian Mobile Number *</label>
                  <input required maxLength={10} value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))} placeholder="9847055120" className="font-mono-id mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#071735]">Email Address *</label>
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.in" className="mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#071735]">Enquiry Category *</label>
                  <select required value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm">
                    <option value="">Select category</option>
                    <option>Product Guidance</option>
                    <option>Commercial / B2B Quote</option>
                    <option>Installation &amp; Site Survey</option>
                    <option>Account &amp; Billing</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#071735]">Message *</label>
                <textarea required rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us how we can help..." className="mt-1 w-full rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-3.5 text-sm" />
              </div>
              <button type="submit" className="rounded-full bg-[#071735] px-7 py-3 text-sm font-bold text-white hover:bg-[#0B2A72]">
                Submit Enquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

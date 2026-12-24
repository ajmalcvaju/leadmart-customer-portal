"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Search, ChevronDown } from "lucide-react";
import { SEED_FAQS } from "@/lib/seed";
import { usePortal } from "@/context/PortalContext";

const TOPICS = ["All Topics", "Product purchasing", "Installation booking", "Order tracking", "Payment assistance", "Warranty policies", "Returns & refunds"];

function FaqsContent() {
  const searchParams = useSearchParams();
  const { pushToast } = usePortal();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [topic, setTopic] = useState("All Topics");
  const [openId, setOpenId] = useState("faq-1");

  const filtered = SEED_FAQS.filter((f) => {
    if (topic !== "All Topics" && f.topic !== topic) return false;
    if (query.trim() && !`${f.question} ${f.answer}`.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="lm-card mb-6 flex items-center justify-between px-5 py-3.5">
        <Link href="/support" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
          <ArrowLeft className="h-3.5 w-3.5" /> Help Centre
        </Link>
        <h1 className="font-display text-lg font-extrabold text-[#071735]">FAQ Knowledge Centre</h1>
        <Link href="/contact" className="rounded-full bg-[#071735] px-4 py-1.5 text-xs font-bold text-white">
          Contact Support
        </Link>
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search FAQs on purchasing, installation, warranty, refunds..."
          className="w-full rounded-full border border-[#DCE6F5] bg-white py-3 pl-11 pr-4 text-sm shadow-xs"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {TOPICS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTopic(t)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
              topic === t ? "bg-[#071735] text-white" : "border border-[#DCE6F5] bg-white text-[#475569]"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-3">
        {filtered.map((f) => {
          const open = openId === f.id;
          return (
            <div key={f.id} className="lm-card overflow-hidden transition-colors hover:border-[#C5D8F6]">
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpenId(open ? "" : f.id)}
                className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-bold text-[#071735]"
              >
                <span>{f.question}</span>
                <ChevronDown className={`h-4 w-4 shrink-0 text-[#075CCC] transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
              </button>
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                  open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-[#EDF3FE] px-5 py-4 text-sm leading-relaxed text-[#475569]">
                    {f.answer}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="lm-card mt-8 flex flex-wrap items-center justify-between gap-4 p-5">
        <div>
          <p className="font-display text-sm font-bold text-[#071735]">Was this knowledge centre helpful?</p>
          <p className="text-xs text-[#475569]">Still need help? Our support team is ready to assist.</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => pushToast("Thanks for your feedback!", "success")}
            className="rounded-full bg-[#E6F7EE] px-4 py-2 text-xs font-bold text-[#0A7B3F]"
          >
            Yes, Helpful
          </button>
          <Link href="/support/tickets/new" className="rounded-full bg-[#071735] px-4 py-2 text-xs font-bold text-white">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function FaqsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-4xl p-8"><div className="lm-skeleton h-80 rounded-3xl" /></div>}>
      <FaqsContent />
    </Suspense>
  );
}

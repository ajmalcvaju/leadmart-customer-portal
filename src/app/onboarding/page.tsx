"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ProductIllustration } from "@/components/brand/ProductIllustration";
import { Badge } from "@/components/ui/Badge";
import type { CategorySlug } from "@/types/portal";

const SLIDES: Array<{ step: string; title: string; desc: string; visual: CategorySlug }> = [
  {
    step: "Step 1 • Explore",
    title: "Discover Smart Security Solutions",
    desc: "Browse AI-powered 4K CCTV cameras, biometric smart locks, fire alarms, and enterprise Wi-Fi tailored for homes and businesses across Kerala.",
    visual: "cctv-surveillance",
  },
  {
    step: "Step 2 • Install",
    title: "Book Certified Local Engineers",
    desc: "Request installation alongside your purchase or for equipment you already own — with itemised quotes and double-charge protection.",
    visual: "biometric-systems",
  },
  {
    step: "Step 3 • Track",
    title: "Independent Delivery & Service Timelines",
    desc: "Track multi-seller hardware shipments, technician arrival slots, GST invoices, and digital warranties all from one portal.",
    visual: "smart-home",
  },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [idx, setIdx] = useState(0);
  const slide = SLIDES[idx];

  const handleNext = () => {
    if (idx < SLIDES.length - 1) setIdx(idx + 1);
    else router.push("/auth/success?state=register");
  };

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-4xl items-center px-4 py-12 sm:px-6">
      <div className="lm-card grid w-full overflow-hidden md:grid-cols-12">
        <div className="lm-dark-band flex flex-col items-center justify-center p-10 md:col-span-5">
          <div className="flex h-48 w-48 items-center justify-center rounded-3xl bg-white p-5 shadow-xl">
            <ProductIllustration type={slide.visual} />
          </div>
          <div className="mt-6 flex gap-2">
            {SLIDES.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all ${i === idx ? "w-7 bg-[#0085FF]" : "w-2 bg-white/30"}`}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between p-8 md:col-span-7 md:p-10">
          <div>
            <Badge tone="info">{slide.step}</Badge>
            <h1 className="font-display mt-4 text-3xl font-extrabold text-[#071735]">{slide.title}</h1>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">{slide.desc}</p>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-[#EDF3FE] pt-5">
            <div className="flex items-center gap-2">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIdx(i)}
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                    i === idx ? "bg-[#071735] text-white" : "bg-[#F1F5F9] text-[#475569]"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <Link href="/dashboard" className="ml-2 text-xs font-semibold text-[#475569] hover:text-[#071735]">
                Skip
              </Link>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-full bg-[#071735] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#0B2A72]"
            >
              {idx < SLIDES.length - 1 ? "Next" : "Finish Setup"} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

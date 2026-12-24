"use client";

import React, { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, MapPin, ShieldCheck, Wrench } from "lucide-react";

const STORY_STEPS = [
  {
    num: "01",
    label: "Choose a solution",
    title: "Select your camera, access, or smart-tech system",
    desc: "Pick CCTV, smart locks, biometrics, solar cameras, or Wi-Fi—whether you already own the equipment or need a recommendation.",
    detail: "Works for equipment you already own (no cart required) and hardware purchased on LeadMart360.",
    accent: "text-sky-300",
    pill: "Entrance Coverage Preview",
  },
  {
    num: "02",
    label: "Describe the site",
    title: "Map boundaries, indoor rooms & mounting points",
    desc: "Tell us about your villa, flat, shop, or office. Saying 'Not sure yet' is always valid—our engineer verifies points on site.",
    detail: "Your 4-step draft is saved locally so you can pause and resume anytime.",
    accent: "text-[#FF7900]",
    pill: "3 Suggested Mounting Points",
  },
  {
    num: "03",
    label: "Set location & time",
    title: "Confirm Kerala PIN coverage & pick a visit slot",
    desc: "Verify certified technician availability across all 14 Kerala districts and choose a preferred morning or afternoon window.",
    detail: "Courier delivery and certified on-site installation are checked and scheduled independently.",
    accent: "text-[#10A657]",
    pill: "14 Kerala Districts Active",
  },
  {
    num: "04",
    label: "Review & submit",
    title: "Review equipment-to-site summary before booking",
    desc: "Check your site notes, equipment ownership, and Double-Charge Protection before submitting for an itemized installation quote.",
    detail: "Hardware already bought on LeadMart360 is listed at ₹0 on your installation quote.",
    accent: "text-sky-200",
    pill: "Ready for Review",
  },
] as const;

export function InstallationStory({ heading }: { heading: string }) {
  const [step, setStep] = useState(0);
  const uid = useId().replace(/:/g, "");
  const current = STORY_STEPS[step];

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setStep((idx + 1) % STORY_STEPS.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setStep((idx - 1 + STORY_STEPS.length) % STORY_STEPS.length);
    }
  };

  return (
    <section className="lm-dark-band relative overflow-hidden py-14 text-white sm:py-16">
      <div className="lm-spectrum-line absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold text-sky-300">
              <Wrench className="h-3.5 w-3.5 text-[#FF7900]" />
              Certified Installation Blueprint
            </span>
            <h2 className="font-display mt-3 text-2xl font-extrabold sm:text-4xl">{heading}</h2>
          </div>
          <Link
            href="/services/request"
            className="lm-btn-press inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FF7900] px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-orange-500/20 hover:bg-[#E06A00]"
          >
            Start 4-Step Request <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Interactive 4-step selector bar (click, tap, keyboard) */}
        <ol
          aria-label="How LeadMart360 installation works"
          className="mt-7 grid grid-cols-2 gap-2.5 lg:grid-cols-4"
        >
          {STORY_STEPS.map((st, idx) => {
            const active = idx === step;
            return (
              <li key={st.num} aria-current={active ? "step" : undefined}>
                <button
                  type="button"
                  onClick={() => setStep(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`lm-btn-press h-full w-full rounded-2xl border p-3.5 text-left transition-all duration-300 ${
                    active
                      ? "border-[#0085FF] bg-[#075CCC]/25 shadow-[0_0_24px_rgba(0,133,255,0.22)]"
                      : "border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.08]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-mono-id text-[11px] font-bold ${st.accent}`}>STEP {st.num}</span>
                    {active && <span className="h-2 w-2 rounded-full bg-[#0085FF]" aria-hidden="true" />}
                  </div>
                  <p className="font-display mt-1.5 text-sm font-bold text-white">{st.label}</p>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Main Isometric Kerala Home/Shop Blueprint + Synchronised Detail Panel */}
        <div className="mt-6 grid items-center gap-6 lg:grid-cols-12">
          {/* Isometric SVG Diagram (compact above text on phones, 7 cols on desktop) */}
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#06122B] p-4 sm:p-6 lg:col-span-7">
            <div className="mb-2 flex items-center justify-between text-[11px] font-mono-id text-sky-300/90">
              <span>KERALA SITE SCHEMATIC • ISO-30°</span>
              <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] font-bold text-white">
                {current.pill}
              </span>
            </div>

            <svg
              viewBox="0 0 560 300"
              className="h-auto w-full"
              role="img"
              aria-label={`Isometric installation schematic for step ${step + 1}: ${current.label}`}
            >
              <defs>
                <pattern id={`${uid}-grid`} width="28" height="28" patternUnits="userSpaceOnUse">
                  <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#38BDF8" strokeOpacity="0.09" strokeWidth="1" />
                </pattern>
                <linearGradient id={`${uid}-cone`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0085FF" stopOpacity="0.46" />
                  <stop offset="100%" stopColor="#0085FF" stopOpacity="0.02" />
                </linearGradient>
                <linearGradient id={`${uid}-roof`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#132D69" />
                  <stop offset="100%" stopColor="#0B204F" />
                </linearGradient>
              </defs>

              {/* Subtle architectural blueprint grid */}
              <rect width="560" height="300" rx="16" fill={`url(#${uid}-grid)`} />

              {/* Isometric Property Plot & Boundary Wall */}
              <g
                className="transition-all duration-400 ease-out"
                style={{ opacity: step === 1 ? 1 : 0.72 }}
              >
                {/* Plot ground diamond */}
                <polygon
                  points="280,44 500,152 280,264 60,152"
                  fill="#0B2252"
                  fillOpacity="0.45"
                  stroke={step === 1 ? "#FF7900" : "#38BDF8"}
                  strokeOpacity={step === 1 ? "0.75" : "0.28"}
                  strokeWidth={step === 1 ? "2" : "1.2"}
                  strokeDasharray={step === 1 ? "6 4" : "none"}
                />
                {/* Front Boundary Wall + Gate Opening */}
                <path
                  d="M 60 152 L 184 214 M 234 240 L 280 264 L 500 152"
                  stroke="#93C5FD"
                  strokeOpacity="0.55"
                  strokeWidth="2.4"
                  fill="none"
                  strokeLinecap="round"
                />
                {/* Gate pillars */}
                <rect x="180" y="198" width="8" height="20" rx="2" fill="#1E3A8A" stroke="#60A5FA" strokeWidth="1.2" />
                <rect x="230" y="222" width="8" height="20" rx="2" fill="#1E3A8A" stroke="#60A5FA" strokeWidth="1.2" />
              </g>

              {/* Kerala Sloped-Roof Home / Shop Structure */}
              <g>
                {/* Left Wall (Porch & Entrance) */}
                <polygon
                  points="175,146 285,202 285,134 175,78"
                  fill="#0E275E"
                  stroke="#60A5FA"
                  strokeOpacity="0.65"
                  strokeWidth="1.5"
                />
                {/* Right Wall (Indoor Room & NVR Desk) */}
                <polygon
                  points="285,202 405,142 405,74 285,134"
                  fill="#0A1E4A"
                  stroke="#60A5FA"
                  strokeOpacity="0.5"
                  strokeWidth="1.5"
                />
                {/* Sloped Roof */}
                <polygon
                  points="285,46 418,74 285,136 162,78"
                  fill={`url(#${uid}-roof)`}
                  stroke="#93C5FD"
                  strokeOpacity="0.7"
                  strokeWidth="1.5"
                />
                {/* Entrance Doorway */}
                <polygon
                  points="212,165 244,181 244,136 212,120"
                  fill="#071735"
                  stroke="#38BDF8"
                  strokeWidth="1.4"
                />
                {/* Indoor Room Window */}
                <polygon
                  points="324,158 370,135 370,106 324,129"
                  fill="#075CCC"
                  fillOpacity="0.25"
                  stroke="#38BDF8"
                  strokeOpacity="0.75"
                  strokeWidth="1.2"
                />
              </g>

              {/* STEP 1: Entrance Camera + Coverage Light Cone */}
              <g
                className="transition-all duration-400 ease-out"
                style={{
                  opacity: step === 0 || step >= 1 ? 1 : 0.35,
                  transform: step === 0 ? "translateY(0px)" : "translateY(0px)",
                }}
              >
                {/* Coverage light cone (strongest in Step 1) */}
                <polygon
                  points="204,114 96,178 192,226"
                  fill={`url(#${uid}-cone)`}
                  className="transition-opacity duration-400"
                  style={{ opacity: step === 0 ? 1 : step === 3 ? 0.55 : 0.2 }}
                />
                {/* Camera unit mounted beside entrance */}
                <circle
                  cx="204"
                  cy="114"
                  r="9"
                  fill="#075CCC"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <circle cx="204" cy="114" r="3.5" fill="#38BDF8" />
                {step === 0 && (
                  <text x="108" y="106" fill="#E0F2FE" fontSize="11" fontWeight="700">
                    4K Entrance Camera
                  </text>
                )}
              </g>

              {/* STEP 2: Site Mounting Points (M1, M2, M3) & Room Callouts */}
              <g
                className="transition-opacity duration-400"
                style={{ opacity: step >= 1 ? 1 : 0 }}
              >
                {/* M1 Gate, M2 Entrance, M3 Indoor NVR */}
                <circle cx="184" cy="204" r="7" fill="#FF7900" stroke="#FFFFFF" strokeWidth="1.6" />
                <text x="150" y="232" fill="#FDBA74" fontSize="10" fontWeight="700">M1 Gate</text>

                <circle cx="394" cy="112" r="7" fill="#FF7900" stroke="#FFFFFF" strokeWidth="1.6" />
                <text x="408" y="116" fill="#FDBA74" fontSize="10" fontWeight="700">M2 Perimeter</text>

                <rect x="316" y="144" width="24" height="14" rx="3" fill="#10A657" stroke="#FFFFFF" strokeWidth="1.4" />
                <text x="310" y="176" fill="#6EE7B7" fontSize="10" fontWeight="700">M3 Indoor Hub</text>
              </g>

              {/* STEP 3: Route Trace to Kerala Pin + Clock Slot Marker */}
              <g
                className="transition-opacity duration-400"
                style={{ opacity: step === 2 ? 1 : 0 }}
              >
                <path
                  key={`route-${step}`}
                  className={step === 2 ? "lm-path-draw" : ""}
                  d="M 72 246 Q 130 250 188 224 T 264 238"
                  stroke="#10A657"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
                {/* Location Pin */}
                <circle cx="264" cy="238" r="10" fill="#FF7900" stroke="#FFFFFF" strokeWidth="2" />
                <circle cx="264" cy="238" r="3.5" fill="#FFFFFF" />
                {/* Slot badge */}
                <rect x="332" y="220" width="166" height="44" rx="12" fill="#0B2A72" stroke="#38BDF8" strokeOpacity="0.6" strokeWidth="1.2" />
                <text x="348" y="239" fill="#FFFFFF" fontSize="11" fontWeight="700">Kochi • PIN 682018</text>
                <text x="348" y="255" fill="#6EE7B7" fontSize="10" fontWeight="600">Slot: 10:00 AM – 12:00 PM</text>
              </g>

              {/* STEP 4: Equipment-to-Site Connection Path + Review Summary Callout */}
              <g
                className="transition-opacity duration-400"
                style={{ opacity: step === 3 ? 1 : 0 }}
              >
                <path
                  key={`connect-${step}`}
                  className={step === 3 ? "lm-path-draw" : ""}
                  d="M 184 204 L 204 114 L 328 151 L 394 112"
                  stroke="#38BDF8"
                  strokeWidth="2.8"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect x="312" y="206" width="214" height="66" rx="14" fill="#0B2A72" stroke="#0085FF" strokeWidth="1.5" />
                <text x="328" y="227" fill="#38BDF8" fontSize="10" fontWeight="700">REVIEW SUMMARY • DRAFT READY</text>
                <text x="328" y="245" fill="#FFFFFF" fontSize="11.5" fontWeight="700">3 Points • PoE+ Cabling • Site Survey</text>
                <text x="328" y="261" fill="#A7F3D0" fontSize="10" fontWeight="600">Double-Charge Protection: ₹0 dup. hardware</text>
              </g>
            </svg>
          </div>

          {/* Synchronised Step Copy & Action Panel (5 cols on desktop) */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-white/[0.05] p-6 backdrop-blur-md lg:col-span-5">
            <div>
              <p className={`font-mono-id text-xs font-bold uppercase tracking-wider ${current.accent}`}>
                Step {current.num} of 04 • {current.label}
              </p>
              <h3 className="font-display mt-2 text-2xl font-extrabold leading-snug text-white">
                {current.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">{current.desc}</p>

              <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-white/10 bg-[#071735]/70 p-3.5 text-xs text-sky-100">
                {step === 2 ? (
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#10A657]" />
                ) : step === 1 ? (
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7900]" />
                ) : step === 3 ? (
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                ) : (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10A657]" />
                )}
                <span>{current.detail}</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <div className="flex items-center gap-1.5">
                {STORY_STEPS.map((s, idx) => (
                  <button
                    key={s.num}
                    type="button"
                    aria-label={`Inspect step ${idx + 1}: ${s.label}`}
                    onClick={() => setStep(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      idx === step ? "w-7 bg-[#0085FF]" : "w-2.5 bg-white/25 hover:bg-white/50"
                    }`}
                  />
                ))}
              </div>

              <Link
                href="/services/request"
                className="lm-btn-press inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#071735] hover:bg-[#EBF4FF]"
              >
                Book Installation <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

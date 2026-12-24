"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Sparkles, Clock } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

const EIGHT_STEPS = [
  { label: "Request Submitted", detail: "Your property details, system scope, and preferred slot were logged." },
  { label: "Finding Installer", detail: "Matching certified LeadMart360 technicians in your Kerala district." },
  { label: "Installer Assigned", detail: "A background-verified lead engineer has accepted your job." },
  { label: "Site Visit Scheduled", detail: "On-site cable routing and camera placement survey is booked." },
  { label: "Quotation Received", detail: "Itemised hardware, cabling, and labour quote is ready for review." },
  { label: "Quotation Approved", detail: "Your approved quotation locks pricing before installation starts." },
  { label: "Installation in Progress", detail: "Mounting, PoE cabling, NVR configuration, and mobile app setup." },
  { label: "Installation Completed", detail: "Final commissioning check, handover, and digital warranty activation." },
];

export default function InstallationTrackingPage() {
  const params = useParams<{ id: string }>();
  const { serviceRequests } = usePortal();
  const req = serviceRequests.find((r) => r.id === params.id) ?? serviceRequests[0];
  const [inspectedIdx, setInspectedIdx] = useState<number | null>(null);

  const currentStep = req?.stepIndex ?? 1;
  const activeInspect = inspectedIdx ?? currentStep;
  const inspectedMeta = EIGHT_STEPS[Math.max(0, Math.min(EIGHT_STEPS.length - 1, activeInspect - 1))];
  const progressPct = Math.round(((currentStep - 1) / (EIGHT_STEPS.length - 1)) * 100);

  return (
    <AuthGuard returnPath={`/services/requests/${params.id}/track`}>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
          <div className="flex items-center gap-3">
            <Link href={`/services/requests/${req?.id}`} className="lm-btn-press inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold hover:border-[#075CCC]">
              <ArrowLeft className="h-3.5 w-3.5" /> Request Details
            </Link>
            <span className="font-mono-id text-sm font-extrabold">Install Tracking • {req?.id}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/services/quotations" className="lm-btn-press rounded-full bg-[#FFF1E5] px-3.5 py-1.5 text-xs font-bold text-[#B85000] hover:bg-[#FFE3CC]">
              View Quotation
            </Link>
            {req?.linkedOrderId && (
              <Link href={`/orders/${req.linkedOrderId}/track`} className="lm-btn-press rounded-full bg-[#EBF4FF] px-3.5 py-1.5 text-xs font-bold text-[#075CCC] hover:bg-[#DCEBFF]">
                Product Delivery ({req.linkedOrderId}) →
              </Link>
            )}
          </div>
        </div>

        {req && (
          <>
            {/* Dark Navy 8-Step Tracking Hero */}
            <div className="lm-dark-band relative overflow-hidden rounded-3xl p-6 text-white sm:p-8">
              <div className="lm-spectrum-line absolute inset-x-0 top-0" />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-sky-200">
                  <Sparkles className="h-3.5 w-3.5 text-[#0085FF]" />
                  LeadMart360 Certified Installation Ecosystem
                </span>
                <span className="font-mono-id rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold text-emerald-300">
                  Stage {currentStep} of {EIGHT_STEPS.length} ({progressPct}%)
                </span>
              </div>

              <h1 className="font-display mt-3 text-3xl font-extrabold sm:text-4xl">
                {req.status} — {req.confirmedSlot ?? req.requestedSlot ?? "Coordinating Slot"}
              </h1>
              <p className="mt-1.5 text-sm text-slate-300">{req.address}</p>

              {/* Progress trail bar */}
              <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#10A657] via-[#0085FF] to-[#38BDF8] transition-[width] duration-500 ease-out"
                  style={{ width: `${Math.max(8, progressPct)}%` }}
                />
              </div>

              <ol aria-label="Installation progress milestones" className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
                {EIGHT_STEPS.map((step, i) => {
                  const idx = i + 1;
                  const done = idx < currentStep;
                  const active = idx === currentStep;
                  const selected = idx === activeInspect;
                  return (
                    <li key={step.label} aria-current={active ? "step" : undefined}>
                      <button
                        type="button"
                        onClick={() => setInspectedIdx(idx)}
                        className={`lm-btn-press h-full w-full rounded-2xl border p-3 text-left transition ${
                          active
                            ? "border-2 border-[#0085FF] bg-[#075CCC]/35 shadow-[0_0_24px_rgba(0,133,255,0.32)]"
                            : done
                            ? "border-[#10A657]/45 bg-[#10A657]/12 hover:bg-[#10A657]/20"
                            : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.07]"
                        } ${selected ? "ring-2 ring-white/50 ring-offset-2 ring-offset-[#071735]" : ""}`}
                      >
                        <p className={`font-mono-id text-[10px] font-bold ${done ? "text-emerald-300" : active ? "text-sky-200" : "text-slate-400"}`}>
                          STEP 0{idx} {done ? "✓" : active ? "• NOW" : ""}
                        </p>
                        <p className="mt-1.5 text-xs font-bold leading-snug text-white">{step.label}</p>
                      </button>
                    </li>
                  );
                })}
              </ol>

              {/* Read-only milestone inspector */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3.5 backdrop-blur-sm">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky-300">
                    {activeInspect < currentStep ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                    ) : (
                      <Clock className="h-4 w-4 text-sky-300" />
                    )}
                  </span>
                  <div>
                    <p className="font-mono-id text-[11px] font-bold uppercase tracking-wider text-sky-300">
                      Inspecting Step 0{activeInspect} • {activeInspect < currentStep ? "Completed" : activeInspect === currentStep ? "Current Live Stage" : "Upcoming"}
                    </p>
                    <p className="font-display text-sm font-bold text-white">{inspectedMeta.label}</p>
                    <p className="mt-0.5 text-xs text-slate-300">{inspectedMeta.detail}</p>
                  </div>
                </div>
                {activeInspect !== currentStep && (
                  <button
                    type="button"
                    onClick={() => setInspectedIdx(currentStep)}
                    className="lm-btn-press rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
                  >
                    Jump to Current Stage
                  </button>
                )}
              </div>
            </div>

            <ScrollReveal className="mt-6 grid gap-6 lg:grid-cols-12">
              <div className="lm-card p-6 lg:col-span-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-base font-extrabold text-[#071735]">Assigned Installer Profile</h2>
                  <Badge tone={req.installer ? "confirmed" : "warning"}>{req.installer ? "Verified" : "Pending"}</Badge>
                </div>
                {req.installer ? (
                  <>
                    <div className="mt-4 flex items-center gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#071735] font-display text-sm font-extrabold text-white">
                        {req.installer.initials}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#071735]">{req.installer.name}</p>
                        <p className="text-xs font-semibold text-[#075CCC]">{req.installer.company} • {req.installer.city}</p>
                        <p className="text-xs text-[#475569]">Expertise: {req.installer.expertise.join(", ")}</p>
                      </div>
                    </div>
                    <div className="mt-4 rounded-2xl bg-[#F6F9FF] p-4">
                      <p className="text-[10px] font-bold uppercase text-[#64748B]">Upcoming Appointment</p>
                      <p className="mt-0.5 text-sm font-bold text-[#071735]">{req.confirmedSlot ?? req.requestedSlot ?? "Pending confirmation"}</p>
                      <p className="mt-0.5 text-xs text-[#475569]">{req.address}</p>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      <Link href="/services/appointments" className="lm-btn-press rounded-full bg-[#071735] py-2.5 text-center text-xs font-bold text-white hover:bg-[#0B2A72]">
                        Manage Appointment
                      </Link>
                      <Link href="/services/quotations" className="lm-btn-press rounded-full bg-[#EBF4FF] py-2.5 text-center text-xs font-bold text-[#075CCC] hover:bg-[#DCEBFF]">
                        View Quotation
                      </Link>
                    </div>
                  </>
                ) : (
                  <p className="mt-4 text-xs text-[#475569]">We are matching a certified engineer in your district.</p>
                )}
              </div>

              <div className="lm-card p-6 lg:col-span-7">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-base font-extrabold text-[#071735]">Installation Activity History</h2>
                  <Link href="/services/complaints" className="lm-btn-press rounded-full bg-[#FFF1E5] px-3.5 py-1.5 text-xs font-bold text-[#B85000] hover:bg-[#FFE3CC]">
                    Get Assistance
                  </Link>
                </div>
                <ol className="mt-5 space-y-4">
                  {req.history.map((h, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${i === 0 ? "text-[#075CCC]" : "text-[#10A657]"}`} />
                      <div>
                        <p className="text-sm font-bold text-[#071735]">{h.text}</p>
                        <p className="text-xs text-[#475569]">{h.timestamp}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </ScrollReveal>
          </>
        )}
      </div>
    </AuthGuard>
  );
}

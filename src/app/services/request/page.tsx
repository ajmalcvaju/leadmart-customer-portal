"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, HelpCircle, Upload, MapPin, ShieldCheck } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { SOLUTION_CATEGORIES } from "@/lib/seed";
import { checkPinServiceability, KERALA_DISTRICTS } from "@/lib/serviceability";
import { Badge } from "@/components/ui/Badge";
import type { CategorySlug } from "@/types/portal";

function ServiceRequestContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { serviceDraft, updateServiceDraft, submitServiceRequest, addresses, user } = usePortal();

  const catParam = searchParams.get("category") as CategorySlug | null;
  const modeParam = searchParams.get("mode");

  useEffect(() => {
    if (catParam && SOLUTION_CATEGORIES.some((c) => c.slug === catParam)) {
      updateServiceDraft({ category: catParam });
    }
    if (modeParam === "already-owned") {
      updateServiceDraft({ equipmentOwnership: "already-owned" });
    }
  }, [catParam, modeParam, updateServiceDraft]);

  const [submitting, setSubmitting] = useState(false);
  const [stepDir, setStepDir] = useState<"next" | "prev">("next");
  const prevStepRef = React.useRef(serviceDraft.step);
  const step = serviceDraft.step;

  useEffect(() => {
    if (step !== prevStepRef.current) {
      setStepDir(step > prevStepRef.current ? "next" : "prev");
      prevStepRef.current = step;
    }
  }, [step]);
  const serv = checkPinServiceability(serviceDraft.pinCode);

  const selectedCatObj = SOLUTION_CATEGORIES.find((c) => c.slug === serviceDraft.category);

  const handleSubmit = () => {
    if (submitting) return;
    setSubmitting(true);
    const created = submitServiceRequest();
    router.push(`/services/requests/${created.id}`);
  };

  const progressPct = (step / 4) * 100;

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-8 pb-24 sm:px-6">
      {/* Header & 4-Step Stepper */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="info"><ShieldCheck className="h-3.5 w-3.5" /> Certified Site Survey &amp; Custom Quote</Badge>
          <h1 className="font-display mt-2 text-3xl font-extrabold text-[#071735] sm:text-4xl">
            Request a Security <span className="text-[#075CCC]">Installation</span>
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            Complete 4 quick steps to connect with LeadMart360-verified engineers — with or without a hardware cart.
          </p>
        </div>
        <div className="rounded-2xl border border-[#DCE6F5] bg-white px-4 py-2 text-right shadow-xs">
          <p className="text-[11px] font-semibold text-[#64748B]">Progress</p>
          <p className="font-mono-id text-sm font-extrabold text-[#075CCC]">Step {step} of 4</p>
        </div>
      </div>

      {/* 4 Step Cards */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { num: 1, label: "Select Solution" },
          { num: 2, label: "Requirements" },
          { num: 3, label: "Location & Contact" },
          { num: 4, label: "Review & Submit" },
        ].map((s) => (
          <button
            key={s.num}
            type="button"
            onClick={() => updateServiceDraft({ step: s.num })}
            className={`rounded-2xl border p-3.5 text-left transition ${
              step === s.num
                ? "border-2 border-[#075CCC] bg-white shadow-sm"
                : step > s.num
                ? "border-[#BCEAD0] bg-[#E6F7EE]"
                : "border-[#DCE6F5] bg-white/70"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-id text-[11px] font-bold text-[#075CCC]">STEP 0{s.num}</span>
              {step > s.num ? (
                <CheckCircle2 className="h-4 w-4 text-[#0A7B3F]" />
              ) : (
                <span className={`h-2 w-2 rounded-full ${step === s.num ? "bg-[#075CCC]" : "bg-[#CBD5E1]"}`} />
              )}
            </div>
            <p className="font-display mt-1 text-sm font-bold text-[#071735]">{s.label}</p>
          </button>
        ))}
      </div>

      {/* Signature Spectrum Progress Bar with single travelling marker */}
      <div className="relative mt-3 h-2 w-full rounded-full bg-[#DCE6F5]">
        <div
          className="lm-spectrum-bar h-full rounded-full transition-[width] duration-300 ease-out"
          style={{ width: `${progressPct}%` }}
        />
        <span
          aria-hidden="true"
          className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#075CCC] shadow-md transition-[left] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ left: `${progressPct}%` }}
        />
      </div>

      {/* Step Content Card (direction-aware subtle entrance) */}
      <div
        key={`step-${step}`}
        className={`lm-card mt-6 p-6 sm:p-8 ${stepDir === "next" ? "lm-step-in-next" : "lm-step-in-prev"}`}
      >
        {step === 1 && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-extrabold text-[#071735]">
                  1. Choose Your Security or Smart Tech Solution
                </h2>
                <p className="text-xs text-[#475569]">Select the primary system you want installed, upgraded, or serviced.</p>
              </div>
              <Badge tone="confirmed">
                Selected: {serviceDraft.needHelpChoosing ? "Help me choose" : selectedCatObj?.name ?? "Choose one"}
              </Badge>
            </div>

            {/* Equipment Ownership Selector (Supports "I already have the equipment" path!) */}
            <div className="mt-5 rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#071735]">Equipment Status</p>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                {(
                  [
                    { id: "already-owned", label: "I already have the equipment" },
                    { id: "purchased-on-leadmart", label: "Purchased on LeadMart360" },
                    { id: "need-recommendation", label: "Recommend hardware + install" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateServiceDraft({ equipmentOwnership: opt.id })}
                    className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition ${
                      serviceDraft.equipmentOwnership === opt.id
                        ? "border-2 border-[#075CCC] bg-white text-[#075CCC]"
                        : "border-[#DCE6F5] bg-white/60 text-[#334155]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {SOLUTION_CATEGORIES.map((cat) => {
                const active = !serviceDraft.needHelpChoosing && serviceDraft.category === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => updateServiceDraft({ category: cat.slug, needHelpChoosing: false })}
                    className={`rounded-2xl border p-4 text-left transition ${
                      active
                        ? "border-2 border-[#075CCC] bg-[#EBF4FF]"
                        : "border-[#DCE6F5] bg-white hover:border-[#075CCC]"
                    }`}
                  >
                    <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: cat.dotColor }} />
                    <p className="font-display mt-2 text-sm font-bold text-[#071735]">{cat.name}</p>
                    <p className="mt-0.5 text-[11px] text-[#475569]">{cat.shortDesc}</p>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => updateServiceDraft({ needHelpChoosing: true })}
              className={`mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border p-3.5 text-xs font-bold ${
                serviceDraft.needHelpChoosing
                  ? "border-2 border-[#075CCC] bg-[#EBF4FF] text-[#075CCC]"
                  : "border-dashed border-[#CBD5E1] bg-[#F6F9FF] text-[#475569]"
              }`}
            >
              <HelpCircle className="h-4 w-4" /> Not sure which solution fits? Request an engineer consultation
            </button>

            <div className="mt-6 flex justify-end border-t border-[#EDF3FE] pt-5">
              <button
                type="button"
                onClick={() => updateServiceDraft({ step: 2 })}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#071735] to-[#075CCC] px-7 py-3 text-sm font-bold text-white"
              >
                Continue to Requirements <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h2 className="font-display text-xl font-extrabold text-[#071735]">2. Property &amp; Technical Requirements</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-[#071735]">Service Type</label>
                <select
                  value={serviceDraft.serviceType}
                  onChange={(e) => updateServiceDraft({ serviceType: e.target.value as typeof serviceDraft.serviceType })}
                  className="mt-1.5 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm"
                >
                  <option>New Installation</option>
                  <option>Upgrade</option>
                  <option>Repair &amp; Maintenance</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#071735]">Property Type</label>
                <select
                  value={serviceDraft.propertyType}
                  onChange={(e) => updateServiceDraft({ propertyType: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm"
                >
                  <option>Independent Villa</option>
                  <option>Apartment / Flat</option>
                  <option>Commercial Office Suite</option>
                  <option>Retail Shop / Showroom</option>
                  <option>Warehouse / Industrial Unit</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#071735]">Estimated Points / Coverage</label>
                <select
                  value={serviceDraft.cameraOrDoorCount}
                  onChange={(e) => updateServiceDraft({ cameraOrDoorCount: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm"
                >
                  <option>1–2 Points</option>
                  <option>4–8 Points</option>
                  <option>8–16 Points</option>
                  <option>Not sure yet — assess during site survey</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#071735]">Existing Cabling / Conduit</label>
                <select
                  value={serviceDraft.wiringState}
                  onChange={(e) => updateServiceDraft({ wiringState: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm"
                >
                  <option>Concealed PVC Conduit Needed</option>
                  <option>Existing Cat6 / Power Ready</option>
                  <option>Wireless / Solar Preferred</option>
                  <option>Not sure yet</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#071735]">Additional Site Instructions</label>
              <textarea
                rows={3}
                value={serviceDraft.notes}
                onChange={(e) => updateServiceDraft({ notes: e.target.value })}
                placeholder="Describe mounting heights, NVR/router placement, or gate access..."
                className="mt-1.5 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] p-3.5 text-sm"
              />
            </div>

            <div>
              <button
                type="button"
                onClick={() =>
                  updateServiceDraft({
                    photoNames: [...serviceDraft.photoNames, `site-photo-${serviceDraft.photoNames.length + 1}.jpg`],
                  })
                }
                className="inline-flex items-center gap-2 rounded-full border border-dashed border-[#075CCC] bg-[#EBF4FF] px-4 py-2 text-xs font-bold text-[#075CCC]"
              >
                <Upload className="h-3.5 w-3.5" /> Attach Optional Site Photo ({serviceDraft.photoNames.length} attached)
              </button>
            </div>

            <div className="flex justify-between border-t border-[#EDF3FE] pt-5">
              <button type="button" onClick={() => updateServiceDraft({ step: 1 })} className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-5 py-2.5 text-sm font-semibold">
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <button type="button" onClick={() => updateServiceDraft({ step: 3 })} className="inline-flex items-center gap-2 rounded-full bg-[#071735] px-7 py-2.5 text-sm font-bold text-white">
                Continue to Location <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <h2 className="font-display text-xl font-extrabold text-[#071735]">3. Installation Site, Coverage &amp; Preferred Slot</h2>

            {addresses.length > 0 && (
              <div className="grid gap-3 sm:grid-cols-2">
                {addresses.slice(0, 2).map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() =>
                      updateServiceDraft({
                        addressId: a.id,
                        manualAddress: `${a.line1}, ${a.city}`,
                        city: a.city,
                        district: a.district,
                        pinCode: a.pinCode,
                      })
                    }
                    className={`rounded-2xl border p-3.5 text-left ${
                      serviceDraft.addressId === a.id ? "border-2 border-[#075CCC] bg-[#EBF4FF]" : "border-[#DCE6F5] bg-[#F6F9FF]"
                    }`}
                  >
                    <p className="text-xs font-bold text-[#071735]">{a.label} • {a.city}</p>
                    <p className="mt-0.5 text-xs text-[#475569]">{a.line1}, {a.pinCode}</p>
                  </button>
                ))}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#071735]">Installation Address (Manual Entry Supported)</label>
                <input
                  value={serviceDraft.manualAddress}
                  onChange={(e) => updateServiceDraft({ manualAddress: e.target.value })}
                  placeholder="4B Skyline Bay, Marine Drive, Kochi"
                  className="mt-1.5 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#071735]">Kerala District</label>
                <select
                  value={serviceDraft.district}
                  onChange={(e) => updateServiceDraft({ district: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm"
                >
                  {KERALA_DISTRICTS.map((d) => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#071735]">PIN Code (Live Installation Coverage Check)</label>
                <input
                  value={serviceDraft.pinCode}
                  maxLength={6}
                  onChange={(e) => updateServiceDraft({ pinCode: e.target.value.replace(/\D/g, "") })}
                  className="font-mono-id mt-1.5 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#071735]">Preferred Date</label>
                <input
                  type="date"
                  value={serviceDraft.preferredDate}
                  onChange={(e) => updateServiceDraft({ preferredDate: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#071735]">Preferred Time Window</label>
                <select
                  value={serviceDraft.preferredSlot}
                  onChange={(e) => updateServiceDraft({ preferredSlot: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm"
                >
                  <option>10:30 AM – 12:30 PM</option>
                  <option>01:30 PM – 03:30 PM</option>
                  <option>04:00 PM – 06:00 PM</option>
                </select>
              </div>
            </div>

            <div className={`flex items-center gap-2 rounded-2xl border p-3.5 text-xs font-semibold ${serv.installationAvailable ? "border-[#BCEAD0] bg-[#E6F7EE] text-[#0A7B3F]" : "border-[#FDE2A7] bg-[#FEF7E6] text-[#9A5B00]"}`}>
              <MapPin className="h-4 w-4 shrink-0" />
              <span>
                {serv.installationAvailable
                  ? `${serv.installersNearby} certified engineers cover PIN ${serviceDraft.pinCode}.`
                  : `PIN ${serviceDraft.pinCode}: ${serv.message} You may still submit for manual partner matching.`}
              </span>
            </div>

            <div className="flex justify-between border-t border-[#EDF3FE] pt-5">
              <button type="button" onClick={() => updateServiceDraft({ step: 2 })} className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-5 py-2.5 text-sm font-semibold">
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <button type="button" onClick={() => updateServiceDraft({ step: 4 })} className="inline-flex items-center gap-2 rounded-full bg-[#071735] px-7 py-2.5 text-sm font-bold text-white">
                Review Request <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-5">
            <h2 className="font-display text-xl font-extrabold text-[#071735]">4. Review &amp; Submit Service Request</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4 text-sm">
                <p className="text-xs font-bold uppercase text-[#64748B]">Solution &amp; Scope</p>
                <p className="mt-1 font-bold text-[#071735]">
                  {serviceDraft.needHelpChoosing ? "Engineer Consultation" : selectedCatObj?.name} ({serviceDraft.serviceType})
                </p>
                <p className="mt-1 text-xs text-[#475569]">
                  Equipment: {serviceDraft.equipmentOwnership.replace(/-/g, " ")} • {serviceDraft.propertyType} • {serviceDraft.cameraOrDoorCount}
                </p>
              </div>
              <div className="rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4 text-sm">
                <p className="text-xs font-bold uppercase text-[#64748B]">Site &amp; Preferred Visit</p>
                <p className="mt-1 font-bold text-[#071735]">
                  {serviceDraft.manualAddress || `${serviceDraft.city}, ${serviceDraft.district}`} — {serviceDraft.pinCode}
                </p>
                <p className="mt-1 text-xs text-[#475569]">
                  Requested Slot: {serviceDraft.preferredDate} • {serviceDraft.preferredSlot} (Subject to installer confirmation)
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#C5DEFF] bg-[#EBF4FF] p-4 text-xs text-[#075CCC]">
              <strong>No upfront charge today:</strong> Your request generates a trackable reference ID and an itemised quotation after site assessment. Contact: {user?.fullName ?? "Guest"} ({user?.mobile ?? "Provided on confirmation"}).
            </div>

            <div className="flex justify-between border-t border-[#EDF3FE] pt-5">
              <button type="button" onClick={() => updateServiceDraft({ step: 3 })} className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-5 py-2.5 text-sm font-semibold">
                <ArrowLeft className="h-4 w-4" /> Edit Details
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={handleSubmit}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#071735] to-[#075CCC] px-8 py-3 text-sm font-bold text-white shadow-md disabled:opacity-50"
              >
                {submitting ? "Submitting..." : "Submit Service Request"} <CheckCircle2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ServiceRequestPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-4xl p-8"><div className="lm-skeleton h-96 rounded-3xl" /></div>}>
      <ServiceRequestContent />
    </Suspense>
  );
}

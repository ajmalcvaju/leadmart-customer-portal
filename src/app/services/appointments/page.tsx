"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";
import { t } from "@/lib/i18n";

const DATES = [
  { day: "Mon", num: "21", full: "Mon, Dec 21" },
  { day: "Tue", num: "22", full: "Tue, Dec 22" },
  { day: "Wed", num: "23", full: "Wed, Dec 23" },
  { day: "Thu", num: "24", full: "Thu, Dec 24" },
  { day: "Fri", num: "25", full: "Fri, Dec 25" },
  { day: "Sat", num: "26", full: "Sat, Dec 26" },
  { day: "Sun", num: "27", full: "Sun, Dec 27" },
];

const SLOTS = ["10:30 AM – 12:30 PM", "01:30 PM – 03:30 PM", "04:00 PM – 06:00 PM"];

export default function AppointmentManagementPage() {
  const { appointments, rescheduleAppointment, cancelAppointment, locale } = usePortal();
  const [selectedApptId, setSelectedApptId] = useState(appointments[0]?.id ?? "");
  const appt = appointments.find((a) => a.id === selectedApptId) ?? appointments[0];

  const [dateFull, setDateFull] = useState(appt?.dateLabel ?? "Tue, Dec 22");
  const [slot, setSlot] = useState(appt?.timeWindow ?? SLOTS[0]);
  const [instructions, setInstructions] = useState(appt?.instructions ?? "Please call 15 mins before arrival for gate security pass.");

  return (
    <AuthGuard returnPath="/services/appointments">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
          <Link href="/services/requests" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> Service Requests
          </Link>
          <h1 className="font-display text-lg font-extrabold text-[#071735]">Appointment Management</h1>
          {appt && (
            <Badge tone={appt.status === "Confirmed" ? "confirmed" : appt.status === "Cancelled" ? "danger" : "info"}>
              {appt.status}: {appt.dateLabel}, {appt.timeWindow.split(" ")[0]}
            </Badge>
          )}
        </div>

        {/* Appointment selector pills */}
        {appointments.length > 1 && (
          <div className="mb-5 flex flex-wrap gap-2">
            {appointments.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => {
                  setSelectedApptId(a.id);
                  setDateFull(a.dateLabel);
                  setSlot(a.timeWindow);
                  setInstructions(a.instructions);
                }}
                className={`rounded-full px-4 py-1.5 text-xs font-bold ${
                  appt?.id === a.id ? "bg-[#071735] text-white" : "border border-[#DCE6F5] bg-white text-[#475569]"
                }`}
              >
                {a.id} • {a.title} ({a.status})
              </button>
            ))}
          </div>
        )}

        {appt && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lm-card p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-3xl font-extrabold text-[#071735]">
                    {locale === "ml" ? t(locale, "action.rescheduleInstall") : "Schedule or Reschedule Visit"}
                  </h2>
                  <p className="mt-1 text-xs text-[#475569]">December 2026 • Select an available date and preferred window</p>
                </div>
                <div className="flex gap-1.5">
                  <Badge tone="confirmed">Confirmed</Badge>
                  <Badge tone="info">Requested</Badge>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-7 gap-2">
                {DATES.map((d) => {
                  const active = dateFull === d.full;
                  return (
                    <button
                      key={d.num}
                      type="button"
                      onClick={() => setDateFull(d.full)}
                      className={`rounded-2xl border py-2.5 text-center transition ${
                        active
                          ? "border-2 border-[#10A657] bg-[#E6F7EE] text-[#0A7B3F]"
                          : "border-[#DCE6F5] bg-[#F6F9FF] text-[#071735] hover:border-[#075CCC]"
                      }`}
                    >
                      <span className="block text-[10px] font-semibold text-[#475569]">{d.day}</span>
                      <span className="font-mono-id mt-0.5 block text-sm font-extrabold">{d.num}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6">
                <p className="text-xs font-bold uppercase text-[#071735]">Available Time Slots</p>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                  {SLOTS.map((s) => {
                    const active = slot === s;
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSlot(s)}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-2.5 text-xs font-bold ${
                          active
                            ? "border-2 border-[#10A657] bg-[#E6F7EE] text-[#0A7B3F]"
                            : "border-[#DCE6F5] bg-white text-[#334155]"
                        }`}
                      >
                        <span>{s}</span>
                        {active && <CheckCircle2 className="h-3.5 w-3.5" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-xs font-bold text-[#071735]">Additional Instructions for Installer</label>
                <textarea
                  rows={3}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-3.5 text-sm"
                />
              </div>
            </div>

            <aside className="lm-card h-fit p-6 lg:col-span-5">
              <h2 className="font-display text-lg font-extrabold text-[#071735]">Appointment Summary</h2>
              <div className="mt-4 space-y-3">
                <div className="rounded-2xl bg-[#F6F9FF] p-3.5">
                  <p className="text-[10px] font-bold uppercase text-[#64748B]">Selected Installer</p>
                  <p className="mt-0.5 text-sm font-bold text-[#071735]">{appt.installerName} • {appt.installerCompany}</p>
                </div>
                <div className="rounded-2xl bg-[#F6F9FF] p-3.5">
                  <p className="text-[10px] font-bold uppercase text-[#64748B]">Installation Address</p>
                  <p className="mt-0.5 text-xs text-[#334155]">{appt.address}</p>
                </div>
                <div className="rounded-2xl bg-[#F6F9FF] p-3.5">
                  <p className="text-[10px] font-bold uppercase text-[#64748B]">Selected Slot ({appt.status})</p>
                  <p className="mt-0.5 text-sm font-extrabold text-[#071735]">{dateFull} • {slot}</p>
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => rescheduleAppointment(appt.id, dateFull, slot, instructions)}
                  className="w-full rounded-full bg-[#071735] py-3 text-sm font-bold text-white hover:bg-[#0B2A72]"
                >
                  Confirm / Request Reschedule
                </button>
                <button
                  type="button"
                  onClick={() => cancelAppointment(appt.id)}
                  className="w-full rounded-full bg-[#FEECEC] py-2.5 text-xs font-bold text-[#B91C1C]"
                >
                  Cancel Appointment (Hardware Order Unchanged)
                </button>
              </div>
            </aside>
          </div>
        )}
      </div>
    </AuthGuard>
  );
}

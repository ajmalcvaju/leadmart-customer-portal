"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Upload } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";

const CATEGORIES = [
  "Additional charge dispute",
  "Installation incomplete",
  "Device not functioning",
  "Poor installation quality",
  "Installer did not arrive",
  "Installation delay",
  "Product compatibility issue",
  "Post-installation technical issue",
  "Other complaint",
];

export default function InstallationComplaintsPage() {
  const { serviceRequests, complaints, submitComplaint, pushToast } = usePortal();
  const [reqId, setReqId] = useState(serviceRequests[0]?.id ?? "REQ-5048");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [description, setDescription] = useState("");
  const [attachment, setAttachment] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;
    submitComplaint(reqId, category, description.trim(), attachment || undefined);
    setDescription("");
    setAttachment("");
  };

  return (
    <AuthGuard returnPath="/services/complaints">
      <div className="mx-auto max-w-[1150px] px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex items-center justify-between px-5 py-3.5">
          <Link href="/services/requests" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> Installation Tracking
          </Link>
          <h1 className="font-display text-lg font-extrabold text-[#071735]">Installation Complaints</h1>
          <Link href="/support" className="rounded-full bg-[#EBF4FF] px-3.5 py-1.5 text-xs font-bold text-[#075CCC]">
            Help Centre
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <form onSubmit={handleSubmit} className="lm-card p-6 lg:col-span-8">
            <h2 className="font-display text-xl font-extrabold text-[#071735]">Report an Installation Issue</h2>

            <div className="mt-4">
              <label className="block text-xs font-bold text-[#071735]">Select Existing Installation</label>
              <select value={reqId} onChange={(e) => setReqId(e.target.value)} className="mt-1.5 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm">
                {serviceRequests.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.id} — {r.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5">
              <p className="text-xs font-bold text-[#071735]">Complaint Category</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCategory(c)}
                    className={`rounded-full border px-3 py-2 text-left text-xs font-semibold transition ${
                      category === c
                        ? "border-2 border-[#B91C1C] bg-[#FEECEC] text-[#B91C1C]"
                        : "border-[#DCE6F5] bg-[#F6F9FF] text-[#334155]"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the issue clearly (e.g. extra conduit charge beyond approved quotation)..."
              className="mt-4 w-full rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-3.5 text-sm"
            />

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setAttachment("site_receipt_photo.jpg")}
                className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#075CCC] bg-[#F6F9FF] px-4 py-2 text-xs font-bold text-[#075CCC]"
              >
                <Upload className="h-3.5 w-3.5" /> {attachment ? `Attached: ${attachment}` : "+ Upload Photo / Receipt"}
              </button>
              <button type="submit" className="rounded-full bg-[#071735] px-6 py-2.5 text-sm font-bold text-white">
                Submit Complaint
              </button>
            </div>
          </form>

          <aside className="lm-card h-fit p-6 lg:col-span-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-extrabold text-[#071735]">Complaint Tracking</h2>
              <Badge tone="install">{complaints.length} Active</Badge>
            </div>

            <div className="mt-4 space-y-3">
              {complaints.map((c) => (
                <div key={c.id} className="rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4">
                  <p className="font-mono-id text-xs font-bold text-[#075CCC]">{c.id} • {c.serviceRequestId}</p>
                  <p className="mt-1 text-sm font-bold text-[#071735]">{c.category}</p>
                  <p className="mt-0.5 text-xs text-[#475569]">{c.updateNote}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => pushToast("Complaint escalated to Kerala Quality Lead.", "warning")}
              className="mt-4 w-full rounded-full bg-[#FEECEC] py-2.5 text-xs font-bold text-[#B91C1C]"
            >
              Escalate to Quality Lead
            </button>
          </aside>
        </div>
      </div>
    </AuthGuard>
  );
}

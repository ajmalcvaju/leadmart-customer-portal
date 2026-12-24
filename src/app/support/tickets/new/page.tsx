"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Camera, Paperclip } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import type { SupportTicket } from "@/types/portal";

const CATS: SupportTicket["category"][] = [
  "Technical Support",
  "Orders & Delivery",
  "Installation Issue",
  "Payments & GST",
];

export default function NewSupportTicketPage() {
  const router = useRouter();
  const { user, orders, serviceRequests, createTicket } = usePortal();

  const [category, setCategory] = useState<SupportTicket["category"]>("Technical Support");
  const [relatedOrderId, setRelatedOrderId] = useState(orders[0]?.id ?? "");
  const [relatedRequestId, setRelatedRequestId] = useState(serviceRequests[0]?.id ?? "");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [attachmentName, setAttachmentName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !description.trim()) return;
    const created = createTicket({
      category,
      subject: subject.trim(),
      relatedOrderId: relatedOrderId || undefined,
      relatedRequestId: relatedRequestId || undefined,
      relatedProductName: orders.find((o) => o.id === relatedOrderId)?.shipments[0]?.lines[0]?.productName,
      description: description.trim(),
      attachmentName: attachmentName || undefined,
    });
    router.push(`/support/tickets/${created.id}`);
  };

  return (
    <AuthGuard returnPath="/support/tickets/new">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex items-center justify-between px-5 py-3.5">
          <Link href="/support" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> Help Centre
          </Link>
          <h1 className="font-display text-lg font-extrabold text-[#071735]">Create Support Ticket</h1>
          <Link href="/support/tickets" className="rounded-full bg-[#EBF4FF] px-3.5 py-1.5 text-xs font-bold text-[#075CCC]">
            My Tickets
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="lm-card p-6">
            <h2 className="font-display text-base font-extrabold text-[#071735]">Step 1 — Select Issue Category</h2>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-4">
              {CATS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={`rounded-full border px-3.5 py-2.5 text-xs font-bold ${
                    category === c ? "border-2 border-[#071735] bg-[#EBF4FF] text-[#075CCC]" : "border-[#DCE6F5] bg-[#F6F9FF] text-[#334155]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="lm-card p-6">
            <h2 className="font-display text-base font-extrabold text-[#071735]">Step 2 — Link Order or Service Request</h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-[#071735]">Related Order ID</label>
                <select value={relatedOrderId} onChange={(e) => setRelatedOrderId(e.target.value)} className="font-mono-id mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-xs">
                  <option value="">None</option>
                  {orders.map((o) => <option key={o.id} value={o.id}>{o.id} ({o.placedAt})</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#071735]">Service Request ID</label>
                <select value={relatedRequestId} onChange={(e) => setRelatedRequestId(e.target.value)} className="font-mono-id mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-xs">
                  <option value="">None</option>
                  {serviceRequests.map((r) => <option key={r.id} value={r.id}>{r.id} ({r.status})</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="lm-card p-6">
            <h2 className="font-display text-base font-extrabold text-[#071735]">Step 3 — Describe the Problem &amp; Attach Evidence</h2>
            <div className="mt-3 space-y-3">
              <input
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Subject (e.g. Remote P2P viewing QR code shows offline on Hik-Connect app)"
                className="w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-4 py-3 text-sm"
              />
              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what you observed and any troubleshooting already tried..."
                className="w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] p-4 text-sm"
              />
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setAttachmentName("nvr_status.jpg (1.2 MB)")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#075CCC] bg-[#F6F9FF] px-4 py-2 text-xs font-bold text-[#075CCC]"
                >
                  <Camera className="h-3.5 w-3.5" /> {attachmentName || "Attach Photo / Screenshot"}
                </button>
                <button
                  type="button"
                  onClick={() => setAttachmentName("INV-2026-99241.pdf")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-[#F6F9FF] px-4 py-2 text-xs font-semibold text-[#334155]"
                >
                  <Paperclip className="h-3.5 w-3.5" /> Attach Invoice / PDF
                </button>
              </div>
            </div>
          </div>

          <div className="lm-card flex flex-wrap items-center justify-between gap-4 p-5">
            <div className="text-xs text-[#475569]">
              <p className="font-bold text-[#071735]">Step 4 — Contact Details &amp; Submit</p>
              <p className="font-mono-id">Prefilled: {user?.fullName} • +91 {user?.mobile}</p>
            </div>
            <button type="submit" className="rounded-full bg-[#071735] px-7 py-3 text-sm font-bold text-white hover:bg-[#0B2A72]">
              Submit Support Ticket
            </button>
          </div>
        </form>
      </div>
    </AuthGuard>
  );
}

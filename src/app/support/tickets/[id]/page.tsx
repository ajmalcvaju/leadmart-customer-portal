"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Paperclip, Send } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";

export default function TicketDetailsPage() {
  const params = useParams<{ id: string }>();
  const { tickets, replyTicket, resolveTicket, pushToast } = usePortal();
  const ticket = tickets.find((t) => t.id === params.id) ?? tickets[0];
  const [reply, setReply] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticket || !reply.trim()) return;
    replyTicket(ticket.id, reply.trim());
    setReply("");
  };

  return (
    <AuthGuard returnPath={`/support/tickets/${params.id}`}>
      <div className="mx-auto max-w-[1150px] px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
          <Link href="/support/tickets" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> My Tickets
          </Link>
          <span className="font-mono-id text-sm font-extrabold">Ticket {ticket?.id}</span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => pushToast("Ticket escalated to Senior Technical Specialist.", "warning")}
              className="rounded-full bg-[#FFF1E5] px-3.5 py-1.5 text-xs font-bold text-[#B85000]"
            >
              Escalate Issue
            </button>
            {ticket && ticket.status !== "Resolved" && (
              <button
                type="button"
                onClick={() => resolveTicket(ticket.id)}
                className="rounded-full bg-[#E6F7EE] px-3.5 py-1.5 text-xs font-bold text-[#0A7B3F]"
              >
                Mark as Resolved
              </button>
            )}
          </div>
        </div>

        {ticket && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lm-card flex flex-col overflow-hidden lg:col-span-8">
              <div className="flex items-center justify-between border-b border-[#EDF3FE] p-5">
                <div>
                  <h1 className="font-display text-lg font-extrabold text-[#071735]">{ticket.subject}</h1>
                  <p className="text-xs text-[#475569]">{ticket.category} • Assigned to {ticket.assignedAgent}</p>
                </div>
                <Badge tone={ticket.status === "Resolved" ? "confirmed" : "info"}>{ticket.status}</Badge>
              </div>

              <div className="flex-1 space-y-4 bg-[#F8FBFF] p-5">
                {ticket.messages.map((m) => (
                  <div
                    key={m.id}
                    className={`max-w-[85%] rounded-2xl p-4 text-sm ${
                      m.sender === "customer"
                        ? "ml-auto bg-[#071735] text-white"
                        : "border border-[#DCE6F5] bg-white text-[#071735]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 text-[11px] opacity-80">
                      <span className="font-bold">{m.senderName}</span>
                      <span className="font-mono-id">{m.timestamp}</span>
                    </div>
                    <p className="mt-1.5 leading-relaxed">{m.body}</p>
                    {m.attachmentName && (
                      <div className={`mt-2.5 inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono-id text-xs ${m.sender === "customer" ? "bg-white/10" : "bg-[#F6F9FF] text-[#075CCC]"}`}>
                        <Paperclip className="h-3.5 w-3.5" /> {m.attachmentName}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-[#EDF3FE] bg-white p-4">
                <input
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  placeholder="Type your reply to LeadMart360 Support..."
                  className="flex-1 rounded-full border border-[#DCE6F5] bg-[#F6F9FF] px-4 py-2.5 text-sm outline-none focus:border-[#075CCC]"
                />
                <button type="submit" className="inline-flex items-center gap-1.5 rounded-full bg-[#071735] px-5 py-2.5 text-xs font-bold text-white">
                  <Send className="h-3.5 w-3.5" /> Send Reply
                </button>
              </form>
            </div>

            <aside className="space-y-5 lg:col-span-4">
              <div className="lm-card p-5">
                <h2 className="font-display text-base font-extrabold text-[#071735]">Related Order &amp; Product</h2>
                <p className="mt-3 text-sm font-bold text-[#071735]">{ticket.relatedProductName ?? "General Support"}</p>
                {ticket.relatedOrderId && (
                  <p className="font-mono-id text-xs font-bold text-[#075CCC]">{ticket.relatedOrderId}</p>
                )}
                <dl className="mt-4 space-y-1.5 border-t border-[#EDF3FE] pt-3 text-xs">
                  <div className="flex justify-between">
                    <dt className="text-[#475569]">Created</dt>
                    <dd className="font-mono-id font-semibold">{ticket.createdAt}</dd>
                  </div>
                  {ticket.relatedRequestId && (
                    <div className="flex justify-between">
                      <dt className="text-[#475569]">Linked Install</dt>
                      <dd className="font-mono-id font-bold text-[#075CCC]">{ticket.relatedRequestId}</dd>
                    </div>
                  )}
                </dl>
                {ticket.relatedOrderId && (
                  <Link href={`/orders/${ticket.relatedOrderId}`} className="mt-4 block w-full rounded-full bg-[#F6F9FF] py-2 text-center text-xs font-bold text-[#071735]">
                    View Order Details
                  </Link>
                )}
              </div>

              <div className="lm-card p-5">
                <h2 className="font-display text-base font-extrabold text-[#071735]">Resolution &amp; Actions</h2>
                <p className="mt-1.5 text-xs text-[#475569]">
                  Once your issue is resolved, click Mark as Resolved. You can reopen eligible tickets if the issue returns.
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </AuthGuard>
  );
}

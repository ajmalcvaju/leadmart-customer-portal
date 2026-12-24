"use client";

import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Star, Phone, Calendar, ArrowRight } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";
import { ProductIllustration } from "@/components/brand/ProductIllustration";
import { formatINR } from "@/lib/money";

export default function ServiceRequestDetailsPage() {
  const params = useParams<{ id: string }>();
  const { serviceRequests, pushToast } = usePortal();
  const req = serviceRequests.find((r) => r.id === params.id) ?? serviceRequests[0];

  return (
    <AuthGuard returnPath={`/services/requests/${params.id}`}>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
          <div className="flex items-center gap-3">
            <Link href="/services/requests" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
              <ArrowLeft className="h-3.5 w-3.5" /> My Requests
            </Link>
            <span className="font-mono-id text-sm font-extrabold">Service Request Details</span>
          </div>
          <Link href="/services/complaints" className="rounded-full bg-[#FFF1E5] px-4 py-1.5 text-xs font-bold text-[#B85000]">
            Report Issue
          </Link>
        </div>

        {req && (
          <>
            <div className="lm-card mb-6 p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="info" className="font-mono-id">{req.id}</Badge>
                <Badge tone={req.status === "Completed" ? "confirmed" : "install"}>{req.status}</Badge>
              </div>
              <h1 className="font-display mt-2 text-3xl font-extrabold text-[#071735]">{req.title}</h1>
              <p className="mt-1 text-sm text-[#475569]">
                Solution: {req.category.replace(/-/g, " ")} • Property: {req.propertyType} • {req.city}
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link href={`/services/requests/${req.id}/track`} className="rounded-full bg-[#071735] px-5 py-2.5 text-xs font-bold text-white">
                  Track Installation
                </Link>
                {req.status === "Completed" && (
                  <Link href={`/services/requests/${req.id}/complete`} className="rounded-full bg-[#E6F7EE] px-5 py-2.5 text-xs font-bold text-[#0A7B3F]">
                    View Handover &amp; Rate
                  </Link>
                )}
                <Link href="/support" className="rounded-full bg-[#FFF1E5] px-5 py-2.5 text-xs font-bold text-[#B85000]">
                  Customer Support
                </Link>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <div className="lm-card p-6">
                  <h2 className="font-display text-lg font-extrabold text-[#071735]">Customer Requirements &amp; Site Info</h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl bg-[#F6F9FF] p-3.5">
                      <p className="text-[10px] font-bold uppercase text-[#64748B]">Selected Solution</p>
                      <p className="mt-0.5 text-sm font-bold text-[#071735] capitalize">{req.category.replace(/-/g, " ")}</p>
                    </div>
                    <div className="rounded-2xl bg-[#F6F9FF] p-3.5">
                      <p className="text-[10px] font-bold uppercase text-[#64748B]">Property Type</p>
                      <p className="mt-0.5 text-sm font-bold text-[#071735]">{req.propertyType}</p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-3 text-sm">
                    <div>
                      <p className="text-[10px] font-bold uppercase text-[#64748B]">Installation Address</p>
                      <p className="mt-0.5 text-[#071735]">{req.address}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase text-[#64748B]">Additional Instructions</p>
                      <p className="mt-0.5 text-[#475569]">{req.notes}</p>
                    </div>
                    {req.photoNames.length > 0 && (
                      <div>
                        <p className="text-[10px] font-bold uppercase text-[#64748B]">Uploaded Site Photographs ({req.photoNames.length})</p>
                        <div className="mt-2 grid grid-cols-3 gap-2.5">
                          {req.photoNames.map((p) => (
                            <div key={p} className="rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] p-3 text-center">
                              <div className="mx-auto h-14 w-16">
                                <ProductIllustration type={req.category} />
                              </div>
                              <p className="mt-1 truncate text-[10px] font-mono-id text-[#475569]">{p}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {req.linkedOrderId && (
                  <div className="lm-card flex flex-wrap items-center justify-between gap-3 p-5">
                    <div>
                      <p className="text-[10px] font-bold uppercase text-[#075CCC]">Linked Product Order</p>
                      <p className="font-mono-id text-sm font-extrabold text-[#071735]">Order #{req.linkedOrderId}</p>
                      <p className="text-xs text-[#475569]">Hardware shipment is tracked separately from installation visits.</p>
                    </div>
                    <Link href={`/orders/${req.linkedOrderId}`} className="inline-flex items-center gap-1 rounded-full bg-[#EBF4FF] px-4 py-2 text-xs font-bold text-[#075CCC]">
                      View Order <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}
              </div>

              <aside className="space-y-5 lg:col-span-5">
                <div className="lm-card p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-base font-extrabold text-[#071735]">Assigned Installer</h2>
                    <Badge tone={req.installer ? "confirmed" : "warning"}>
                      {req.installer ? "Verified Partner" : "Unassigned"}
                    </Badge>
                  </div>

                  {req.installer ? (
                    <>
                      <div className="mt-4 flex items-center gap-3">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#071735] font-display text-sm font-extrabold text-white">
                          {req.installer.initials}
                        </span>
                        <div>
                          <p className="text-sm font-bold text-[#071735]">{req.installer.name} • {req.installer.company}</p>
                          <p className="flex items-center gap-1 text-xs text-[#475569]">
                            <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" /> {req.installer.rating} ({req.installer.completedInstalls} installs) • {req.installer.city}
                          </p>
                        </div>
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => pushToast(`Masked call bridge: ${req.installer?.phoneMasked}`, "info")}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#DCE6F5] bg-[#F6F9FF] py-2 text-xs font-bold text-[#071735]"
                        >
                          <Phone className="h-3.5 w-3.5" /> Call Installer
                        </button>
                        <Link href="/services/appointments" className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#EBF4FF] py-2 text-xs font-bold text-[#075CCC]">
                          <Calendar className="h-3.5 w-3.5" /> Manage Visit
                        </Link>
                      </div>
                    </>
                  ) : (
                    <p className="mt-3 rounded-2xl bg-[#FEF7E6] p-3.5 text-xs text-[#9A5B00]">
                      Currently unassigned. LeadMart360 is matching your request with a certified specialist in {req.city} (PIN {req.pinCode}).
                    </p>
                  )}
                </div>

                <div className="lm-card p-6">
                  <h2 className="font-display text-base font-extrabold text-[#071735]">Scheduled Visit &amp; Quotation</h2>
                  <div className="mt-3 space-y-2.5">
                    <div className="flex items-center justify-between rounded-2xl bg-[#F6F9FF] p-3.5">
                      <div>
                        <p className="text-[10px] font-bold uppercase text-[#64748B]">
                          {req.confirmedSlot ? "Confirmed Slot" : "Requested Slot"}
                        </p>
                        <p className="text-sm font-bold text-[#071735]">{req.confirmedSlot ?? req.requestedSlot ?? "To be scheduled"}</p>
                      </div>
                      <Link href="/services/appointments" className="rounded-full bg-white border border-[#DCE6F5] px-3 py-1 text-xs font-bold text-[#075CCC]">
                        Reschedule
                      </Link>
                    </div>
                    <div className="flex items-center justify-between rounded-2xl bg-[#F6F9FF] p-3.5">
                      <div>
                        <p className="text-[10px] font-bold uppercase text-[#64748B]">Linked Estimate</p>
                        <p className="font-mono-id text-sm font-extrabold text-[#071735]">
                          {req.estimatedQuotePaise ? formatINR(req.estimatedQuotePaise) : "Estimate pending"}
                        </p>
                      </div>
                      <Link href="/services/quotations" className="rounded-full bg-white border border-[#DCE6F5] px-3 py-1 text-xs font-bold text-[#075CCC]">
                        Quotes
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="lm-card p-6">
                  <h2 className="font-display text-base font-extrabold text-[#071735]">Request History</h2>
                  <ul className="mt-3 space-y-2 text-xs text-[#475569]">
                    {req.history.map((h, i) => (
                      <li key={i}>• <strong className="text-[#071735]">{h.timestamp}</strong> — {h.text}</li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </>
        )}
      </div>
    </AuthGuard>
  );
}

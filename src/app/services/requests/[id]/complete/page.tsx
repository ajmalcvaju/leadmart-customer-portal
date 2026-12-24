"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Star } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";
import { ProductIllustration } from "@/components/brand/ProductIllustration";
import { formatINR } from "@/lib/money";

export default function InstallationCompletionPage() {
  const params = useParams<{ id: string }>();
  const { serviceRequests, rateCompletedInstall } = usePortal();
  const req = serviceRequests.find((r) => r.id === params.id) ?? serviceRequests.find((r) => r.status === "Completed") ?? serviceRequests[0];

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const canRate = req?.status === "Completed" && !req.installerRated;

  return (
    <AuthGuard returnPath={`/services/requests/${params.id}/complete`}>
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex items-center justify-between px-5 py-3.5">
          <Link href="/services/requests" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> My Requests
          </Link>
          <span className="font-mono-id text-sm font-extrabold">{req?.id} • {req?.status}</span>
          <Badge tone="confirmed">Handover Signed Off</Badge>
        </div>

        {req && (
          <>
            <div className="lm-card mb-6 p-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E6F7EE] text-[#0A7B3F]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <Badge tone="confirmed" className="mt-3">Completed on {req.completedAt ?? "Dec 10, 2026"}</Badge>
              <h1 className="font-display mt-3 text-3xl font-extrabold text-[#071735]">
                Installation Successfully Completed!
              </h1>
              <p className="mx-auto mt-2 max-w-lg text-sm text-[#475569]">
                {req.title} installed, tested, and handed over by <strong className="text-[#071735]">{req.installer?.company ?? "Certified Partner"}</strong>.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                <Link href="/account/invoices" className="rounded-full bg-[#071735] px-5 py-2.5 text-xs font-bold text-white">
                  Download Invoice
                </Link>
                <Link href="/account/warranties" className="rounded-full border border-[#DCE6F5] bg-white px-5 py-2.5 text-xs font-bold text-[#071735]">
                  View Warranty Card
                </Link>
                <Link href="/services/complaints" className="rounded-full bg-[#FEECEC] px-5 py-2.5 text-xs font-bold text-[#B91C1C]">
                  Report an Issue
                </Link>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lm-card p-6 lg:col-span-7">
                <h2 className="font-display text-lg font-extrabold text-[#071735]">Completed Work &amp; Installed Products</h2>
                <p className="mt-2 text-sm text-[#475569]">
                  {req.completionSummary ?? "Installed, tested, and demonstrated mobile app remote access."}
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-[#F6F9FF] p-3.5">
                    <p className="text-[10px] font-bold uppercase text-[#64748B]">Service Charges</p>
                    <p className="font-mono-id mt-0.5 text-base font-extrabold text-[#071735]">
                      {req.prePaidInstallPaise ? `${formatINR(req.prePaidInstallPaise)} (Paid)` : "Settled"}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#E6F7EE] p-3.5">
                    <p className="text-[10px] font-bold uppercase text-[#0A7B3F]">Warranty</p>
                    <p className="mt-0.5 text-sm font-extrabold text-[#0A7B3F]">
                      {req.warrantyLabel ?? "2-Year On-Site Active"}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="flex h-36 items-center justify-center rounded-2xl border border-[#DCE6F5] bg-[#F4F8FF] p-4">
                    <ProductIllustration type={req.category} className="h-28 w-28" />
                  </div>
                  <div className="flex h-36 items-center justify-center rounded-2xl border border-[#DCE6F5] bg-[#F4F8FF] p-4">
                    <ProductIllustration type="cctv-surveillance" className="h-28 w-28" />
                  </div>
                </div>
              </div>

              <div className="lm-card p-6 lg:col-span-5">
                <h2 className="font-display text-lg font-extrabold text-[#071735]">Rate Your Installer</h2>
                <p className="text-xs text-[#475569]">
                  {req.installer?.name} • {req.installer?.company}
                </p>

                {canRate ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      rateCompletedInstall(req.id, rating, comment || "Great installation quality.");
                    }}
                    className="mt-4 space-y-4"
                  >
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          aria-label={`Rate ${star} stars`}
                          className={`flex h-10 w-10 items-center justify-center rounded-full ${
                            star <= rating ? "bg-[#FEF7E6] text-[#F59E0B]" : "bg-[#F1F5F9] text-[#94A3B8]"
                          }`}
                        >
                          <Star className={`h-5 w-5 ${star <= rating ? "fill-current" : ""}`} />
                        </button>
                      ))}
                    </div>
                    <textarea
                      rows={3}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Share your experience with the installation quality and punctuality..."
                      className="w-full rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-3.5 text-sm"
                    />
                    <button type="submit" className="w-full rounded-full bg-[#071735] py-3 text-sm font-bold text-white">
                      Submit Review
                    </button>
                  </form>
                ) : (
                  <p className="mt-4 rounded-2xl bg-[#E6F7EE] p-4 text-xs font-semibold text-[#0A7B3F]">
                    {req.installerRated
                      ? "Thank you! Your review has been recorded for this completed installation."
                      : "Installer rating becomes available only after installation handover is completed."}
                  </p>
                )}

                <Link href="/account/reviews" className="mt-4 block text-center text-xs font-bold text-[#075CCC] hover:underline">
                  View All Ratings &amp; Feedback →
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </AuthGuard>
  );
}

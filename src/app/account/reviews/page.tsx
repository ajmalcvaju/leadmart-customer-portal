"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Star } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import type { ReviewRecord } from "@/types/portal";

const TABS: ReviewRecord["targetType"][] = ["Products", "Sellers", "Installers", "Installation Experience", "Customer Support"];

export default function ReviewsPage() {
  const { reviews, submitReview } = usePortal();
  const [tab, setTab] = useState<ReviewRecord["targetType"]>("Products");
  const [pq, setPq] = useState(5);
  const [sq, setSq] = useState(5);
  const [pr, setPr] = useState(5);
  const [comment, setComment] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    submitReview({
      targetType: tab,
      targetRef: tab === "Products" ? "LM-ORD-94502" : "REQ-4982",
      targetName: tab === "Products" ? "Yale YDM7116A Smart Mortise Lock" : "Apex Shield Systems",
      productQuality: pq,
      serviceQuality: sq,
      professionalism: pr,
      comment: comment.trim(),
    });
    setComment("");
  };

  return (
    <AuthGuard returnPath="/account/reviews">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex items-center justify-between px-5 py-3.5">
          <Link href="/account" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> My Account
          </Link>
          <h1 className="font-display text-lg font-extrabold text-[#071735]">Ratings &amp; Customer Feedback</h1>
          <span className="text-xs font-semibold text-[#475569]">{reviews.length} Submitted</span>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {TABS.map((tb) => (
            <button
              key={tb}
              type="button"
              onClick={() => setTab(tb)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold ${
                tab === tb ? "bg-[#071735] text-white" : "border border-[#DCE6F5] bg-white text-[#475569]"
              }`}
            >
              {tb}
            </button>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <form onSubmit={handleSubmit} className="lm-card p-6 lg:col-span-8">
            <p className="font-mono-id text-xs font-bold text-[#075CCC]">Eligible Verified Order / Service</p>
            <h2 className="font-display mt-1 text-xl font-extrabold text-[#071735]">
              Rate {tab === "Products" ? "Yale YDM7116A Smart Mortise Lock" : `Your ${tab}`}
            </h2>

            <div className="mt-5 grid gap-4 rounded-2xl bg-[#F6F9FF] p-4 sm:grid-cols-3">
              {[
                { label: "Product Quality", val: pq, set: setPq },
                { label: "Service Quality", val: sq, set: setSq },
                { label: "Professionalism", val: pr, set: setPr },
              ].map((crit) => (
                <div key={crit.label}>
                  <p className="text-xs font-bold text-[#071735]">{crit.label}</p>
                  <div className="mt-1.5 flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button key={s} type="button" onClick={() => crit.set(s)} aria-label={`${crit.label} ${s} stars`}>
                        <Star className={`h-5 w-5 ${s <= crit.val ? "fill-[#F59E0B] text-[#F59E0B]" : "text-[#CBD5E1]"}`} />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <textarea
              rows={4}
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your honest experience with build quality, installation, or support..."
              className="mt-4 w-full rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4 text-sm"
            />

            <div className="mt-4 flex justify-end">
              <button type="submit" className="rounded-full bg-[#071735] px-7 py-2.5 text-sm font-bold text-white">
                Submit Review
              </button>
            </div>
          </form>

          <aside className="lm-card h-fit p-6 lg:col-span-4">
            <h2 className="font-display text-lg font-extrabold text-[#071735]">Submitted Reviews</h2>
            <div className="mt-4 space-y-3">
              {reviews.map((r) => (
                <div key={r.id} className="rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono-id font-bold text-[#075CCC]">{r.targetType} • {r.targetRef}</span>
                    <span className="font-bold text-[#071735]">{r.productQuality.toFixed(1)} ★</span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#071735]">{r.targetName}</p>
                  <p className="mt-1 text-xs text-[#475569]">{r.comment}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </AuthGuard>
  );
}

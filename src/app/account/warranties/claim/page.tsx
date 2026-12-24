"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Camera, Video, CheckCircle2 } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";

function WarrantyClaimContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { warranties, addresses, user, submitWarrantyClaim } = usePortal();

  const eligible = warranties.filter((w) => w.status !== "Expired");
  const initialId = searchParams.get("warrantyId") ?? eligible[0]?.id ?? warranties[0]?.id ?? "";
  const [warrantyId, setWarrantyId] = useState(initialId);
  const [issue, setIssue] = useState("PoE Port 4 on the NVR unit is not supplying power to Camera #4 even after swapping Cat6 patch cables.");
  const [docs, setDocs] = useState<string[]>(["INV-2026-99241.pdf", "WC-HKV-99418.pdf"]);

  const selected = warranties.find((w) => w.id === warrantyId) ?? warranties[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected || !issue.trim()) return;
    submitWarrantyClaim(selected.id, issue.trim(), docs);
    router.push("/account/warranties/tracking");
  };

  return (
    <AuthGuard returnPath="/account/warranties/claim">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex items-center justify-between px-5 py-3.5">
          <Link href="/account/warranties" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> My Warranties
          </Link>
          <h1 className="font-display text-lg font-extrabold text-[#071735]">Warranty Claim Submission</h1>
          <Link href="/account/warranties/tracking" className="rounded-full bg-[#EBF4FF] px-3.5 py-1.5 text-xs font-bold text-[#075CCC]">
            Track Claims
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="lm-card p-6">
            <h2 className="font-display text-base font-extrabold text-[#071735]">Step 1 &amp; 2 — Product &amp; Warranty Verification</h2>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-[#071735]">Select Covered Product</label>
                <select value={warrantyId} onChange={(e) => setWarrantyId(e.target.value)} className="mt-1.5 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm">
                  {eligible.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.productName} ({w.source})
                    </option>
                  ))}
                </select>
                {selected && (
                  <p className="font-mono-id mt-2 text-xs text-[#475569]">
                    Serial: {selected.serialNumber} • Valid until {selected.expiryDate}
                  </p>
                )}
              </div>

              <div className="rounded-2xl bg-[#F6F9FF] p-4 text-xs">
                <p className="font-bold text-[#075CCC]">Attached Records</p>
                <ul className="font-mono-id mt-1.5 space-y-1 text-[#071735]">
                  {docs.map((d) => (
                    <li key={d} className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#10A657]" /> {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lm-card p-6">
            <h2 className="font-display text-base font-extrabold text-[#071735]">Step 3 &amp; 4 — Issue Description &amp; Evidence</h2>
            <textarea
              rows={3}
              required
              value={issue}
              onChange={(e) => setIssue(e.target.value)}
              className="mt-3 w-full rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-3.5 text-sm"
            />
            <div className="mt-3 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setDocs((d) => [...d, `diagnostic_photo_${d.length}.jpg`])}
                className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#075CCC] bg-[#F6F9FF] px-4 py-2 text-xs font-bold text-[#075CCC]"
              >
                <Camera className="h-3.5 w-3.5" /> Add Product Photo
              </button>
              <button
                type="button"
                onClick={() => setDocs((d) => [...d, "issue_clip.mp4"])}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-[#F6F9FF] px-4 py-2 text-xs font-semibold text-[#334155]"
              >
                <Video className="h-3.5 w-3.5" /> Upload Video Evidence (MP4)
              </button>
            </div>
          </div>

          <div className="lm-card flex flex-wrap items-center justify-between gap-4 p-5">
            <div className="text-xs text-[#475569]">
              <p className="font-bold text-[#071735]">Step 5 — Service Address &amp; Contact</p>
              <p>{addresses[0]?.line1}, {addresses[0]?.city} • +91 {user?.mobile}</p>
            </div>
            <button type="submit" className="rounded-full bg-[#071735] px-7 py-3 text-sm font-bold text-white">
              Submit Warranty Claim
            </button>
          </div>
        </form>
      </div>
    </AuthGuard>
  );
}

export default function WarrantyClaimPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-4xl p-8"><div className="lm-skeleton h-80 rounded-3xl" /></div>}>
      <WarrantyClaimContent />
    </Suspense>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, Receipt, Headphones, Clock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

export default function AccountRecoveryPage() {
  const [method, setMethod] = useState<"email" | "order" | "support">("email");
  const [email, setEmail] = useState("ajmal.khan@skylinebay.in");
  const [orderId, setOrderId] = useState("LM-ORD-99241");
  const [newMobile, setNewMobile] = useState("");
  const [pinCode, setPinCode] = useState("682018");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedRef(`REC-2026-${Math.floor(100 + Math.random() * 899)}`);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <Link href="/auth/login" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-white px-4 py-2 text-xs font-semibold">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Sign In
        </Link>
        <Badge tone="warning">Identity Verification Required</Badge>
      </div>

      <div className="lm-card p-6 sm:p-8">
        <h1 className="font-display text-3xl font-extrabold text-[#071735]">Account Recovery</h1>
        <p className="mt-1.5 text-sm text-[#475569]">
          If you lost access to your registered mobile number, complete identity verification below. Access is granted only after verification to protect your orders and GST records.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            { id: "email", icon: Mail, title: "1. Verified Email OTP", desc: "Receive a verification code at your registered email" },
            { id: "order", icon: Receipt, title: "2. Order & PIN Check", desc: "Confirm recent Order ID & delivery PIN" },
            { id: "support", icon: Headphones, title: "3. Support Review", desc: "Manual KYC check by LeadMart360 Support" },
          ].map((m) => {
            const Icon = m.icon;
            const active = method === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMethod(m.id as typeof method)}
                className={`rounded-2xl border p-4 text-left transition ${
                  active ? "border-2 border-[#075CCC] bg-[#EBF4FF]" : "border-[#DCE6F5] bg-[#F6F9FF]"
                }`}
              >
                <Icon className="h-5 w-5 text-[#075CCC]" />
                <p className="mt-2.5 text-sm font-bold text-[#071735]">{m.title}</p>
                <p className="mt-1 text-xs text-[#475569]">{m.desc}</p>
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-[#071735]">Registered Email Address</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#071735]">Recent Order ID (Optional)</label>
              <input value={orderId} onChange={(e) => setOrderId(e.target.value)} className="font-mono-id mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#071735]">New Reachable Mobile (+91)</label>
              <input value={newMobile} onChange={(e) => setNewMobile(e.target.value.replace(/\D/g, ""))} maxLength={10} placeholder="9847011223" required className="font-mono-id mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#071735]">Registered Delivery PIN</label>
              <input value={pinCode} onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ""))} maxLength={6} required className="font-mono-id mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <Link href="/support" className="text-xs font-bold text-[#075CCC] hover:underline">
              Need live help? Contact Support Centre
            </Link>
            <button type="submit" className="rounded-full bg-[#071735] px-6 py-3 text-sm font-bold text-white hover:bg-[#0B2A72]">
              Submit Recovery Request
            </button>
          </div>
        </form>

        {submittedRef && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#FDE2A7] bg-[#FEF7E6] p-4 text-sm text-[#9A5B00]">
            <Clock className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <p className="font-bold">Recovery Status: Pending Identity Verification</p>
              <p className="mt-0.5 text-xs">
                Reference <strong className="font-mono-id">{submittedRef}</strong> • Our security team verifies your email and order history before updating your mobile number. No other account data is exposed.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

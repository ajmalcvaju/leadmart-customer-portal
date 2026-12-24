"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Navigation, MapPin } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";
import { checkPinServiceability } from "@/lib/serviceability";
import type { Address } from "@/types/portal";

export default function CheckoutAddressPage() {
  const router = useRouter();
  const { addresses, selectedCheckoutAddressId, setSelectedCheckoutAddressId, addAddress, setDefaultAddress, user } =
    usePortal();

  const [label, setLabel] = useState<Address["label"]>("Home");
  const [line1, setLine1] = useState("");
  const [pinCode, setPinCode] = useState("682018");
  const [city, setCity] = useState("Kochi");

  const serv = checkPinServiceability(pinCode);

  const handleSaveNew = (e: React.FormEvent) => {
    e.preventDefault();
    if (!line1.trim() || !/^\d{6}$/.test(pinCode)) return;
    addAddress({
      label,
      recipientName: user?.fullName ?? "Customer",
      phone: `+91 ${user?.mobile ?? "9847055120"}`,
      line1: line1.trim(),
      city: city.trim() || "Kochi",
      district: serv.district || "Ernakulam",
      state: "Kerala",
      pinCode,
      isDefault: false,
    });
    setLine1("");
  };

  return (
    <AuthGuard returnPath="/checkout/address" title="Sign in to select your delivery address">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl font-extrabold text-[#071735]">Delivery Address Management</h1>
            <p className="text-sm text-[#475569]">Select, edit, or pin a delivery &amp; installation location.</p>
          </div>
          <div className="rounded-full bg-[#EBF4FF] px-4 py-1.5 text-xs font-bold text-[#075CCC]">
            1. Cart → <strong className="text-[#071735]">2. Address</strong> → 3. Review → 4. Payment
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            {addresses.map((addr) => {
              const selected = addr.id === selectedCheckoutAddressId;
              const s = checkPinServiceability(addr.pinCode);
              return (
                <div
                  key={addr.id}
                  onClick={() => setSelectedCheckoutAddressId(addr.id)}
                  className={`lm-card cursor-pointer p-5 transition ${
                    selected ? "border-2 border-[#075CCC] bg-[#F8FBFF]" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={addr.label === "Home" ? "info" : addr.label === "Business" ? "install" : "neutral"}>
                        {addr.label}
                      </Badge>
                      <Badge tone={s.deliveryAvailable ? "confirmed" : "danger"}>
                        {addr.isDefault ? "Default • " : ""}{s.deliveryAvailable ? "Serviceable" : "Check PIN"}
                      </Badge>
                      {addr.gstVerified && <Badge tone="confirmed">GST Verified</Badge>}
                    </div>
                    {!addr.isDefault && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDefaultAddress(addr.id);
                        }}
                        className="text-xs font-bold text-[#075CCC] hover:underline"
                      >
                        Set as Default
                      </button>
                    )}
                  </div>

                  <p className="font-display mt-3 text-base font-bold text-[#071735]">
                    {addr.recipientName} • <span className="font-mono-id text-sm">{addr.phone}</span>
                  </p>
                  <p className="mt-1 text-sm text-[#475569]">
                    {addr.line1}, {addr.city}, {addr.state} — {addr.pinCode}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#EDF3FE] pt-3">
                    <span className="text-xs font-semibold text-[#0A7B3F]">
                      {s.installationAvailable
                        ? "Hardware Delivery & Certified Engineer Dispatch Available"
                        : "Courier Delivery Available (Install expanding)"}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCheckoutAddressId(addr.id);
                        router.push("/checkout");
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#071735] px-5 py-2 text-xs font-bold text-white hover:bg-[#0B2A72]"
                    >
                      Deliver Here <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <form onSubmit={handleSaveNew} className="lm-card h-fit p-6 lg:col-span-5">
            <h2 className="font-display text-lg font-extrabold text-[#071735]">Add Address &amp; Map Pin</h2>
            <div className="mt-4 flex h-24 items-center justify-center rounded-2xl border border-[#DCE6F5] bg-[#EBF4FF]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#071735] px-3.5 py-1.5 font-mono-id text-xs font-bold text-white">
                <MapPin className="h-3.5 w-3.5 text-[#FF7900]" /> 9.9816° N, 76.2755° E
              </span>
            </div>

            <div className="mt-4 flex gap-2">
              {(["Home", "Office", "Business"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLabel(l)}
                  className={`flex-1 rounded-full py-1.5 text-xs font-bold ${
                    label === l ? "bg-[#EBF4FF] text-[#075CCC]" : "bg-[#F6F9FF] text-[#475569]"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            <div className="mt-4 space-y-3">
              <input value={line1} onChange={(e) => setLine1(e.target.value)} required placeholder="Flat / Building / Street" className="w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
              <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City (e.g. Kochi)" className="w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
              <div className="grid grid-cols-2 gap-3 items-center">
                <input value={pinCode} maxLength={6} onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ""))} placeholder="PIN Code" className="font-mono-id rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
                <Badge tone={serv.deliveryAvailable ? "confirmed" : "danger"} className="justify-center py-2">
                  {serv.deliveryAvailable ? "PIN Serviceable" : "Invalid PIN"}
                </Badge>
              </div>
            </div>

            <button type="submit" className="mt-5 w-full rounded-full bg-[#071735] py-3 text-sm font-bold text-white">
              Save Address
            </button>
          </form>
        </div>
      </div>
    </AuthGuard>
  );
}

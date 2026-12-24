"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Navigation, MapPin } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";
import { checkPinServiceability, KERALA_DISTRICTS } from "@/lib/serviceability";
import type { Address } from "@/types/portal";

export default function SavedAddressesPage() {
  const { addresses, addAddress, deleteAddress, setDefaultAddress, user, pushToast } = usePortal();

  const [label, setLabel] = useState<Address["label"]>("Home");
  const [recipientName, setRecipientName] = useState(user?.fullName ?? "");
  const [phone, setPhone] = useState(user?.mobile ?? "9847055120");
  const [line1, setLine1] = useState("");
  const [landmark, setLandmark] = useState("");
  const [district, setDistrict] = useState("Ernakulam");
  const [city, setCity] = useState("Kochi");
  const [pinCode, setPinCode] = useState("682018");
  const [gpsError, setGpsError] = useState(false);

  const serv = checkPinServiceability(pinCode);

  const handleDetectGps = () => {
    if (typeof navigator !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          setLine1("Marine Drive Walkway Road");
          setCity("Kochi");
          setDistrict("Ernakulam");
          setPinCode("682018");
          setGpsError(false);
          pushToast("Location pinned: Marine Drive, Kochi (682018).", "success");
        },
        () => {
          setGpsError(true);
        },
        { timeout: 3000 }
      );
    } else {
      setGpsError(true);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!line1.trim() || !/^\d{6}$/.test(pinCode)) return;
    addAddress({
      label,
      recipientName: recipientName.trim() || user?.fullName || "Customer",
      phone: phone.startsWith("+91") ? phone : `+91 ${phone}`,
      line1: line1.trim(),
      landmark: landmark.trim() || undefined,
      city: city.trim() || "Kochi",
      district,
      state: "Kerala",
      pinCode,
      isDefault: addresses.length === 0,
    });
    setLine1("");
    setLandmark("");
  };

  return (
    <AuthGuard returnPath="/account/addresses">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex items-center justify-between px-5 py-4">
          <Link href="/account" className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" /> My Account
          </Link>
          <h1 className="font-display text-lg font-extrabold text-[#071735]">Saved Addresses &amp; Locations</h1>
          <span className="text-xs font-semibold text-[#475569]">{addresses.length} Saved</span>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            {addresses.map((addr) => (
              <div key={addr.id} className={`lm-card p-5 ${addr.isDefault ? "border-2 border-[#075CCC]" : ""}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={addr.label === "Home" ? "info" : addr.label === "Business" ? "install" : "neutral"}>
                      {addr.label}
                    </Badge>
                    {addr.isDefault && <Badge tone="confirmed">Default Delivery &amp; Billing</Badge>}
                    {addr.gstVerified && <Badge tone="confirmed">GST Verified</Badge>}
                  </div>
                  <div className="flex items-center gap-3 text-xs font-bold">
                    {!addr.isDefault && (
                      <button type="button" onClick={() => setDefaultAddress(addr.id)} className="text-[#075CCC] hover:underline">
                        Set as Default
                      </button>
                    )}
                    <button type="button" onClick={() => deleteAddress(addr.id)} className="text-[#DC2626] hover:underline">
                      Delete
                    </button>
                  </div>
                </div>
                <p className="font-display mt-3 text-base font-bold text-[#071735]">
                  {addr.recipientName} • <span className="font-mono-id text-sm font-semibold">{addr.phone}</span>
                </p>
                <p className="mt-1 text-sm text-[#475569]">
                  {addr.line1}, {addr.city}, {addr.district}, {addr.state} — {addr.pinCode}
                  {addr.landmark ? ` • Landmark: ${addr.landmark}` : ""}
                </p>
              </div>
            ))}
          </div>

          <form onSubmit={handleSave} className="lm-card h-fit p-6 lg:col-span-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-extrabold text-[#071735]">Add / Edit Location</h2>
              <button
                type="button"
                onClick={handleDetectGps}
                className="inline-flex items-center gap-1 rounded-full bg-[#EBF4FF] px-3 py-1.5 text-xs font-bold text-[#075CCC]"
              >
                <Navigation className="h-3.5 w-3.5" /> Detect GPS
              </button>
            </div>

            {gpsError && (
              <p className="mt-2 rounded-xl bg-[#FEF7E6] p-2.5 text-xs font-medium text-[#9A5B00]">
                Location permission unavailable — enter your district, locality, and PIN manually below.
              </p>
            )}

            <div className="mt-4 flex h-24 items-center justify-center rounded-2xl border border-[#DCE6F5] bg-[#EBF4FF]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#071735] shadow-xs">
                <MapPin className="h-3.5 w-3.5 text-[#FF7900]" /> Pin: {city}, {district} ({pinCode})
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {(["Home", "Office", "Business", "Installation Site"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLabel(l)}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                    label === l ? "bg-[#071735] text-white" : "bg-[#F1F5F9] text-[#475569]"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            <div className="mt-4 space-y-3">
              <input value={recipientName} onChange={(e) => setRecipientName(e.target.value)} placeholder="Recipient / Site Name" className="w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
              <input value={line1} onChange={(e) => setLine1(e.target.value)} required placeholder="House / Flat / Street / Locality" className="w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <select value={district} onChange={(e) => setDistrict(e.target.value)} className="rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3 py-2.5 text-sm">
                  {KERALA_DISTRICTS.map((d) => <option key={d}>{d}</option>)}
                </select>
                <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City (e.g. Kochi)" className="rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3 items-center">
                <input value={pinCode} maxLength={6} onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ""))} placeholder="PIN Code" className="font-mono-id rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
                <Badge tone={serv.deliveryAvailable ? "confirmed" : "danger"} className="justify-center py-2">
                  {serv.deliveryAvailable ? "PIN Serviceable" : "Check PIN"}
                </Badge>
              </div>
              <input value={landmark} onChange={(e) => setLandmark(e.target.value)} placeholder="Landmark (Optional)" className="w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm" />
            </div>

            <button type="submit" className="mt-5 w-full rounded-full bg-[#071735] py-3 text-sm font-bold text-white hover:bg-[#0B2A72]">
              Save Address
            </button>
          </form>
        </div>
      </div>
    </AuthGuard>
  );
}

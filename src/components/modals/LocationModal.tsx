"use client";

import React, { useEffect, useState } from "react";
import { MapPin, Navigation, X, CheckCircle2, AlertTriangle } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { checkPinServiceability, KERALA_DISTRICTS } from "@/lib/serviceability";

export function LocationModal() {
  const { location, setLocation, locationModalOpen, setLocationModalOpen } = usePortal();
  const [area, setArea] = useState(location.area);
  const [district, setDistrict] = useState(location.district);
  const [pinCode, setPinCode] = useState(location.pinCode);
  const [gpsStatus, setGpsStatus] = useState<"idle" | "detecting" | "denied" | "found">("idle");

  useEffect(() => {
    if (!locationModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLocationModalOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [locationModalOpen, setLocationModalOpen]);

  if (!locationModalOpen) return null;

  const serviceability = checkPinServiceability(pinCode);

  const handleDetectGps = () => {
    setGpsStatus("detecting");
    if (typeof navigator !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          setArea("Marine Drive, Kochi");
          setDistrict("Ernakulam");
          setPinCode("682018");
          setGpsStatus("found");
        },
        () => {
          setGpsStatus("denied");
        },
        { timeout: 3000 }
      );
    } else {
      setGpsStatus("denied");
    }
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pinCode.trim())) return;
    setLocation({
      area: area.trim() || serviceability.city,
      city: serviceability.city || district,
      district: serviceability.district || district,
      pinCode: pinCode.trim(),
    });
    setLocationModalOpen(false);
  };

  return (
    <div
      className="lm-backdrop-in fixed inset-0 z-50 flex items-end justify-center bg-[#071735]/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="location-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setLocationModalOpen(false);
      }}
    >
      <div className="lm-sheet-in sm:lm-dialog-in relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-[#DCE6F5] bg-white shadow-2xl sm:rounded-3xl">
        <button
          type="button"
          onClick={() => setLocationModalOpen(false)}
          aria-label="Close location modal"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#475569] hover:bg-[#EDF3FE] hover:text-[#071735]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid md:grid-cols-12">
          {/* Left visual panel */}
          <div className="lm-dark-band hidden md:col-span-5 md:flex flex-col justify-between p-6 text-white">
            <div className="flex items-center justify-between text-xs">
              <span className="rounded-full bg-white/10 px-3 py-1 font-semibold text-sky-200">
                Kerala Service Network
              </span>
              <span className="font-mono-id text-slate-300">14 Districts</span>
            </div>

            <div className="relative mx-auto my-8 flex h-44 w-44 items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-sky-400/25" />
              <div className="absolute inset-6 rounded-full border border-sky-400/40 bg-sky-500/10" />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#FF7900] text-white shadow-lg shadow-orange-500/30">
                <MapPin className="h-7 w-7" />
              </div>
              <div className="absolute -bottom-3 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#071735] shadow-md whitespace-nowrap">
                {serviceability.city} • {pinCode || "682018"}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>{serviceability.installersNearby} Certified Installers nearby</span>
              <span className="font-semibold text-sky-300">{serviceability.estDeliveryDays}</span>
            </div>
          </div>

          {/* Right form */}
          <form onSubmit={handleConfirm} className="p-6 md:col-span-7 md:p-8">
            <h2 id="location-modal-title" className="font-display text-2xl font-extrabold text-[#071735]">
              Discover Solutions Near You
            </h2>
            <p className="mt-1.5 text-sm text-[#475569]">
              Set your PIN code to check local stock, courier delivery, and certified technician coverage independently.
            </p>

            {/* Serviceability status */}
            <div
              className={`mt-4 flex items-start gap-2.5 rounded-2xl border p-3 text-xs font-medium ${
                serviceability.deliveryAvailable && serviceability.installationAvailable
                  ? "border-[#BCEAD0] bg-[#E6F7EE] text-[#0A7B3F]"
                  : serviceability.deliveryAvailable
                  ? "border-[#FDE2A7] bg-[#FEF7E6] text-[#9A5B00]"
                  : "border-[#FAC7C7] bg-[#FEECEC] text-[#B91C1C]"
              }`}
            >
              {serviceability.deliveryAvailable ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <div>
                <p>{serviceability.message}</p>
                <p className="mt-0.5 opacity-85">
                  Delivery: {serviceability.deliveryAvailable ? `Available (${serviceability.estDeliveryDays})` : "Unavailable"} • Installation:{" "}
                  {serviceability.installationAvailable ? "Certified Engineers Active" : "Not yet active"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDetectGps}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[#C5DEFF] bg-[#EBF4FF] px-4 py-2.5 text-sm font-semibold text-[#075CCC] hover:bg-[#DCEBFF]"
            >
              <Navigation className="h-4 w-4" />
              {gpsStatus === "detecting" ? "Detecting GPS location..." : "Detect Current Location"}
            </button>

            {gpsStatus === "denied" && (
              <p className="mt-2 text-xs text-[#B85000]">
                Location permission unavailable — please enter your Kerala district and PIN code manually below.
              </p>
            )}

            <div className="mt-4 space-y-3">
              <div>
                <label htmlFor="loc-area" className="block text-xs font-semibold text-[#071735]">
                  Area or Landmark
                </label>
                <input
                  id="loc-area"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="e.g. Marine Drive, Kochi"
                  className="mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm text-[#071735]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="loc-district" className="block text-xs font-semibold text-[#071735]">
                    District (Kerala)
                  </label>
                  <select
                    id="loc-district"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3 py-2.5 text-sm text-[#071735]"
                  >
                    {KERALA_DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="loc-pin" className="block text-xs font-semibold text-[#071735]">
                    PIN Code
                  </label>
                  <input
                    id="loc-pin"
                    value={pinCode}
                    maxLength={6}
                    onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ""))}
                    placeholder="682018"
                    className="font-mono-id mt-1 w-full rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] px-3.5 py-2.5 text-sm text-[#071735]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setLocationModalOpen(false)}
                className="text-sm font-semibold text-[#475569] hover:text-[#071735]"
              >
                Skip for Now
              </button>
              <button
                type="submit"
                disabled={!/^\d{6}$/.test(pinCode)}
                className="rounded-full bg-[#071735] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0B2A72] disabled:opacity-40"
              >
                Confirm Location
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

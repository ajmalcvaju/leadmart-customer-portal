"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Copy, CheckCircle2, Truck, MapPin } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

const STEPS = ["Order Placed", "Order Confirmed", "Packed", "Shipped", "Out for Delivery", "Delivered"] as const;

export default function OrderTrackingPage() {
  const params = useParams<{ id: string }>();
  const { orders, pushToast } = usePortal();
  const order = orders.find((o) => o.id === params.id) ?? orders[0];
  const [activeIdx, setActiveIdx] = useState(0);

  const shipment = order?.shipments[activeIdx] ?? order?.shipments[0];

  const statusStepIndex = (() => {
    if (!shipment) return 1;
    if (shipment.status === "Delivered") return 6;
    if (shipment.status === "Out for Delivery") return 5;
    if (shipment.status === "Shipped") return 4;
    if (shipment.status === "Packed") return 3;
    if (shipment.status === "Confirmed") return 2;
    return 1;
  })();

  return (
    <AuthGuard returnPath={`/orders/${params.id}/track`}>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
        <div className="lm-card mb-6 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
          <div className="flex items-center gap-3">
            <Link href={`/orders/${order?.id}`} className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-semibold">
              <ArrowLeft className="h-3.5 w-3.5" /> Order Details
            </Link>
            <span className="font-mono-id text-sm font-extrabold">Tracking #{order?.id}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {order?.shipments.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                  activeIdx === idx ? "bg-[#071735] text-white" : "bg-[#F1F5F9] text-[#475569]"
                }`}
              >
                Shipment {idx + 1}: {s.sellerName.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        {shipment && (
          <>
            <div className="lm-card mb-6 flex flex-wrap items-center justify-between gap-4 p-6">
              <div>
                <Badge tone="info">Live Courier Telemetry</Badge>
                <h1 className="font-display mt-2 text-3xl font-extrabold text-[#071735]">
                  {shipment.etaLabel}
                </h1>
                <p className="mt-1 text-sm text-[#475569]">
                  Courier: <strong className="text-[#071735]">{shipment.courierName}</strong> • Destination:{" "}
                  <strong className="text-[#071735]">{order.deliveryAddress.line1}, {order.deliveryAddress.city}</strong>
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] px-4 py-2.5">
                <div>
                  <p className="text-[10px] font-bold uppercase text-[#64748B]">Tracking Number (AWB)</p>
                  <p className="font-mono-id text-sm font-extrabold text-[#071735]">{shipment.awb}</p>
                </div>
                <button
                  type="button"
                  onClick={() => pushToast(`Copied AWB ${shipment.awb}`, "info")}
                  className="inline-flex items-center gap-1 rounded-full bg-white border border-[#DCE6F5] px-3 py-1 text-xs font-bold text-[#075CCC]"
                >
                  <Copy className="h-3.5 w-3.5" /> Copy
                </button>
              </div>
            </div>

            {/* 6-Step Delivery Progress */}
            <div className="lm-card mb-6 p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-base font-extrabold text-[#071735]">Delivery Progress</h2>
                <span className="font-mono-id text-xs font-bold text-[#075CCC]">
                  Step {statusStepIndex} of {STEPS.length}
                </span>
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#EDF3FE]" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#10A657] to-[#075CCC] transition-[width] duration-500 ease-out"
                  style={{ width: `${Math.round(((statusStepIndex - 1) / (STEPS.length - 1)) * 100)}%` }}
                />
              </div>
              <ol aria-label="Delivery progress milestones" className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {STEPS.map((label, i) => {
                  const idx = i + 1;
                  const done = idx < statusStepIndex;
                  const active = idx === statusStepIndex;
                  return (
                    <li
                      key={label}
                      aria-current={active ? "step" : undefined}
                      className={`rounded-2xl border p-3 text-center transition ${
                        done
                          ? "border-[#BCEAD0] bg-[#E6F7EE]"
                          : active
                          ? "border-2 border-[#075CCC] bg-[#EBF4FF] shadow-[0_8px_20px_-8px_rgba(7,92,204,0.3)]"
                          : "border-[#DCE6F5] bg-[#F6F9FF]"
                      }`}
                    >
                      <span
                        className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full ${
                          done ? "bg-[#10A657] text-white" : active ? "bg-[#075CCC] text-white" : "bg-white text-[#64748B]"
                        }`}
                      >
                        {done ? <CheckCircle2 className="h-4 w-4" /> : <Truck className="h-4 w-4" />}
                      </span>
                      <p className="mt-2 text-xs font-bold text-[#071735]">{label}</p>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Route & Shipment History */}
            <ScrollReveal className="grid gap-6 lg:grid-cols-12">
              <div className="lm-card p-6 lg:col-span-7">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-base font-extrabold text-[#071735]">Live Delivery Route — {order.deliveryAddress.city}</h2>
                  {shipment.distanceKm && <Badge tone="confirmed">{shipment.distanceKm} km away</Badge>}
                </div>
                <div className="relative mt-4 flex h-56 flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE6F5] bg-[#EDF4FF] p-5">
                  <div className="self-end rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#071735] shadow-sm inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#10A657]" /> {order.deliveryAddress.line1}
                  </div>
                  <svg viewBox="0 0 360 90" className="w-full h-24" aria-hidden="true">
                    <path d="M20 75 Q 160 15 335 20" stroke="#C5D8F6" strokeWidth="4" fill="none" strokeLinecap="round" />
                    <path className="lm-path-draw" d="M20 75 Q 160 15 335 20" stroke="#075CCC" strokeWidth="4" fill="none" strokeLinecap="round" />
                  </svg>
                  <div className="w-fit rounded-2xl bg-[#071735] px-4 py-2 text-xs text-white shadow-lg">
                    <p className="font-bold">Ernakulam Hub → {order.deliveryAddress.city}</p>
                    <p className="font-mono-id text-[11px] text-sky-300">
                      {shipment.riderName ? `Rider: ${shipment.riderName} • ${shipment.riderPhone}` : `Courier: ${shipment.courierName}`}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lm-card p-6 lg:col-span-5">
                <h2 className="font-display text-base font-extrabold text-[#071735]">Shipment History</h2>
                <ol className="mt-4 space-y-4">
                  {shipment.history.map((ev, i) => (
                    <li key={i} className="flex gap-3">
                      <span className={`mt-1 h-3 w-3 shrink-0 rounded-full ${ev.active ? "bg-[#075CCC] ring-4 ring-[#EBF4FF]" : "bg-[#10A657]"}`} />
                      <div>
                        <p className="text-sm font-bold text-[#071735]">{ev.title}</p>
                        <p className="text-xs text-[#475569]">{ev.timestamp} • {ev.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </ScrollReveal>
          </>
        )}
      </div>
    </AuthGuard>
  );
}

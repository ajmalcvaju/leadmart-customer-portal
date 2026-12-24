"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Plus,
  ShoppingBag,
  Headphones,
  CheckCircle2,
  Zap,
  Clock,
  ArrowRight,
  MapPin,
  Wrench,
  Bell,
} from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";
import { ProductIllustration } from "@/components/brand/ProductIllustration";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { formatINR } from "@/lib/money";

export default function DashboardPage() {
  const {
    user,
    products,
    orders,
    serviceRequests,
    appointments,
    wishlistIds,
    notifications,
    addresses,
    addToCart,
    markAllNotificationsRead,
  } = usePortal();

  const [selectedReqId, setSelectedReqId] = useState(serviceRequests[0]?.id ?? "REQ-5048");
  const activeReq = serviceRequests.find((r) => r.id === selectedReqId) ?? serviceRequests[0];

  const wishlistProducts = wishlistIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const timelineSteps = [
    { num: "01", title: "Request Submitted", sub: activeReq?.submittedAt ?? "Dec 17" },
    { num: "02", title: "Site Survey Done", sub: "Verified on site" },
    { num: "03", title: "Hardware Dispatched", sub: "Courier tracked" },
    { num: "04", title: "Installation Active", sub: "In progress" },
    { num: "05", title: "Handover & Warranty", sub: "Final sign-off" },
  ];

  const activeStage = Math.min(5, Math.max(1, Math.ceil((activeReq?.stepIndex ?? 4) * 0.625)));

  return (
    <AuthGuard returnPath="/dashboard" title="Sign in to open your Customer Dashboard">
      <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
        {/* Welcome Hero + Profile Summary Card */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#DCE6F5] bg-white px-3.5 py-1 text-xs font-semibold text-[#071735]">
              <span className="h-2 w-2 rounded-full bg-[#10A657]" />
              Customer Portal • Kerala Priority Zone
              <Badge tone="confirmed">Verified</Badge>
            </div>
            <h1 className="font-display mt-3 text-3xl font-extrabold text-[#071735] sm:text-4xl">
              Welcome back, <span className="text-[#075CCC]">{user?.fullName}</span>
            </h1>
            <p className="mt-2 max-w-xl text-sm text-[#475569]">
              Track your active security installations, manage equipment orders, review itemised quotes, and request certified engineers across your saved properties.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link
                href="/services/request"
                className="lm-btn-press inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#071735] to-[#075CCC] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:brightness-110"
              >
                <Plus className="h-4 w-4" /> New Service Request
              </Link>
              <Link
                href="/products"
                className="lm-btn-press inline-flex items-center gap-2 rounded-full border border-[#DCE6F5] bg-white px-5 py-2.5 text-sm font-semibold text-[#071735] hover:border-[#075CCC]"
              >
                <ShoppingBag className="h-4 w-4 text-[#075CCC]" /> Browse Marketplace
              </Link>
              <Link
                href="/support"
                className="lm-btn-press inline-flex items-center gap-2 rounded-full bg-[#FFF1E5] px-5 py-2.5 text-sm font-semibold text-[#B85000] hover:bg-[#FFE3CC]"
              >
                <Headphones className="h-4 w-4" /> Priority Support
              </Link>
            </div>
          </div>

          <div className="lm-card p-5 lg:col-span-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#071735] font-display text-base font-extrabold text-white">
                  {user?.initials}
                </span>
                <div>
                  <p className="font-display text-base font-extrabold text-[#071735]">{user?.fullName}</p>
                  <p className="flex items-center gap-1 text-xs text-[#475569]">
                    <MapPin className="h-3 w-3 text-[#FF7900]" /> {addresses[0]?.city ?? "Kochi"}, Kerala — {addresses[0]?.pinCode ?? "682018"}
                  </p>
                  <p className="font-mono-id mt-0.5 text-[11px] font-semibold text-[#075CCC]">Customer ID: {user?.id}</p>
                </div>
              </div>
              <Badge tone="info">{user?.tier}</Badge>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-2 text-center">
              {[
                { val: serviceRequests.filter((r) => r.status !== "Completed" && r.status !== "Cancelled").length, label: "Active Requests", bg: "bg-[#F1F5F9]", href: "/services/requests" },
                { val: appointments.filter((a) => a.status !== "Cancelled").length, label: "Pending Installs", bg: "bg-[#FFF1E5]", href: "/services/appointments" },
                { val: orders.length, label: "Recent Orders", bg: "bg-[#E6F7EE]", href: "/orders" },
                { val: wishlistIds.length, label: "Saved Items", bg: "bg-[#EBF4FF]", href: "/account/wishlist" },
              ].map((stat) => (
                <Link key={stat.label} href={stat.href} className={`rounded-2xl p-2.5 transition hover:opacity-90 ${stat.bg}`}>
                  <p className="font-display text-xl font-extrabold text-[#071735]">{stat.val}</p>
                  <p className="mt-0.5 text-[10px] font-semibold leading-tight text-[#334155]">{stat.label}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Live Installation Timeline & Pending Installations */}
        <section className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="lm-card p-6 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Badge tone="confirmed">Live Tracking</Badge>
                  <span className="font-mono-id text-xs text-[#64748B]">Updated just now</span>
                </div>
                <h2 className="font-display mt-1.5 text-xl font-extrabold text-[#071735]">
                  Installation Progress Timeline
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {serviceRequests.slice(0, 2).map((req) => (
                  <button
                    key={req.id}
                    type="button"
                    onClick={() => setSelectedReqId(req.id)}
                    className={`font-mono-id rounded-full px-3 py-1.5 text-xs font-bold ${
                      activeReq?.id === req.id ? "bg-[#071735] text-white" : "bg-[#F1F5F9] text-[#475569]"
                    }`}
                  >
                    {req.id}
                  </button>
                ))}
              </div>
            </div>

            {activeReq ? (
              <>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl bg-white p-1.5 border border-[#DCE6F5]">
                      <ProductIllustration type={activeReq.category} />
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold text-[#071735]">{activeReq.title}</p>
                      <p className="text-xs text-[#475569]">
                        {activeReq.installer
                          ? `Lead Engineer: ${activeReq.installer.name} (${activeReq.installer.company})`
                          : "Matching certified local installer..."}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/services/requests/${activeReq.id}/track`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#075CCC] hover:underline"
                  >
                    Full 8-Step Tracker <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#EDF3FE]" aria-hidden="true">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#10A657] to-[#075CCC] transition-[width] duration-500 ease-out"
                    style={{ width: `${Math.round(((activeStage - 1) / (timelineSteps.length - 1)) * 100)}%` }}
                  />
                </div>

                <ol aria-label="Installation progress timeline" className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                  {timelineSteps.map((st, i) => {
                    const idx = i + 1;
                    const done = idx < activeStage;
                    const current = idx === activeStage;
                    return (
                      <li
                        key={st.num}
                        aria-current={current ? "step" : undefined}
                        className={`rounded-2xl border p-3 transition ${
                          done
                            ? "border-[#BCEAD0] bg-[#E6F7EE]"
                            : current
                            ? "border-2 border-[#075CCC] bg-[#EBF4FF] shadow-[0_8px_20px_-8px_rgba(7,92,204,0.28)]"
                            : "border-[#DCE6F5] bg-[#F6F9FF]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono-id text-xs font-bold text-[#071735]">{st.num}</span>
                          {done ? (
                            <CheckCircle2 className="h-4 w-4 text-[#0A7B3F]" />
                          ) : current ? (
                            <Zap className="h-4 w-4 text-[#075CCC]" />
                          ) : (
                            <Clock className="h-4 w-4 text-[#64748B]" />
                          )}
                        </div>
                        <p className="mt-2 text-xs font-bold text-[#071735]">{st.title}</p>
                        <p className="mt-0.5 text-[11px] text-[#475569]">{st.sub}</p>
                      </li>
                    );
                  })}
                </ol>
              </>
            ) : (
              <p className="mt-4 text-sm text-[#475569]">No active installation requests yet.</p>
            )}
          </div>

          {/* Pending Installations */}
          <div className="lm-card p-6 lg:col-span-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-extrabold text-[#071735]">Pending Installations</h2>
              <Badge tone="install">{appointments.filter((a) => a.status !== "Cancelled").length} Scheduled</Badge>
            </div>
            <p className="mt-0.5 text-xs text-[#475569]">Upcoming certified technician visits at your properties.</p>

            <div className="mt-4 space-y-3">
              {appointments
                .filter((a) => a.status !== "Cancelled")
                .slice(0, 2)
                .map((appt) => (
                  <div key={appt.id} className="rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono-id font-bold text-[#075CCC]">{appt.id}</span>
                      <Badge tone={appt.status === "Confirmed" ? "confirmed" : "warning"}>{appt.status}</Badge>
                    </div>
                    <p className="font-display mt-1.5 text-sm font-bold text-[#071735]">{appt.title}</p>
                    <p className="mt-0.5 text-xs text-[#475569]">
                      {appt.dateLabel} • {appt.timeWindow}
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <Link
                        href="/services/appointments"
                        className="rounded-full border border-[#DCE6F5] bg-white py-1.5 text-center text-xs font-bold text-[#071735] hover:border-[#075CCC]"
                      >
                        Reschedule
                      </Link>
                      <Link
                        href={`/services/requests/${appt.serviceRequestId}/track`}
                        className="rounded-full bg-[#071735] py-1.5 text-center text-xs font-bold text-white"
                      >
                        Track Visit
                      </Link>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </section>

        {/* Active Service Requests & Recent Orders */}
        <ScrollReveal className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="lm-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-xl font-extrabold text-[#071735]">Active Service Requests</h2>
                <p className="text-xs text-[#475569]">Real-time status of site surveys &amp; installations.</p>
              </div>
              <Link href="/services/request" className="rounded-full bg-[#EBF4FF] px-3.5 py-1.5 text-xs font-bold text-[#075CCC]">
                + New Request
              </Link>
            </div>
            <div className="mt-4 space-y-3">
              {serviceRequests.slice(0, 3).map((sr) => (
                <Link
                  key={sr.id}
                  href={`/services/requests/${sr.id}`}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-3.5 hover:border-[#075CCC]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#075CCC] border border-[#DCE6F5]">
                      <Wrench className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono-id text-xs font-bold text-[#075CCC]">{sr.id}</span>
                        <Badge tone={sr.status === "Completed" ? "confirmed" : sr.status === "Quotation Received" ? "install" : "info"}>
                          {sr.status}
                        </Badge>
                      </div>
                      <p className="truncate text-sm font-bold text-[#071735]">{sr.title}</p>
                      <p className="truncate text-xs text-[#475569]">{sr.city} • {sr.propertyType}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-mono-id text-sm font-extrabold text-[#071735]">
                      {sr.estimatedQuotePaise ? formatINR(sr.estimatedQuotePaise) : "Pending"}
                    </p>
                    <p className="text-[11px] text-[#475569]">Estimate</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="lm-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-xl font-extrabold text-[#071735]">Recent Orders</h2>
                <p className="text-xs text-[#475569]">Hardware purchases from verified LeadMart360 sellers.</p>
              </div>
              <Link href="/orders" className="rounded-full border border-[#DCE6F5] px-3.5 py-1.5 text-xs font-bold text-[#071735]">
                View All
              </Link>
            </div>
            <div className="mt-4 space-y-3">
              {orders.slice(0, 3).map((ord) => (
                <div key={ord.id} className="flex items-center justify-between gap-3 rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-3.5">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-id text-xs font-bold text-[#075CCC]">{ord.id}</span>
                      <Badge tone={ord.status === "Delivered" ? "confirmed" : "install"}>{ord.status}</Badge>
                    </div>
                    <p className="mt-0.5 truncate text-sm font-bold text-[#071735]">
                      {ord.shipments[0]?.lines[0]?.productName ?? "Security Hardware Order"}
                    </p>
                    <p className="text-xs text-[#475569]">
                      Placed {ord.placedAt} • {ord.shipments.length} Shipment{ord.shipments.length > 1 ? "s" : ""}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-mono-id text-sm font-extrabold text-[#071735]">{formatINR(ord.totalPayablePaise)}</p>
                    <Link
                      href={`/orders/${ord.id}/track`}
                      className="mt-1 inline-block rounded-full bg-[#071735] px-3 py-1 text-[11px] font-bold text-white"
                    >
                      Track
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Wishlist, Notifications & Saved Addresses + Concierge Support */}
        <ScrollReveal className="mt-6 grid gap-6 lg:grid-cols-3">
          {/* Saved Wishlist */}
          <div className="lm-card p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-extrabold text-[#071735]">Saved Wishlist</h2>
              <Badge tone="install">{wishlistProducts.length} Items</Badge>
            </div>
            <div className="mt-4 space-y-2.5">
              {wishlistProducts.slice(0, 3).map((p) => (
                <div key={p.id} className="flex items-center justify-between gap-2.5 rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-white p-1">
                      <ProductIllustration type={p.illustrationType} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#071735]">{p.name}</p>
                      <p className="font-mono-id text-xs font-extrabold text-[#075CCC]">
                        {formatINR(Math.min(...p.offers.map((o) => o.pricePaise)))}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      addToCart({
                        productId: p.id,
                        variantId: p.variants[0].id,
                        offerId: p.offers[0].id,
                        quantity: 1,
                        purchaseMode: "product-only",
                        installQuotedPaise: null,
                      })
                    }
                    className="shrink-0 rounded-full border border-[#DCE6F5] bg-white px-3 py-1.5 text-[11px] font-bold text-[#071735] hover:border-[#075CCC]"
                  >
                    Move to Cart
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="lm-card p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-extrabold text-[#071735]">Notifications</h2>
              <button type="button" onClick={markAllNotificationsRead} className="text-xs font-bold text-[#075CCC] hover:underline">
                Mark all read
              </button>
            </div>
            <div className="mt-4 space-y-2.5">
              {notifications.slice(0, 3).map((n) => (
                <Link
                  key={n.id}
                  href={n.actionHref}
                  className="block rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-3 hover:border-[#075CCC]"
                >
                  <p className="flex items-center gap-1.5 text-xs font-bold text-[#071735]">
                    <Bell className="h-3.5 w-3.5 text-[#075CCC]" /> {n.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#475569]">{n.subtitle}</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Saved Addresses + Technical Support */}
          <div className="flex flex-col gap-4">
            <div className="lm-card p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-extrabold text-[#071735]">Saved Addresses</h2>
                <Link href="/account/addresses" className="text-xs font-bold text-[#075CCC] hover:underline">+ Manage</Link>
              </div>
              <div className="mt-3 space-y-2">
                {addresses.slice(0, 2).map((a) => (
                  <div key={a.id} className="rounded-xl border border-[#DCE6F5] bg-[#F6F9FF] p-3 text-xs">
                    <div className="flex items-center gap-2 font-bold text-[#071735]">
                      <span>{a.label} • {a.city}</span>
                      {a.isDefault && <Badge tone="confirmed">Default</Badge>}
                    </div>
                    <p className="mt-0.5 text-[#475569]">{a.line1}, {a.pinCode}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lm-dark-band rounded-2xl p-5 text-white">
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-sky-200">
                Customer Support Desk
              </span>
              <h3 className="font-display mt-2.5 text-lg font-extrabold">Need Technical Support?</h3>
              <p className="mt-1 text-xs text-slate-300">
                Raise a linked ticket for NVR setup, smart lock pairing, or installation assistance.
              </p>
              <div className="mt-4 flex gap-2">
                <Link href="/support/tickets/new" className="flex-1 rounded-full bg-white py-2 text-center text-xs font-bold text-[#071735]">
                  Raise Ticket
                </Link>
                <Link href="/support" className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white">
                  Help Centre
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </AuthGuard>
  );
}

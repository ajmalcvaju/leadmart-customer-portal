"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Truck,
  Wrench,
  Video,
  ShieldCheck,
  RotateCcw,
  IndianRupee,
  UserCheck,
  Cpu,
  AlertTriangle,
  MessageSquare,
  Phone,
  Mail,
  ArrowRight,
} from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { Badge } from "@/components/ui/Badge";

const CATEGORIES = [
  { icon: Truck, title: "Orders and Delivery", desc: "Track shipments, delivery OTPs, and multi-seller packages.", href: "/orders", bg: "bg-[#EBF4FF] text-[#075CCC]" },
  { icon: Wrench, title: "Installation Services", desc: "Technician visits, scheduling, and site-survey follow-ups.", href: "/services/requests", bg: "bg-[#E6F7EE] text-[#0A7B3F]" },
  { icon: Video, title: "Product Assistance", desc: "Setup guides, NVR pairing, and smart lock configuration.", href: "/support/faqs", bg: "bg-[#E0F2FE] text-[#0369A1]" },
  { icon: ShieldCheck, title: "Warranty Claims", desc: "Digital warranty cards, claim filing, and repair status.", href: "/account/warranties", bg: "bg-[#FEF7E6] text-[#9A5B00]" },
  { icon: RotateCcw, title: "Returns and Replacements", desc: "Start a return, schedule pickup, or track replacement.", href: "/returns", bg: "bg-[#FFF1E5] text-[#B85000]" },
  { icon: IndianRupee, title: "Payments and Refunds", desc: "Refund timelines, GST invoices, and Razorpay receipts.", href: "/refunds", bg: "bg-[#E6F7EE] text-[#0A7B3F]" },
  { icon: UserCheck, title: "Account Assistance", desc: "Profile updates, GSTIN verification, and 2FA security.", href: "/account/security", bg: "bg-[#EBF4FF] text-[#075CCC]" },
  { icon: Cpu, title: "Technical Support", desc: "Remote diagnostics for cameras, PoE switches, and hubs.", href: "/support/tickets/new", bg: "bg-[#E0F2FE] text-[#0369A1]" },
  { icon: AlertTriangle, title: "Complaints and Feedback", desc: "Report installation disputes or rate your experience.", href: "/services/complaints", bg: "bg-[#FEECEC] text-[#B91C1C]" },
];

export default function HelpSupportPage() {
  const router = useRouter();
  const { user, orders, tickets } = usePortal();
  const [query, setQuery] = useState("");

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
      <div className="lm-card mb-6 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
        <h1 className="font-display text-lg font-extrabold text-[#071735]">Help &amp; Support Centre</h1>
        <div className="flex gap-2">
          <Link href="/support/tickets" className="rounded-full bg-[#EBF4FF] px-4 py-1.5 text-xs font-bold text-[#075CCC]">
            Track Tickets ({tickets.length})
          </Link>
          <Link href="/support/tickets/new" className="rounded-full bg-[#071735] px-4 py-1.5 text-xs font-bold text-white">
            Create Ticket
          </Link>
        </div>
      </div>

      {/* Dark Hero Search */}
      <div className="lm-dark-band rounded-3xl p-7 text-white sm:p-10">
        {user && (
          <span className="inline-block rounded-full bg-[#0085FF]/25 px-3.5 py-1 text-xs font-bold text-sky-200">
            Customer Support • {user.fullName} ({user.id})
          </span>
        )}
        <h2 className="font-display mt-3 text-3xl font-extrabold sm:text-4xl">How can we help you today?</h2>
        <p className="mt-2 max-w-xl text-sm text-slate-300">
          Get assistance for your security hardware orders, technician installations, warranty claims, returns, and refunds.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            router.push(query.trim() ? `/support/faqs?q=${encodeURIComponent(query)}` : "/support/faqs");
          }}
          className="mt-5 flex max-w-2xl overflow-hidden rounded-full bg-white p-1.5 shadow-lg"
        >
          <div className="relative flex flex-1 items-center">
            <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#64748B]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search orders, installation, payments or warranty..."
              className="w-full bg-transparent py-2.5 pl-10 pr-3 text-sm text-[#071735] outline-none"
            />
          </div>
          <button type="submit" className="rounded-full bg-[#071735] px-5 py-2 text-xs font-bold text-white">
            Search Help
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-300">Quick Links:</span>
          {[
            { label: "My Warranties", href: "/account/warranties" },
            { label: "Return Item", href: "/returns" },
            { label: "Refund Status", href: "/refunds" },
            { label: "Installation Issue", href: "/services/complaints" },
          ].map((ql) => (
            <Link key={ql.label} href={ql.href} className="rounded-full bg-white/10 px-3 py-1 font-semibold text-white hover:bg-white/20">
              {ql.label}
            </Link>
          ))}
        </div>
      </div>

      {/* 9 Support Categories */}
      <div className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-extrabold text-[#071735]">Browse Support Categories</h2>
          <Link href="/support/faqs" className="text-xs font-bold text-[#075CCC] hover:underline">
            Browse All FAQs →
          </Link>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => {
            const Icon = c.icon;
            return (
              <Link key={c.title} href={c.href} className="lm-card lm-card-interactive flex items-start gap-3.5 p-5">
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${c.bg}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#071735]">{c.title}</h3>
                  <p className="mt-0.5 text-xs text-[#475569]">{c.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Orders & Tickets */}
      {(orders.length > 0 || tickets.length > 0) && (
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="lm-card p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-extrabold text-[#071735]">Recent Orders</h2>
              <Link href="/orders" className="text-xs font-bold text-[#075CCC]">View All Orders</Link>
            </div>
            <div className="mt-3 space-y-2.5">
              {orders.slice(0, 2).map((o) => (
                <div key={o.id} className="flex items-center justify-between rounded-2xl bg-[#F6F9FF] p-3.5 text-xs">
                  <div>
                    <p className="font-mono-id font-bold text-[#075CCC]">{o.id} • {o.status}</p>
                    <p className="mt-0.5 font-bold text-[#071735]">{o.shipments[0]?.lines[0]?.productName}</p>
                  </div>
                  <Link href={`/support/tickets/new?orderId=${o.id}`} className="rounded-full bg-[#EBF4FF] px-3.5 py-1.5 font-bold text-[#075CCC]">
                    Get Help
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="lm-card p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-extrabold text-[#071735]">Recent Support Tickets</h2>
              <Link href="/support/tickets" className="text-xs font-bold text-[#075CCC]">All Tickets</Link>
            </div>
            <div className="mt-3 space-y-2.5">
              {tickets.slice(0, 2).map((t) => (
                <div key={t.id} className="flex items-center justify-between rounded-2xl bg-[#F6F9FF] p-3.5 text-xs">
                  <div>
                    <p className="font-mono-id font-bold text-[#075CCC]">{t.id} • {t.status}</p>
                    <p className="mt-0.5 font-bold text-[#071735]">{t.subject}</p>
                  </div>
                  <Link href={`/support/tickets/${t.id}`} className="rounded-full bg-[#071735] px-3.5 py-1.5 font-bold text-white">
                    View Chat
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Contact Support Channels */}
      <div className="lm-card mt-8 p-6">
        <h2 className="font-display text-base font-extrabold text-[#071735]">Contact Customer Support</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: MessageSquare, badge: "Portal Chat", tone: "confirmed" as const, title: "Support Ticket Chat", sub: "Linked to your orders & installs", cta: "Open Tickets", href: "/support/tickets/new" },
            { icon: MessageSquare, badge: "Configurable", tone: "info" as const, title: "WhatsApp Support", sub: "[Official WhatsApp — Owner Review]", cta: "Contact Us", href: "/contact" },
            { icon: Phone, badge: "Configurable", tone: "info" as const, title: "Phone Support", sub: "[Official Support Line — Owner Review]", cta: "Contact Us", href: "/contact" },
            { icon: Mail, badge: "Email", tone: "neutral" as const, title: "Email Support", sub: "[Official Support Email — Owner Review]", cta: "Send Enquiry", href: "/contact" },
          ].map((ch) => {
            const Icon = ch.icon;
            return (
              <div key={ch.title} className="rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4">
                <div className="flex items-center justify-between">
                  <Icon className="h-4 w-4 text-[#075CCC]" />
                  <Badge tone={ch.tone}>{ch.badge}</Badge>
                </div>
                <p className="mt-2.5 text-sm font-bold text-[#071735]">{ch.title}</p>
                <p className="mt-0.5 text-xs text-[#475569]">{ch.sub}</p>
                <Link href={ch.href} className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#075CCC] hover:underline">
                  {ch.cta} <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

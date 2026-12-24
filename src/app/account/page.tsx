"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Package,
  Wrench,
  Activity,
  FileText,
  Calendar,
  Heart,
  MapPin,
  Receipt,
  Bell,
  Clock,
  Shield,
  Award,
  Settings,
  Headphones,
  LogOut,
  Pencil,
  Building2,
} from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Badge } from "@/components/ui/Badge";

export default function MyAccountPage() {
  const router = useRouter();
  const { user, orders, serviceRequests, quotations, wishlistIds, notifications, logout } = usePortal();

  const cards = [
    { href: "/orders", icon: Package, title: "My Orders", sub: `${orders.length} orders • Track & invoices`, bg: "bg-[#EBF4FF] text-[#075CCC]" },
    { href: "/services/requests", icon: Wrench, title: "My Service Requests", sub: `${serviceRequests.length} requests tracked`, bg: "bg-[#FFF1E5] text-[#B85000]" },
    { href: "/services/requests/REQ-5048/track", icon: Activity, title: "My Installations", sub: "8-step live installer tracking", bg: "bg-[#E6F7EE] text-[#0A7B3F]" },
    { href: "/services/quotations", icon: FileText, title: "My Quotations", sub: `${quotations.filter((q) => q.status === "Pending").length} pending review`, bg: "bg-[#FEF7E6] text-[#9A5B00]" },
    { href: "/services/appointments", icon: Calendar, title: "My Appointments", sub: "Schedule or reschedule visits", bg: "bg-[#E0F2FE] text-[#0369A1]" },
    { href: "/account/wishlist", icon: Heart, title: "My Wishlist", sub: `${wishlistIds.length} saved items • Price alerts`, bg: "bg-[#FEECEC] text-[#B91C1C]" },
    { href: "/account/addresses", icon: MapPin, title: "Saved Addresses", sub: "Home, Office, Business & Site", bg: "bg-[#EBF4FF] text-[#075CCC]" },
    { href: "/account/invoices", icon: Receipt, title: "My Invoices & GST", sub: "GST tax statements & receipts", bg: "bg-[#E6F7EE] text-[#0A7B3F]" },
    { href: "/account/notifications", icon: Bell, title: "Notifications", sub: `${notifications.filter((n) => n.unread).length} unread alerts`, bg: "bg-[#FFF1E5] text-[#B85000]" },
    { href: "/recently-viewed", icon: Clock, title: "Recently Viewed", sub: "Continue browsing security gear", bg: "bg-[#E0F2FE] text-[#0369A1]" },
    { href: "/account/security", icon: Shield, title: "Account Security", sub: "OTP, active devices & recovery", bg: "bg-[#EBF4FF] text-[#075CCC]" },
    { href: "/account/warranties", icon: Award, title: "My Warranties", sub: "Active coverage & claims", bg: "bg-[#E6F7EE] text-[#0A7B3F]" },
    { href: "/account/settings", icon: Settings, title: "Account Settings", sub: "Language, 2FA, sessions & export", bg: "bg-[#F1F5F9] text-[#334155]" },
    { href: "/support", icon: Headphones, title: "Help & Support", sub: "Tickets, returns, refunds & FAQs", bg: "bg-[#E6F7EE] text-[#0A7B3F]" },
  ];

  return (
    <AuthGuard returnPath="/account" title="Sign in to open My Account">
      <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
        {/* Profile Header Banner */}
        <div className="lm-card flex flex-wrap items-center justify-between gap-5 p-6">
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#071735] font-display text-2xl font-extrabold text-white">
              {user?.initials}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-2xl font-extrabold text-[#071735]">{user?.fullName}</h1>
                <Badge tone="confirmed">Verified Customer</Badge>
                <span className="font-mono-id text-xs font-bold text-[#075CCC]">{user?.id}</span>
              </div>
              <p className="mt-1 text-sm text-[#475569]">
                +91 {user?.mobile} • {user?.email || "Add email in profile"}
              </p>
              <div className="mt-2.5 flex items-center gap-3">
                <div className="h-2 w-44 overflow-hidden rounded-full bg-[#E2EAF6]">
                  <div className="lm-spectrum-bar h-full rounded-full" style={{ width: `${user?.profileCompletion ?? 85}%` }} />
                </div>
                <span className="text-xs font-bold text-[#071735]">{user?.profileCompletion ?? 85}% Profile Complete</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/account/profile"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#071735] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0B2A72]"
            >
              <Pencil className="h-3.5 w-3.5" /> Edit Profile
            </Link>
            <Link
              href="/account/business"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-white px-5 py-2.5 text-xs font-bold text-[#071735] hover:border-[#075CCC]"
            >
              <Building2 className="h-3.5 w-3.5 text-[#075CCC]" /> Business Profile
            </Link>
          </div>
        </div>

        {/* 14-Card Hub Grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <Link key={c.title} href={c.href} className="lm-card lm-card-interactive p-5">
                <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${c.bg}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="font-display mt-3.5 text-base font-bold text-[#071735]">{c.title}</h2>
                <p className="mt-0.5 text-xs text-[#475569]">{c.sub}</p>
              </Link>
            );
          })}
        </div>

        {/* Logout Footer */}
        <div className="mt-8 flex justify-end">
          <button
            type="button"
            onClick={() => {
              logout();
              router.push("/");
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#FEECEC] px-5 py-2.5 text-xs font-bold text-[#B91C1C] hover:bg-[#FAD6D6]"
          >
            <LogOut className="h-4 w-4" /> Logout of Customer Portal
          </button>
        </div>
      </div>
    </AuthGuard>
  );
}

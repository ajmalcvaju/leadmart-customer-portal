"use client";

import React from "react";
import Link from "next/link";
import { ShoppingBag, Wrench, Truck, Heart, Calendar } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { Badge } from "@/components/ui/Badge";

export default function GuestExperiencePage() {
  const { openAuthModal } = usePortal();

  const actions = [
    { icon: ShoppingBag, title: "Checkout", desc: "Sign in to confirm delivery address and pay via Razorpay.", path: "/checkout", color: "text-[#075CCC]" },
    { icon: Wrench, title: "Service Requests", desc: "Sign in to track technician assignment & quotes.", path: "/services/requests", color: "text-[#FF7900]" },
    { icon: Truck, title: "My Orders", desc: "Sign in to inspect shipments and download GST invoices.", path: "/orders", color: "text-[#10A657]" },
    { icon: Heart, title: "Wishlist", desc: "Sign in to sync saved items & price-drop alerts.", path: "/account/wishlist", color: "text-[#DC2626]" },
    { icon: Calendar, title: "Appointments", desc: "Sign in to schedule or reschedule installer visits.", path: "/services/appointments", color: "text-[#0284C7]" },
  ];

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
      <div className="lm-card flex flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <Badge tone="warning">Browsing as Guest</Badge>
          <h1 className="font-display mt-2 text-3xl font-extrabold text-[#071735]">Guest Customer Experience</h1>
          <p className="mt-1 text-sm text-[#475569]">
            Guests can browse products, compare sellers, and build a cart freely. Sign in with OTP only when ready for protected actions.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/products" className="rounded-full bg-[#EBF4FF] px-5 py-2.5 text-sm font-bold text-[#075CCC]">
            Browse Catalog Freely
          </Link>
          <button
            type="button"
            onClick={() => openAuthModal("Sign in with OTP to access your orders, cart, and installations.", "/dashboard")}
            className="rounded-full bg-[#071735] px-5 py-2.5 text-sm font-bold text-white"
          >
            Sign In with OTP
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {actions.map((a) => {
          const Icon = a.icon;
          return (
            <button
              key={a.title}
              type="button"
              onClick={() => openAuthModal(a.desc, a.path)}
              className="lm-card lm-card-interactive p-5 text-left"
            >
              <Icon className={`h-6 w-6 ${a.color}`} />
              <h2 className="font-display mt-3 text-base font-bold text-[#071735]">{a.title}</h2>
              <p className="mt-1 text-xs text-[#475569]">{a.desc}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

import React from "react";
import Link from "next/link";
import { ShieldCheck, Wrench, Store } from "lucide-react";
import { ProductIllustration } from "@/components/brand/ProductIllustration";

export const metadata = {
  title: "About LeadMart360",
  description: "Learn how LeadMart360 connects Kerala households and businesses with genuine security hardware and certified installers.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
      <div className="lm-dark-band grid items-center gap-8 rounded-3xl p-8 text-white sm:p-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="inline-block rounded-full bg-[#075CCC]/40 px-3.5 py-1 text-xs font-bold text-sky-200">
            LeadMart360 Technologies
          </span>
          <h1 className="font-display mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
            Smarter Security.
            <br />
            Simpler Connections.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            LeadMart360 is a unified security and smart technology marketplace designed to connect homes and businesses with genuine hardware, verified sellers, and certified installation professionals in one seamless journey.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/products" className="rounded-full bg-[#0085FF] px-6 py-3 text-sm font-bold text-white hover:bg-[#075CCC]">
              Explore Products
            </Link>
            <Link href="/services/request" className="rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20">
              Request Installation
            </Link>
          </div>
        </div>
        <div className="flex justify-center lg:col-span-5">
          <div className="flex h-52 w-52 items-center justify-center rounded-full border border-sky-400/30 bg-white p-6 shadow-2xl">
            <ProductIllustration type="smart-home" />
          </div>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="font-display text-3xl font-extrabold text-[#071735]">One Connected Ecosystem</h2>
        <p className="mt-1 text-sm text-[#475569]">Coordinated experiences working together behind every customer order and installation.</p>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {[
            { icon: ShieldCheck, bg: "bg-[#EBF4FF] text-[#075CCC]", title: "Customer-First Experience", desc: "Compare verified hardware offers, track deliveries separately from installations, review transparent quotes, and manage warranties in one place." },
            { icon: Wrench, bg: "bg-[#E6F7EE] text-[#0A7B3F]", title: "Certified Installer Network", desc: "Regional technicians handle site surveys, structured cabling, NVR configuration, and digital sign-off with double-charge protection on pre-purchased hardware." },
            { icon: Store, bg: "bg-[#FFF1E5] text-[#B85000]", title: "Verified Seller Marketplace", desc: "Authorised technology sellers provide CCTV, access control, fire safety, and smart automation products with GST-compliant invoicing." },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="lm-card p-6">
                <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${c.bg}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display mt-4 text-lg font-extrabold text-[#071735]">{c.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{c.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-12">
        <div className="lm-card p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-display text-2xl font-extrabold text-[#071735]">How LeadMart360 Works</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {[
              { n: "01", title: "Select Hardware or Solution", desc: "Browse products or submit a 4-step service request for your home or site." },
              { n: "02", title: "Site Survey & Transparent Quote", desc: "Review itemized installation labour and cabling quotes before approving." },
              { n: "03", title: "Tracked Delivery & Setup", desc: "Follow hardware shipment and technician arrival on independent timelines." },
              { n: "04", title: "After-Sales & Warranty", desc: "Access invoices, warranty claims, and dedicated support anytime." },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl bg-[#F6F9FF] p-4">
                <p className="font-mono-id text-xs font-extrabold text-[#075CCC]">{s.n}</p>
                <p className="font-display mt-1 text-sm font-bold text-[#071735]">{s.title}</p>
                <p className="mt-1 text-xs text-[#475569]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lm-dark-band flex flex-col justify-between rounded-3xl p-8 text-white lg:col-span-5">
          <div>
            <span className="rounded-full bg-[#075CCC]/40 px-3 py-1 text-xs font-bold text-sky-200">Vision &amp; Mission</span>
            <h2 className="font-display mt-4 text-2xl font-extrabold">
              Making trusted security simple to buy, install, and maintain.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Our mission is to eliminate fragmented vendor coordination by bringing transparent pricing, verified hardware, and accountable installation under one roof.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-full bg-[#0085FF] px-5 py-2.5 text-xs font-bold text-white">
              Contact Our Team
            </Link>
            <Link href="/support" className="rounded-full border border-white/25 px-5 py-2.5 text-xs font-bold text-white">
              Help Centre
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

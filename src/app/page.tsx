"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowRight,
  ShoppingBag,
  Wrench,
  Activity,
  Headphones,
  ShieldCheck,
  FileText,
  Truck,
  Sparkles,
  Layers,
} from "lucide-react";
import { SOLUTION_CATEGORIES } from "@/lib/seed";
import { ProductIllustration } from "@/components/brand/ProductIllustration";
import { ProductCard } from "@/components/catalog/ProductCard";
import { Badge } from "@/components/ui/Badge";
import { ShowroomStage } from "@/components/motion/ShowroomStage";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { usePortal } from "@/context/PortalContext";
import { t } from "@/lib/i18n";
import { formatINR } from "@/lib/money";

const InstallationStory = dynamic(
  () => import("@/components/motion/InstallationStory").then((m) => m.InstallationStory),
  {
    loading: () => (
      <section className="lm-dark-band py-14 sm:py-16" aria-hidden="true">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="h-[460px] rounded-3xl bg-white/[0.04]" />
        </div>
      </section>
    ),
  }
);

const FEATURED_TABS = [
  { id: "featured", label: "Featured" },
  { id: "popular", label: "Popular" },
  { id: "new", label: "New Arrivals" },
  { id: "recent", label: "Recently Viewed" },
] as const;

export default function HomePage() {
  const {
    products,
    user,
    isAuthenticated,
    locale,
    recentlyViewedIds,
    quotations,
    orders,
    updateServiceDraft,
  } = usePortal();

  const [featuredTab, setFeaturedTab] = useState<(typeof FEATURED_TABS)[number]["id"]>("featured");
  const featuredTabIdx = FEATURED_TABS.findIndex((tb) => tb.id === featuredTab);

  const pendingQuote = quotations.find((q) => q.status === "Pending");
  const activeOrder = orders.find((o) => o.status === "Out for Delivery" || o.status === "Shipped");

  const displayedProducts = (() => {
    if (featuredTab === "popular") return [...products].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 4);
    if (featuredTab === "new") return [...products].reverse().slice(0, 4);
    if (featuredTab === "recent") {
      const rec = recentlyViewedIds
        .map((id) => products.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p));
      return rec.length > 0 ? rec.slice(0, 4) : products.slice(0, 4);
    }
    return products.slice(0, 4);
  })();

  return (
    <div>
      {/* Returning Customer Priority Action Strip */}
      {isAuthenticated && user && (pendingQuote || activeOrder) && (
        <section aria-label="Your next action" className="border-b border-[#DCE6F5] bg-[#EDF3FE]">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#075CCC] text-white">
                {pendingQuote ? <FileText className="h-4 w-4" /> : <Truck className="h-4 w-4" />}
              </span>
              <div className="text-sm">
                <span className="font-bold text-[#071735]">Welcome back, {user.fullName.split(" ")[0]}.</span>{" "}
                {pendingQuote ? (
                  <span className="text-[#334155]">
                    Quotation <strong className="font-mono-id">{pendingQuote.id}</strong> ({formatINR(pendingQuote.grandTotalPaise)}) is ready for your review.
                  </span>
                ) : (
                  <span className="text-[#334155]">
                    Order <strong className="font-mono-id">{activeOrder?.id}</strong> is {activeOrder?.status}.
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={pendingQuote ? "/services/quotations" : `/orders/${activeOrder?.id}/track`}
                className="lm-btn-press inline-flex items-center gap-1.5 rounded-full bg-[#071735] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#0B2A72]"
              >
                {pendingQuote ? "Review Quotation" : "Track Delivery"} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/dashboard"
                className="rounded-full border border-[#C5DEFF] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#075CCC] hover:bg-[#EBF4FF]"
              >
                Open Dashboard
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Asymmetric 55/45 Equipment Showroom Hero */}
      <section className="lm-hero-bg relative overflow-hidden border-b border-[#DCE6F5]">
        {/* Architectural grid & subtle studio light accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(7,92,204,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(7,92,204,0.045) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative mx-auto grid max-w-[1280px] items-center gap-8 px-4 py-7 sm:px-6 md:py-10 lg:grid-cols-12 lg:py-11">
          {/* Left Copy & Clear 3-Path CTAs (discoverable immediately at 360px and desktop) */}
          <div className="lg:col-span-6 xl:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C5DEFF] bg-white/90 px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#071735] shadow-xs backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#10A657]" aria-hidden="true" />
              <ShieldCheck className="h-4 w-4 text-[#FF7900]" />
              <span>{t(locale, "hero.badge")}</span>
            </div>

            <h1 className="font-display mt-4 text-[34px] font-extrabold leading-[1.06] tracking-tight text-[#071735] sm:text-[48px] lg:text-[54px]">
              {t(locale, "hero.titleLine1")}
              <span className="block bg-gradient-to-r from-[#071735] via-[#075CCC] to-[#0085FF] bg-clip-text text-transparent">
                {t(locale, "hero.titleLine2")}
              </span>
            </h1>

            <p className="mt-3.5 max-w-xl text-[15px] leading-relaxed text-[#475569] sm:text-[17px]">
              {t(locale, "hero.subtitle")}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/services/request"
                className="lm-buy inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 py-3 text-sm font-bold shadow-[0_12px_28px_-10px_rgba(7,92,204,0.55)]"
              >
                <Wrench className="h-4 w-4 text-[#FF7900]" />
                <span>{t(locale, "hero.ctaInstall")}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/products"
                className="lm-btn-press inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#C5DEFF] bg-white px-6 py-3 text-sm font-bold text-[#071735] shadow-xs hover:border-[#075CCC] hover:bg-[#EBF4FF]"
              >
                <ShoppingBag className="h-4 w-4 text-[#075CCC]" />
                <span>{t(locale, "hero.ctaShop")}</span>
              </Link>
            </div>

            {/* Explicit 3rd Path: Buy with installation + Already own equipment */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
              <Link
                href="/products?install=1"
                className="lm-btn-press inline-flex items-center gap-1.5 rounded-full border border-[#C5DEFF] bg-[#EBF4FF]/85 px-3.5 py-1.5 font-bold text-[#075CCC] hover:bg-[#DCEBFF]"
              >
                <Layers className="h-3.5 w-3.5 text-[#075CCC]" />
                <span>{t(locale, "hero.ctaBuyWithInstall")} →</span>
              </Link>
              <Link
                href="/services/request?mode=already-owned"
                onClick={() => updateServiceDraft({ equipmentOwnership: "already-owned", step: 1 })}
                className="lm-btn-press inline-flex items-center gap-1.5 rounded-full border border-[#FFD6B0] bg-[#FFF4EA] px-3.5 py-1.5 font-semibold text-[#B85000] hover:bg-[#FFE6CE]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#FF7900]" />
                <span>{t(locale, "hero.alreadyOwn")} →</span>
              </Link>
            </div>

            {/* Crisp Proof Metrics Strip */}
            <div className="mt-6 grid max-w-xl grid-cols-3 gap-2.5">
              {[
                { val: "14 Districts", sub: "Kerala Coverage", dot: "bg-[#10A657]" },
                { val: "GST Invoiced", sub: "Verified Sellers", dot: "bg-[#075CCC]" },
                { val: "8-Stage Live", sub: "Install Tracking", dot: "bg-[#FF7900]" },
              ].map((stat) => (
                <div
                  key={stat.val}
                  className="rounded-2xl border border-[#DCE6F5] bg-white/85 px-3 py-2.5 shadow-2xs backdrop-blur-sm"
                >
                  <p className="flex items-center gap-1.5 font-display text-xs font-extrabold text-[#071735] sm:text-sm">
                    <span className={`h-2 w-2 shrink-0 rounded-full ${stat.dot}`} aria-hidden="true" />
                    <span>{stat.val}</span>
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-[#475569]">{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive High-Contrast 3D Showroom Stage */}
          <div className="lg:col-span-6 xl:col-span-5">
            <ShowroomStage />
          </div>
        </div>
      </section>

      {/* 4 Quick Action Cards with purposeful per-icon micro-motion */}
      <ScrollReveal className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              num: "01",
              title: "Request Installation",
              desc: "Book a certified engineer for new or existing security gear.",
              cta: "Start 4-Step Request",
              href: "/services/request",
              icon: Wrench,
              iconMotion: "group-hover:rotate-12",
              tone: "bg-[#FFF1E5] text-[#B85000]",
              ctaColor: "text-[#B85000]",
            },
            {
              num: "02",
              title: "Shop Products",
              desc: "Compare verified sellers, warranties and GST-inclusive prices.",
              cta: "Browse Catalog",
              href: "/products",
              icon: ShoppingBag,
              iconMotion: "group-hover:-translate-y-0.5",
              tone: "bg-[#EBF4FF] text-[#075CCC]",
              ctaColor: "text-[#075CCC]",
            },
            {
              num: "03",
              title: "Track My Request",
              desc: "Follow courier deliveries and technician visits independently.",
              cta: "View Live Status",
              href: "/services/requests",
              icon: Activity,
              iconMotion: "group-hover:scale-110",
              tone: "bg-[#E6F7EE] text-[#0A7B3F]",
              ctaColor: "text-[#0A7B3F]",
            },
            {
              num: "04",
              title: "Get Support",
              desc: "Raise tickets, file warranty claims or manage returns.",
              cta: "Help Centre",
              href: "/support",
              icon: Headphones,
              iconMotion: "group-hover:scale-110",
              tone: "bg-[#E0F2FE] text-[#0369A1]",
              ctaColor: "text-[#071735]",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.num}
                href={card.href}
                className="group lm-card lm-card-interactive flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${card.tone}`}>
                      <Icon className={`h-5 w-5 transition-transform duration-200 ${card.iconMotion}`} />
                    </span>
                    <span className="font-mono-id rounded-full bg-[#F1F5F9] px-2.5 py-0.5 text-xs font-bold text-[#475569]">
                      {card.num}
                    </span>
                  </div>
                  <h2 className="font-display mt-4 text-lg font-bold text-[#071735]">{card.title}</h2>
                  <p className="mt-1 text-sm text-[#475569]">{card.desc}</p>
                </div>
                <span className={`mt-4 inline-flex items-center gap-1.5 text-sm font-bold ${card.ctaColor}`}>
                  {card.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </ScrollReveal>

      {/* 10 Core Security Domains (each card triggers its domain SVG micro-animation on hover/focus) */}
      <ScrollReveal className="lm-cv-auto mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge tone="info">
              <span className="h-2 w-2 rounded-full bg-[#075CCC]" /> {t(locale, "section.solutions")}
            </Badge>
            <h2 className="font-display mt-3 text-2xl font-extrabold text-[#071735] sm:text-4xl">
              {t(locale, "section.solutionsHeading")}
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#075CCC] hover:underline"
          >
            View All Solutions <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
          {SOLUTION_CATEGORIES.map((cat) => (
            <div
              key={cat.slug}
              className="group lm-card lm-card-interactive flex flex-col justify-between p-4"
            >
              <div>
                <Link
                  href={`/products?category=${cat.slug}`}
                  className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-[#E6EEF9] bg-gradient-to-b from-[#FFFFFF] to-[#EEF4FF] p-3 transition-colors group-hover:border-[#0085FF]/45"
                >
                  <div className="lm-art-lift h-24 w-28">
                    <ProductIllustration type={cat.illustrationType} className="h-full w-full" />
                  </div>
                </Link>
                <h3 className="font-display mt-3 flex items-start gap-1.5 text-[15px] font-bold leading-snug text-[#071735]">
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: cat.dotColor }}
                    aria-hidden="true"
                  />
                  <span>{locale === "ml" ? cat.nameMl : cat.name}</span>
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">{cat.shortDesc}</p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#EDF3FE] pt-2.5 text-xs font-bold">
                <Link href={`/products?category=${cat.slug}`} className="text-[#075CCC] hover:underline">
                  Shop
                </Link>
                <Link
                  href={`/services/request?category=${cat.slug}`}
                  className="inline-flex items-center gap-1 text-[#071735] hover:text-[#B85000]"
                >
                  Install <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>

      {/* Dark Navy Band: Animated Isometric Kerala Installation Storytelling Diagram */}
      <ScrollReveal className="lm-cv-auto my-10">
        <InstallationStory heading={t(locale, "section.journey")} />
      </ScrollReveal>

      {/* Featured Equipment Shelf */}
      <ScrollReveal className="lm-cv-auto mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#071735] sm:text-3xl">
              {t(locale, "section.featured")}
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Genuine security hardware from verified sellers with transparent GST-inclusive pricing in ₹.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter featured equipment"
            className="relative grid grid-cols-4 rounded-full border border-[#DCE6F5] bg-white p-1"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 top-1 left-1 w-[calc(25%-2px)] rounded-full bg-[#071735] transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateX(${featuredTabIdx * 100}%)` }}
            />
            {FEATURED_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={featuredTab === tab.id}
                onClick={() => setFeaturedTab(tab.id)}
                className={`relative z-10 min-h-[36px] rounded-full px-3 py-1.5 text-center text-xs font-semibold transition-colors ${
                  featuredTab === tab.id ? "text-white" : "text-[#475569] hover:text-[#071735]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div key={featuredTab} className="lm-page-enter mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </ScrollReveal>

      {/* Refined Navy-to-Blue Custom Setup CTA with narrow spectrum hairline */}
      <ScrollReveal className="lm-cv-auto mx-auto max-w-[1280px] px-4 pt-6 sm:px-6">
        <div className="lm-dark-band relative overflow-hidden rounded-3xl p-7 text-white sm:p-9">
          <div className="lm-spectrum-bar absolute left-0 right-0 top-0 h-[3px]" aria-hidden="true" />
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-[#FF7900]">
                <Wrench className="h-3.5 w-3.5" /> Site Survey &amp; Installation
              </span>
              <h2 className="font-display mt-3 text-2xl font-extrabold sm:text-3xl">
                Need a custom security setup for your home or office?
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
                Submit your requirement in 4 simple steps and get matched with verified installation professionals in your district.
              </p>
            </div>
            <Link
              href="/services/request"
              className="lm-buy inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
            >
              Submit Service Requirement <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}

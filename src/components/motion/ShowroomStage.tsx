"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Pause, Play, Sparkles, ShieldCheck } from "lucide-react";
import { attachShowroomDepth } from "@/components/motion/leadmart-depth";
import { ProductIllustration } from "@/components/brand/ProductIllustration";
import { usePortal } from "@/context/PortalContext";
import { t } from "@/lib/i18n";
import { formatINR } from "@/lib/money";
import type { CategorySlug } from "@/types/portal";

interface ShowroomScene {
  id: string;
  labelKey: string;
  shortTag: string;
  category: CategorySlug;
  productSlug: string;
  fallbackTitle: string;
  fallbackSpec: string;
  fallbackPricePaise: number;
  orbitAngle: number;
  accentHex: string;
  spotlightRgba: string;
}

const SCENES: ShowroomScene[] = [
  {
    id: "cameras",
    labelKey: "showroom.cameras",
    shortTag: "4K AI Vision",
    category: "cctv-surveillance",
    productSlug: "4k-ai-color-night-dome-camera",
    fallbackTitle: "4K AI ColorVu Dome Camera",
    fallbackSpec: "8MP 4K ColorVu • Built-in Mic • PoE • IP67",
    fallbackPricePaise: 649000,
    orbitAngle: 0,
    accentHex: "#0085FF",
    spotlightRgba: "rgba(0, 133, 255, 0.30)",
  },
  {
    id: "access",
    labelKey: "showroom.access",
    shortTag: "Face & Palm ID",
    category: "biometric-systems",
    productSlug: "face-palm-biometric-terminal",
    fallbackTitle: "Face & Palm Biometric Terminal",
    fallbackSpec: "0.3s Dual-IR • RFID • Attendance",
    fallbackPricePaise: 1490000,
    orbitAngle: 120,
    accentHex: "#FF7900",
    spotlightRgba: "rgba(255, 121, 0, 0.24)",
  },
  {
    id: "intercom",
    labelKey: "showroom.intercom",
    shortTag: "7\" HD Intercom",
    category: "video-door-phones",
    productSlug: "7-inch-wifi-video-door-phone",
    fallbackTitle: "7-Inch Wi-Fi Video Door Phone",
    fallbackSpec: "HD Touch • Mobile Unlock • Two-Way",
    fallbackPricePaise: 1120000,
    orbitAngle: 240,
    accentHex: "#10A657",
    spotlightRgba: "rgba(16, 166, 87, 0.26)",
  },
];

export function ShowroomStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [switching, setSwitching] = useState(false);
  const switchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { locale, products } = usePortal();

  useEffect(() => {
    const root = stageRef.current;
    if (!root) return;
    return attachShowroomDepth(root);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.dataset.lmMotion = paused ? "paused" : "running";
    return () => {
      delete document.documentElement.dataset.lmMotion;
    };
  }, [paused]);

  useEffect(() => {
    return () => {
      if (switchTimerRef.current) clearTimeout(switchTimerRef.current);
    };
  }, []);

  const selectScene = (nextIdx: number) => {
    if (nextIdx === activeIdx) return;
    setActiveIdx(nextIdx);
    setSwitching(true);
    if (switchTimerRef.current) clearTimeout(switchTimerRef.current);
    switchTimerRef.current = setTimeout(() => setSwitching(false), 460);
  };

  const handleKeyNav = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectScene((idx + 1) % SCENES.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectScene((idx - 1 + SCENES.length) % SCENES.length);
    }
  };

  const resolvedScenes = SCENES.map((scene) => {
    const prod =
      products.find((p) => p.slug === scene.productSlug) ??
      products.find((p) => p.category === scene.category);
    const minPrice = prod ? Math.min(...prod.offers.map((o) => o.pricePaise)) : scene.fallbackPricePaise;
    const sellerCount = prod ? new Set(prod.offers.map((o) => o.sellerId)).size : 2;
    return {
      ...scene,
      title: prod?.name ?? scene.fallbackTitle,
      spec: prod ? prod.shortSpecs.slice(0, 3).join(" • ") : scene.fallbackSpec,
      pricePaise: minPrice,
      slug: prod?.slug ?? scene.productSlug,
      sellerCount,
      sellerLabel: sellerCount === 1 ? "1 verified seller" : `${sellerCount} verified sellers`,
    };
  });

  const activeScene = resolvedScenes[activeIdx];
  const leftSatellite = resolvedScenes[(activeIdx + 2) % SCENES.length];
  const rightSatellite = resolvedScenes[(activeIdx + 1) % SCENES.length];

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      {/* Deep Obsidian-Navy Studio Chamber (High Contrast Apple/Stripe-Grade Showcase) */}
      <div className="overflow-hidden rounded-[28px] border border-[#0F2A5E] bg-[#061433] shadow-[0_32px_72px_-26px_rgba(7,23,53,0.48)]">
        {/* Signature 3px spectrum top edge */}
        <div className="lm-spectrum-bar h-[3px] w-full" aria-hidden="true" />

        {/* Stationary untransformed 3D pointer-depth decorative stage */}
        <div
          ref={stageRef}
          data-motion={paused ? "paused" : "running"}
          aria-hidden="true"
          className="lm-stage relative flex h-[290px] w-full items-center justify-center overflow-hidden sm:h-[340px]"
          style={{
            background: `radial-gradient(65% 58% at 50% 10%, ${activeScene.spotlightRgba} 0%, rgba(11,42,114,0.35) 52%, #050F26 100%)`,
          }}
        >
          {/* Subtle architectural blueprint dot grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage: "radial-gradient(rgba(148, 197, 255, 0.45) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Restrained warm rim light on opposite edge */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(38% 42% at 94% 22%, rgba(255,121,0,0.16) 0%, transparent 72%), radial-gradient(46% 36% at 50% 96%, rgba(0,133,255,0.22) 0%, transparent 72%)",
            }}
          />

          {/* Top studio badges */}
          <div className="pointer-events-none absolute left-4 right-4 top-3.5 z-30 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold text-sky-100 backdrop-blur-md">
              <Sparkles className="h-3 w-3 text-[#38BDF8]" />
              <span>360° Hardware Showroom</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-bold text-emerald-200 backdrop-blur-md">
              <ShieldCheck className="h-3 w-3 text-[#10A657]" />
              <span>Install Ready</span>
            </span>
          </div>

          {/* Rear Depth Plane: Glowing Orbital Ring + Active Angle Marker */}
          <div className="lm-orbit-plane pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="lm-orbit-inner h-[250px] w-[250px] sm:h-[296px] sm:w-[296px]">
              <svg
                viewBox="0 0 420 420"
                className="h-full w-full transition-transform duration-[480ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `rotate(${activeScene.orbitAngle}deg)` }}
                fill="none"
              >
                <circle
                  cx="210"
                  cy="210"
                  r="176"
                  stroke="#38BDF8"
                  strokeOpacity="0.22"
                  strokeWidth="1.4"
                  strokeDasharray="6 9"
                />
                <circle cx="210" cy="210" r="130" stroke="#60A5FA" strokeOpacity="0.16" strokeWidth="1" />
                {/* Active glowing beacon on orbit */}
                <circle cx="210" cy="34" r="6.5" fill={activeScene.accentHex} />
                <circle cx="210" cy="34" r="13" stroke={activeScene.accentHex} strokeOpacity="0.4" strokeWidth="1.6" />
                <circle cx="362" cy="298" r="4.5" fill="#FF7900" fillOpacity="0.85" />
                <circle cx="58" cy="298" r="4.5" fill="#10A657" fillOpacity="0.85" />
              </svg>
            </div>
          </div>

          {/* Grounding Studio Floor Shadow (narrows smoothly during scene change) */}
          <div
            className={`lm-shadow-plane pointer-events-none absolute bottom-14 h-6 rounded-full bg-black/60 blur-xl transition-all duration-[460ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:bottom-16 ${
              switching ? "w-28 opacity-65" : "w-44 opacity-100"
            }`}
          />

          {/* Centrepiece Hero Hardware Pedestal */}
          <div className="lm-camera-plane relative z-20 -mt-3 sm:-mt-6">
            <div className="lm-float-inner">
              <div
                key={`center-${activeScene.id}`}
                className="lm-page-enter relative flex h-[176px] w-[204px] items-center justify-center overflow-hidden rounded-[24px] border border-white/25 bg-gradient-to-b from-white via-[#F6FAFF] to-[#E5F0FF] p-3.5 shadow-[0_24px_52px_-14px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.2)] sm:h-[192px] sm:w-[222px] sm:p-4"
              >
                {/* Single narrow specular lens/screen glint on scene entry */}
                <div
                  key={`glint-${activeIdx}`}
                  className="lm-scene-glint pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent"
                />
                <div className="h-36 w-40 sm:h-40 sm:w-44">
                  <ProductIllustration type={activeScene.category} className="h-full w-full drop-shadow-md" />
                </div>
              </div>
            </div>
          </div>

          {/* Visible Supporting Satellites (anchored strictly inside visible chamber bounds) */}
          <div className="lm-satellite-plane pointer-events-none absolute inset-0 z-30 hidden sm:block">
            <div className="absolute bottom-3.5 left-3.5 flex items-center gap-2 rounded-2xl border border-white/15 bg-[#0A1E4A]/90 px-2.5 py-1.5 backdrop-blur-md shadow-lg">
              <div className="h-8 w-8 shrink-0 rounded-xl bg-white p-1">
                <ProductIllustration type={leftSatellite.category} className="h-full w-full" />
              </div>
              <div className="pr-1">
                <p className="text-[11px] font-bold text-white leading-tight">{t(locale, leftSatellite.labelKey)}</p>
                <p className="text-[10px] font-medium text-sky-300">{leftSatellite.shortTag}</p>
              </div>
            </div>

            <div className="absolute bottom-3.5 right-3.5 flex items-center gap-2 rounded-2xl border border-white/15 bg-[#0A1E4A]/90 px-2.5 py-1.5 backdrop-blur-md shadow-lg">
              <div className="h-8 w-8 shrink-0 rounded-xl bg-white p-1">
                <ProductIllustration type={rightSatellite.category} className="h-full w-full" />
              </div>
              <div className="pr-1">
                <p className="text-[11px] font-bold text-white leading-tight">{t(locale, rightSatellite.labelKey)}</p>
                <p className="text-[10px] font-medium text-emerald-300">{rightSatellite.shortTag}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Accessible Control Dock & Live Catalogue Metadata (strictly OUTSIDE aria-hidden stage) */}
        <div className="border-t border-[#DCE6F5] bg-white p-3.5 sm:p-4">
          {/* 3 Manual Scene Selector Buttons */}
          <div
            role="group"
            aria-label="Select equipment to inspect in showroom"
            className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#F1F6FF] p-1"
          >
            {resolvedScenes.map((scene, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={scene.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectScene(idx)}
                  onKeyDown={(e) => handleKeyNav(e, idx)}
                  className={`lm-btn-press min-h-[42px] rounded-lg px-2 py-1.5 text-center text-xs font-bold leading-tight transition-all ${
                    active
                      ? "bg-[#071735] text-white shadow-sm"
                      : "text-[#334155] hover:bg-white hover:text-[#071735]"
                  }`}
                >
                  {t(locale, scene.labelKey)}
                </button>
              );
            })}
          </div>

          {/* Synchronised Real Catalogue Metadata Row */}
          <div className="mt-3 flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-sm font-extrabold text-[#071735]">
                {activeScene.title}
              </p>
              <p className="truncate text-xs text-[#475569]">{activeScene.spec}</p>
            </div>
            <div className="shrink-0 text-right">
              <p className="font-mono-id text-base font-extrabold text-[#075CCC]">
                {formatINR(activeScene.pricePaise)}
              </p>
              <p className="text-[11px] font-semibold text-[#0A7B3F]">{activeScene.sellerLabel}</p>
            </div>
          </div>

          {/* Action Links + Global Pause/Resume Motion Toggle */}
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#EDF3FE] pt-2.5">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
              <Link
                href={`/products?category=${activeScene.category}`}
                className="inline-flex items-center gap-1 text-[#075CCC] hover:underline"
              >
                <span>{t(locale, "showroom.exploreCategory")}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={`/products/${activeScene.slug}`}
                className="text-[#475569] hover:text-[#071735] hover:underline"
              >
                {t(locale, "showroom.inspectProduct")}
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              className="lm-pause lm-btn-press inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-[#F6F9FF] px-3 text-xs font-semibold text-[#071735] hover:border-[#075CCC]"
            >
              {paused ? <Play className="h-3.5 w-3.5 text-[#075CCC]" /> : <Pause className="h-3.5 w-3.5 text-[#475569]" />}
              <span>{paused ? t(locale, "motion.resume") : t(locale, "motion.pause")}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

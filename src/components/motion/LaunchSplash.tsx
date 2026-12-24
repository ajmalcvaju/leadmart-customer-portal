"use client";

import React, { useEffect, useState } from "react";

const SESSION_KEY = "lm360_launch_splash_seen";

export function LaunchSplash() {
  const [phase, setPhase] = useState<"hidden" | "emblem" | "reveal" | "exit">("hidden");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") return;
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage restrictions
    }

    setPhase("emblem");

    const t1 = window.setTimeout(() => setPhase("reveal"), 300);
    const t2 = window.setTimeout(() => setPhase("exit"), 780);
    const t3 = window.setTimeout(() => setPhase("hidden"), 1020);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  if (phase === "hidden") return null;

  const isReveal = phase === "reveal" || phase === "exit";

  return (
    <div
      role="status"
      aria-label="Launching LeadMart360 Customer Portal"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-white via-[#F9FBFF] to-[#EDF3FE] transition-opacity duration-400 ease-out ${
        phase === "exit" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Signature 3px LeadMart360 spectrum top hairline */}
      <div className="lm-spectrum-bar absolute inset-x-0 top-0 h-[3px]" aria-hidden="true" />

      {/* Subtle ambient showroom glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(0,133,255,0.14)_0%,rgba(255,121,0,0.08)_48%,transparent_72%)] blur-2xl"
      />

      {/* Skip button for accessibility */}
      <button
        type="button"
        onClick={() => setPhase("hidden")}
        className="absolute right-5 top-5 rounded-full border border-[#DCE6F5] bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#475569] backdrop-blur-sm hover:border-[#075CCC] hover:text-[#071735]"
      >
        Skip
      </button>

      {/* Center Stage: Uploaded 3D Orange Emblem -> Full Official Logo */}
      <div className="relative flex flex-col items-center px-6">
        <div className="relative flex h-32 w-72 items-center justify-center sm:h-36 sm:w-80">
          {/* Phase 1: Uploaded 3D orange bar emblem */}
          <img
            src="/brand/launch-emblem.png"
            alt=""
            aria-hidden="true"
            className={`absolute h-28 w-auto object-contain transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-32 ${
              isReveal
                ? "scale-90 -translate-x-10 opacity-0"
                : "scale-100 translate-x-0 opacity-100 lm-splash-rise"
            }`}
          />

          {/* Phase 2: Full LeadMart360 Technologies official logo */}
          <img
            src="/brand/leadmart360-logo.png"
            alt="LeadMart360 Technologies"
            className={`h-14 w-auto object-contain transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-16 ${
              isReveal
                ? "scale-100 translate-y-0 opacity-100"
                : "scale-95 translate-y-2 opacity-0"
            }`}
          />
        </div>

        <p
          className={`mt-2 text-xs font-semibold tracking-[0.16em] text-[#475569] uppercase transition-all duration-500 ${
            isReveal ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          }`}
        >
          Security &amp; Smart Tech Marketplace
        </p>

        {/* Sleek spectrum loading bar */}
        <div
          aria-hidden="true"
          className="mt-6 h-1 w-48 overflow-hidden rounded-full bg-[#DCE6F5]"
        >
          <div className="lm-splash-bar h-full w-full rounded-full bg-gradient-to-r from-[#FF7900] via-[#075CCC] to-[#10A657]" />
        </div>
      </div>
    </div>
  );
}

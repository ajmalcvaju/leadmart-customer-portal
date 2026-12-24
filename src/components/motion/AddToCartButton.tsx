"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ShoppingCart } from "lucide-react";

function launchCartFlight(originEl: HTMLElement | null) {
  if (typeof window === "undefined" || !originEl) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (document.documentElement.dataset.lmMotion === "paused") return;

  const target = document.querySelector<HTMLElement>("[data-lm-cart-target]");
  if (!target) return;

  const from = originEl.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  if (to.width === 0 && to.height === 0) return;

  const startX = from.left + from.width / 2;
  const startY = from.top + from.height / 2;
  const endX = to.left + to.width / 2;
  const endY = to.top + to.height / 2;

  const flyer = document.createElement("div");
  flyer.setAttribute("aria-hidden", "true");
  flyer.style.cssText = [
    "position:fixed",
    `left:${startX - 9}px`,
    `top:${startY - 9}px`,
    "width:18px",
    "height:18px",
    "border-radius:9999px",
    "background:linear-gradient(135deg,#075CCC,#0085FF)",
    "box-shadow:0 6px 18px rgba(7,92,204,0.45)",
    "pointer-events:none",
    "z-index:9999",
    "will-change:transform,opacity",
  ].join(";");
  document.body.appendChild(flyer);

  const dx = endX - startX;
  const dy = endY - startY;

  const anim = flyer.animate(
    [
      { transform: "translate3d(0,0,0) scale(1)", opacity: 0.95 },
      { transform: `translate3d(${dx * 0.5}px,${Math.min(dy * 0.5 - 38, -28)}px,0) scale(0.85)`, opacity: 0.9, offset: 0.55 },
      { transform: `translate3d(${dx}px,${dy}px,0) scale(0.35)`, opacity: 0.2 },
    ],
    { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
  );

  const cleanup = () => {
    flyer.remove();
    window.dispatchEvent(new CustomEvent("lm360:cart-added"));
  };
  anim.onfinish = cleanup;
  anim.oncancel = () => flyer.remove();
}

export function AddToCartButton({
  onAdd,
  disabled = false,
  label = "Add",
  confirmedLabel = "Added",
  className = "",
}: {
  onAdd: () => void;
  disabled?: boolean;
  label?: string;
  confirmedLabel?: string;
  className?: string;
}) {
  const [state, setState] = useState<"idle" | "confirmed">("idle");
  const btnRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = () => {
    if (disabled) return;
    onAdd();
    launchCartFlight(btnRef.current);
    setState("confirmed");
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setState("idle"), 1100);
  };

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={handleClick}
      disabled={disabled}
      className={`lm-btn-press inline-flex items-center justify-center gap-1.5 rounded-full font-semibold transition-colors disabled:opacity-40 ${
        state === "confirmed"
          ? "bg-[#0A7B3F] text-white"
          : "bg-[#071735] text-white hover:bg-[#0B2A72]"
      } ${className}`}
    >
      {state === "confirmed" ? (
        <>
          <Check className="h-3.5 w-3.5" />
          <span>{confirmedLabel}</span>
        </>
      ) : (
        <>
          <ShoppingCart className="h-3.5 w-3.5" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

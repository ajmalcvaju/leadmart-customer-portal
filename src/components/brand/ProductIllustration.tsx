"use client";

import React, { useId } from "react";
import type { CategorySlug } from "@/types/portal";

interface ProductIllustrationProps {
  type: CategorySlug;
  className?: string;
}

/**
 * Precision equipment showroom SVG illustrations for all 10 LeadMart360 domains.
 * - Uses React useId() for deterministic, collision-free gradient & clip IDs across multiple instances.
 * - Each domain includes one targeted animated SVG group triggered by parent .group hover/focus.
 * - Completely static and fully legible when prefers-reduced-motion is enabled.
 */
export function ProductIllustration({ type, className = "w-full h-full" }: ProductIllustrationProps) {
  const uid = useId().replace(/:/g, "");

  switch (type) {
    case "cctv-surveillance":
      return (
        <svg viewBox="0 0 240 200" fill="none" className={className} role="img" aria-label="4K AI Dome CCTV Camera">
          <defs>
            <linearGradient id={`${uid}-body`} x1="60" y1="30" x2="180" y2="165" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="60%" stopColor="#EDF3FE" />
              <stop offset="100%" stopColor="#C8D6EA" />
            </linearGradient>
            <radialGradient id={`${uid}-lens`} cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor="#1D4ED8" />
              <stop offset="48%" stopColor="#071735" />
              <stop offset="100%" stopColor="#020617" />
            </radialGradient>
            <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#071735" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#071735" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Base contact shadow */}
          <ellipse cx="120" cy="178" rx="66" ry="11" fill={`url(#${uid}-shadow)`} />
          {/* Mounting collar & chamfered rim highlight */}
          <rect x="62" y="30" width="116" height="26" rx="13" fill={`url(#${uid}-body)`} stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M74 33H166" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.95" />
          <circle cx="76" cy="43" r="2.2" fill="#94A3B8" />
          <circle cx="164" cy="43" r="2.2" fill="#94A3B8" />
          <rect x="74" y="52" width="92" height="14" rx="4" fill="#DCE6F5" />
          {/* Outer turret housing with chamfered side seam */}
          <path
            d="M62 66C62 62 178 62 178 66V102C178 136 152 162 120 162C88 162 62 136 62 102V66Z"
            fill={`url(#${uid}-body)`}
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
          <path d="M68 72V101C68 128 89 152 115 156" stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.7" strokeLinecap="round" />
          {/* Gimbal sphere & precision machined bezel */}
          <circle cx="120" cy="112" r="44" fill="#071022" stroke="#1E293B" strokeWidth="2" />
          <circle cx="120" cy="112" r="37" fill="#131F36" stroke="#334155" strokeWidth="1.5" />
          <circle cx="120" cy="112" r="32" stroke="#475569" strokeWidth="0.9" strokeOpacity="0.55" />
          {/* Concentric optical lens rings */}
          <g className="svg-cctv-ring">
            <circle cx="120" cy="112" r="28" stroke="#0085FF" strokeWidth="1.1" strokeOpacity="0.45" strokeDasharray="4 4" />
            <circle cx="120" cy="112" r="22" fill={`url(#${uid}-lens)`} stroke="#0085FF" strokeWidth="1.9" strokeOpacity="0.82" />
            <circle cx="120" cy="112" r="15" stroke="#38BDF8" strokeOpacity="0.3" strokeWidth="1" />
            <circle cx="120" cy="112" r="10.5" fill="#020617" stroke="#38BDF8" strokeOpacity="0.55" strokeWidth="1.1" />
          </g>
          {/* Bright multi-coated glass catchlight + optical reflection */}
          <g className="svg-cctv-glint">
            <path d="M107 104C110 99 116 97 121 98" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.65" />
            <circle cx="113" cy="105" r="4.2" fill="#FFFFFF" fillOpacity="0.9" />
            <circle cx="128" cy="119" r="2.6" fill="#38BDF8" fillOpacity="0.85" />
          </g>
          {/* Status & IR LEDs */}
          <circle cx="95" cy="100" r="2.8" fill="#EF4444" fillOpacity="0.85" />
          <circle cx="145" cy="100" r="2.8" fill="#10A657" />
          <circle cx="120" cy="82" r="2.2" fill="#94A3B8" />
        </svg>
      );

    case "access-control":
      return (
        <svg viewBox="0 0 240 200" fill="none" className={className} role="img" aria-label="Biometric Smart Mortise Door Lock">
          <defs>
            <linearGradient id={`${uid}-metal`} x1="85" y1="22" x2="155" y2="178" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="50%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
          </defs>
          <ellipse cx="122" cy="182" rx="48" ry="9" fill="#071735" fillOpacity="0.16" />
          <rect x="88" y="22" width="52" height="154" rx="12" fill={`url(#${uid}-metal)`} stroke="#334155" strokeWidth="1.5" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <circle key={`${r}-${c}`} cx={102 + c * 12} cy={42 + r * 12} r="2" fill="#E2E8F0" fillOpacity="0.8" />
            ))
          )}
          {/* Reader scan bar travelling down sensor */}
          <rect
            x="94"
            y="36"
            width="40"
            height="3"
            rx="1.5"
            fill="#0085FF"
            fillOpacity="0.85"
            className="svg-access-scan"
          />
          <circle cx="114" cy="88" r="9" fill="#071735" stroke="#0085FF" strokeWidth="1.8" />
          <circle cx="114" cy="88" r="4.5" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="3 2" />
          <rect x="104" y="108" width="76" height="16" rx="8" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
          <circle cx="114" cy="116" r="10" fill="#0F172A" stroke="#64748B" strokeWidth="1.5" />
          <rect x="104" y="152" width="20" height="4" rx="2" fill="#10A657" />
        </svg>
      );

    case "biometric-systems":
      return (
        <svg viewBox="0 0 240 200" fill="none" className={className} role="img" aria-label="Facial Recognition Biometric Terminal">
          <ellipse cx="120" cy="182" rx="54" ry="9" fill="#071735" fillOpacity="0.16" />
          <rect x="86" y="168" width="68" height="10" rx="5" fill="#94A3B8" />
          <rect x="114" y="132" width="12" height="38" fill="#64748B" />
          <rect x="82" y="24" width="76" height="118" rx="14" fill="#0F172A" stroke="#334155" strokeWidth="2" />
          <rect x="90" y="34" width="60" height="72" rx="8" fill="#0B2A72" />
          <circle cx="120" cy="64" r="16" stroke="#38BDF8" strokeWidth="1.8" strokeDasharray="6 4" className="svg-bio-ridge" />
          <circle cx="120" cy="61" r="6" fill="#E0F2FE" />
          <path d="M108 82C111 76 129 76 132 82" stroke="#E0F2FE" strokeWidth="2" strokeLinecap="round" />
          <rect x="102" y="92" width="36" height="7" rx="3.5" fill="#10A657" />
          {/* Fingerprint pad with drawing ridges */}
          <rect x="108" y="114" width="24" height="18" rx="5" fill="#1E293B" stroke="#0085FF" strokeWidth="1.4" />
          <path d="M115 123C115 120 125 120 125 123M117 126C117 124 123 124 123 126" stroke="#38BDF8" strokeWidth="1.3" strokeLinecap="round" className="svg-bio-ridge" />
        </svg>
      );

    case "video-door-phones":
      return (
        <svg viewBox="0 0 240 200" fill="none" className={className} role="img" aria-label="7-Inch Wi-Fi Video Door Phone">
          <ellipse cx="120" cy="176" rx="76" ry="10" fill="#071735" fillOpacity="0.14" />
          <rect x="36" y="46" width="116" height="92" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="44" y="54" width="100" height="64" rx="6" fill="#0B2A72" />
          <circle cx="94" cy="78" r="11" fill="#38BDF8" fillOpacity="0.85" />
          <path d="M74 108C78 96 110 96 114 108" fill="#38BDF8" fillOpacity="0.5" />
          <circle cx="72" cy="128" r="4" fill="#10A657" />
          <circle cx="94" cy="128" r="4" fill="#075CCC" />
          <circle cx="116" cy="128" r="4" fill="#EF4444" />
          <rect x="164" y="58" width="42" height="86" rx="10" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
          {/* Chamfered rim + speaker cutouts */}
          <path d="M168 62V140" stroke="#94A3B8" strokeWidth="1" strokeOpacity="0.45" strokeLinecap="round" />
          <circle cx="185" cy="80" r="10" fill="#020617" stroke="#0085FF" strokeWidth="1.6" />
          <circle cx="185" cy="80" r="4.2" fill="#38BDF8" />
          <circle cx="182.5" cy="77.5" r="1.4" fill="#FFFFFF" fillOpacity="0.9" />
          {/* Speaker perforation grille */}
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={176 + i * 6} cy="100" r="1.4" fill="#64748B" />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <circle key={`b-${i}`} cx={176 + i * 6} cy="105" r="1.4" fill="#64748B" />
          ))}
          {/* Expanding bell ring around doorbell button */}
          <circle cx="185" cy="124" r="11" stroke="#0085FF" strokeWidth="1.5" strokeOpacity="0.5" className="svg-vdp-ring" />
          <circle cx="185" cy="124" r="7" fill="#075CCC" stroke="#93C5FD" strokeWidth="1.5" />
        </svg>
      );

    case "networking-wifi":
      return (
        <svg viewBox="0 0 240 200" fill="none" className={className} role="img" aria-label="PoE+ Network Switch and Wi-Fi 6E Mesh">
          <ellipse cx="120" cy="172" rx="82" ry="10" fill="#071735" fillOpacity="0.15" />
          <rect x="32" y="102" width="176" height="44" rx="8" fill="#0B2A72" stroke="#1E3A8A" strokeWidth="1.5" />
          <rect x="44" y="114" width="110" height="20" rx="4" fill="#071735" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <g key={i}>
              <rect x={50 + i * 12.5} y="119" width="8" height="10" rx="1.5" fill="#1E293B" stroke="#64748B" strokeWidth="0.8" />
              <circle cx={54 + i * 12.5} cy="116.5" r="1.4" fill={i % 2 === 0 ? "#10A657" : "#0085FF"} />
            </g>
          ))}
          <circle cx="174" cy="124" r="3" fill="#10A657" />
          <circle cx="186" cy="124" r="3" fill="#FF7900" />
          <rect x="86" y="40" width="68" height="50" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          {/* Signal arcs lighting from centre outward */}
          <path d="M112 73C116.5 68.5 123.5 68.5 128 73" stroke="#0085FF" strokeWidth="2.5" strokeLinecap="round" className="svg-wifi-arc-1" />
          <path d="M106 66C114 58 126 58 134 66" stroke="#075CCC" strokeWidth="2.5" strokeLinecap="round" className="svg-wifi-arc-2" />
          <circle cx="120" cy="79" r="2.8" fill="#10A657" />
        </svg>
      );

    case "fire-alarm-systems":
      return (
        <svg viewBox="0 0 240 200" fill="none" className={className} role="img" aria-label="Addressable Fire and Smoke Alarm Kit">
          <ellipse cx="120" cy="172" rx="72" ry="10" fill="#071735" fillOpacity="0.14" />
          {/* Soft sensor halo expanding once */}
          <circle cx="88" cy="108" r="46" stroke="#FF7900" strokeWidth="2" strokeOpacity="0.35" className="svg-fire-halo" />
          <circle cx="88" cy="108" r="42" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="88" cy="108" r="28" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="6 4" />
          <circle cx="88" cy="108" r="10" fill="#E2E8F0" />
          <circle cx="108" cy="90" r="3.5" fill="#EF4444" />
          <rect x="138" y="54" width="68" height="86" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="148" y="66" width="48" height="24" rx="4" fill="#071735" />
          <rect x="154" y="74" width="28" height="4" rx="2" fill="#10A657" />
          <circle cx="156" cy="106" r="4" fill="#EF4444" />
          <circle cx="172" cy="106" r="4" fill="#FF7900" />
          <circle cx="188" cy="106" r="4" fill="#10A657" />
          <rect x="150" y="120" width="44" height="8" rx="4" fill="#E2E8F0" />
        </svg>
      );

    case "public-address":
      return (
        <svg viewBox="0 0 240 200" fill="none" className={className} role="img" aria-label="Multi-Zone Public Address System">
          <ellipse cx="120" cy="172" rx="74" ry="10" fill="#071735" fillOpacity="0.14" />
          <rect x="44" y="42" width="38" height="106" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="52" y="54" width="22" height="82" rx="4" fill="#E2E8F0" />
          {/* Two fine acoustic sound waves leaving the speaker */}
          <path d="M90 68C96 78 96 92 90 102" stroke="#075CCC" strokeWidth="2" strokeLinecap="round" className="svg-pa-wave-1" />
          <path d="M98 60C107 75 107 95 98 110" stroke="#0085FF" strokeWidth="1.8" strokeOpacity="0.7" strokeLinecap="round" className="svg-pa-wave-2" />
          <rect x="108" y="96" width="94" height="52" rx="8" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
          <circle cx="130" cy="122" r="10" fill="#1E293B" stroke="#0085FF" strokeWidth="1.5" />
          <circle cx="160" cy="122" r="7" fill="#1E293B" stroke="#64748B" strokeWidth="1.5" />
          <rect x="178" y="114" width="16" height="4" rx="2" fill="#10A657" />
          <rect x="178" y="124" width="12" height="4" rx="2" fill="#FF7900" />
        </svg>
      );

    case "audio-visual":
      return (
        <svg viewBox="0 0 240 200" fill="none" className={className} role="img" aria-label="4K Conference Bar Audio Visual System">
          <defs>
            <clipPath id={`${uid}-bar`}>
              <rect x="34" y="98" width="172" height="36" rx="18" />
            </clipPath>
          </defs>
          <ellipse cx="120" cy="172" rx="78" ry="10" fill="#071735" fillOpacity="0.15" />
          <rect x="34" y="98" width="172" height="36" rx="18" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
          {/* Diagonal reflection travelling across the bar */}
          <g clipPath={`url(#${uid}-bar)`}>
            <polygon points="60,96 86,96 70,136 44,136" fill="#38BDF8" fillOpacity="0.32" className="svg-av-sheen" />
          </g>
          <rect x="100" y="64" width="40" height="34" rx="10" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
          <circle cx="120" cy="81" r="11" fill="#020617" stroke="#0085FF" strokeWidth="1.8" />
          <circle cx="120" cy="81" r="4.5" fill="#38BDF8" />
          <rect x="52" y="111" width="42" height="10" rx="5" fill="#1E293B" />
          <rect x="146" y="111" width="42" height="10" rx="5" fill="#1E293B" />
          <circle cx="120" cy="116" r="3" fill="#10A657" />
        </svg>
      );

    case "smart-home":
      return (
        <svg viewBox="0 0 240 200" fill="none" className={className} role="img" aria-label="Matter Smart Home Automation Hub">
          <ellipse cx="120" cy="174" rx="70" ry="10" fill="#071735" fillOpacity="0.14" />
          <rect x="46" y="42" width="148" height="106" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="58" y="54" width="124" height="82" rx="10" fill="#0B2A72" />
          {/* Three room nodes lighting up in sequence */}
          <rect x="68" y="64" width="48" height="28" rx="6" fill="#075CCC" className="svg-home-node-1" />
          <rect x="122" y="64" width="50" height="28" rx="6" fill="#1E3A8A" className="svg-home-node-2" />
          <rect x="68" y="98" width="32" height="28" rx="6" fill="#10A657" fillOpacity="0.9" className="svg-home-node-3" />
          <rect x="106" y="98" width="66" height="28" rx="6" fill="#1E3A8A" />
          <circle cx="80" cy="78" r="5" fill="#FFFFFF" />
          <circle cx="147" cy="78" r="5" fill="#FF7900" />
        </svg>
      );

    case "solar-cctv":
      return (
        <svg viewBox="0 0 240 200" fill="none" className={className} role="img" aria-label="4G Off-Grid Solar PTZ Camera">
          <defs>
            <clipPath id={`${uid}-panel`}>
              <path d="M68 28L166 20L176 58L78 66L68 28Z" />
            </clipPath>
          </defs>
          <ellipse cx="120" cy="180" rx="62" ry="10" fill="#071735" fillOpacity="0.16" />
          <path d="M68 28L166 20L176 58L78 66L68 28Z" fill="#0B2A72" stroke="#38BDF8" strokeWidth="1.5" />
          {/* Highlight crossing solar cells */}
          <g clipPath={`url(#${uid}-panel)`}>
            <polygon points="80,18 106,18 96,68 70,68" fill="#38BDF8" fillOpacity="0.45" className="svg-solar-sweep" />
          </g>
          <line x1="94" y1="26" x2="104" y2="64" stroke="#38BDF8" strokeOpacity="0.45" />
          <line x1="122" y1="24" x2="132" y2="62" stroke="#38BDF8" strokeOpacity="0.45" />
          <line x1="150" y1="22" x2="160" y2="60" stroke="#38BDF8" strokeOpacity="0.45" />
          <line x1="73" y1="47" x2="171" y2="39" stroke="#38BDF8" strokeOpacity="0.45" />
          <rect x="115" y="62" width="10" height="24" fill="#94A3B8" />
          <rect x="76" y="72" width="5" height="38" rx="2.5" fill="#CBD5E1" />
          <rect x="159" y="72" width="5" height="38" rx="2.5" fill="#CBD5E1" />
          <rect x="86" y="84" width="68" height="34" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="120" cy="134" r="30" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="120" cy="136" r="18" fill="#0F172A" />
          <circle cx="120" cy="136" r="9" fill="#075CCC" />
          <circle cx="117" cy="133" r="3" fill="#FFFFFF" fillOpacity="0.85" />
        </svg>
      );
  }
}

import React from "react";

export function LeadMartLogo({
  compact = false,
  dark = false,
  iconOnly = false,
}: {
  compact?: boolean;
  dark?: boolean;
  iconOnly?: boolean;
}) {
  if (iconOnly) {
    return ( 
      <span className="inline-flex items-center select-none">
        <img
          src="/brand/leadmart360-icon.png"
          alt="LeadMart360 Technologies"
          width={compact ? 32 : 40}
          height={compact ? 32 : 40}
          decoding="async"
          className={`${compact ? "h-8 w-8" : "h-10 w-10"} shrink-0 object-contain`}
        />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center select-none ${
        dark ? "rounded-2xl bg-white px-3.5 py-2 shadow-sm" : ""
      }`}
    >
      <img
        src="/brand/leadmart360-logo.png"
        alt="LeadMart360 Technologies"
        width={compact ? 132 : 168}
        height={compact ? 35 : 45}
        decoding="async"
        fetchPriority="high"
        className={`${compact ? "h-8 sm:h-9" : "h-9 sm:h-10"} w-auto shrink-0 object-contain`}
      />
    </span>
  );
}

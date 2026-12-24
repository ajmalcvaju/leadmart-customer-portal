import React from "react";

export type BadgeTone = "confirmed" | "install" | "info" | "neutral" | "danger" | "warning" | "dark";

const TONE_CLASSES: Record<BadgeTone, string> = {
  confirmed: "bg-[#E6F7EE] text-[#0A7B3F] border-[#BCEAD0]",
  install: "bg-[#FFF1E5] text-[#B85000] border-[#FFD5B0]",
  info: "bg-[#EBF4FF] text-[#075CCC] border-[#C5DEFF]",
  neutral: "bg-[#F1F5F9] text-[#334155] border-[#DCE6F5]",
  danger: "bg-[#FEECEC] text-[#B91C1C] border-[#FAC7C7]",
  warning: "bg-[#FEF7E6] text-[#9A5B00] border-[#FDE2A7]",
  dark: "bg-[#071735] text-white border-[#071735]",
};

export function Badge({
  children,
  tone = "neutral",
  className = "",
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold leading-5 ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

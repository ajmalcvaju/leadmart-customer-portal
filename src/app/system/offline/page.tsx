"use client";

import React from "react";
import Link from "next/link";
import { WifiOff } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

export default function OfflinePage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl items-center px-4 py-12 sm:px-6">
      <div className="lm-card grid w-full items-center gap-8 p-8 sm:p-10 md:grid-cols-12">
        <div className="flex justify-center md:col-span-5">
          <div className="flex h-40 w-40 items-center justify-center rounded-full bg-[#EBF4FF] text-[#075CCC]">
            <WifiOff className="h-16 w-16" />
          </div>
        </div>
        <div className="md:col-span-7">
          <Badge tone="install">Connection Interrupted</Badge>
          <h1 className="font-display mt-3 text-3xl font-extrabold text-[#071735]">You appear to be offline.</h1>
          <p className="mt-2 text-sm text-[#475569]">
            Check your Wi-Fi or mobile data connection. Any unfinished form details or cart selections saved locally remain preserved until you reconnect.
          </p>

          <div className="mt-4 rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-4 text-xs text-[#334155]">
            <p className="font-bold text-[#071735]">Recovery Checklist</p>
            <ul className="mt-1.5 list-disc space-y-1 pl-4">
              <li>Verify Wi-Fi or 4G/5G signal is active.</li>
              <li>Disable VPN or proxy if requests are timing out.</li>
              <li>Click Retry Connection below to resume where you left off.</li>
            </ul>
          </div>

          <div className="mt-3 flex items-center justify-between rounded-full bg-[#E6F7EE] px-4 py-2 text-xs font-bold text-[#0A7B3F]">
            <span>Local session draft preserved safely in your browser.</span>
            <Link href="/services/request" className="underline">Resume Form →</Link>
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-full bg-[#071735] px-5 py-2.5 text-xs font-bold text-white"
            >
              Retry Connection
            </button>
            <Link href="/" className="rounded-full bg-[#EBF4FF] px-5 py-2.5 text-xs font-bold text-[#075CCC]">
              Back to Homepage
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

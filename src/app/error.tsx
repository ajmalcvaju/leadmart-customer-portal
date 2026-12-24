"use client";

import React from "react";
import Link from "next/link";
import { ServerCrash } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

export default function GlobalErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl items-center px-4 py-12 sm:px-6">
      <div className="lm-card grid w-full items-center gap-8 p-8 sm:p-10 md:grid-cols-12">
        <div className="flex justify-center md:col-span-5">
          <div className="flex h-44 w-44 items-center justify-center rounded-3xl bg-[#071735] text-[#EF4444] shadow-xl">
            <ServerCrash className="h-20 w-20" />
          </div>
        </div>
        <div className="md:col-span-7">
          <Badge tone="danger" className="font-mono-id">HTTP 500 • TEMPORARY SERVER ERROR</Badge>
          <h1 className="font-display mt-3 text-3xl font-extrabold text-[#071735]">
            Something went wrong on our end.
          </h1>
          <p className="mt-2 text-sm text-[#475569]">
            Our servers encountered an unexpected interruption while processing your request. No payment was charged and your cart or form progress is safe.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button type="button" onClick={reset} className="rounded-full bg-[#071735] px-5 py-2.5 text-xs font-bold text-white">
              Try Again
            </button>
            <Link href="/" className="rounded-full bg-[#EBF4FF] px-5 py-2.5 text-xs font-bold text-[#075CCC]">
              Return to Homepage
            </Link>
            <Link href="/support" className="rounded-full border border-[#DCE6F5] bg-white px-5 py-2.5 text-xs font-bold text-[#071735]">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

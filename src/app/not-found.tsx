import React from "react";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl items-center px-4 py-12 sm:px-6">
      <div className="lm-card grid w-full items-center gap-8 p-8 sm:p-10 md:grid-cols-12">
        <div className="flex justify-center md:col-span-5">
          <div className="flex h-44 w-44 items-center justify-center rounded-full bg-[#071735] text-sky-400 shadow-xl">
            <ShieldAlert className="h-20 w-20" />
          </div>
        </div>
        <div className="md:col-span-7">
          <Badge tone="install" className="font-mono-id">HTTP 404 • ZONE NOT FOUND</Badge>
          <p className="font-display mt-3 text-5xl font-extrabold text-[#071735]">
            4<span className="text-[#0085FF]">0</span><span className="text-[#FF7900]">4</span>
          </p>
          <h1 className="font-display mt-2 text-2xl font-extrabold text-[#071735]">
            This security zone isn&apos;t on our map.
          </h1>
          <p className="mt-2 text-sm text-[#475569]">
            The page you&apos;re looking for may have moved, expired, or had a mistyped link. Your LeadMart360 account and active orders remain safe.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Link href="/" className="rounded-full bg-[#071735] px-5 py-2.5 text-xs font-bold text-white">
              Back to Homepage
            </Link>
            <Link href="/products" className="rounded-full bg-[#EBF4FF] px-5 py-2.5 text-xs font-bold text-[#075CCC]">
              Explore Products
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

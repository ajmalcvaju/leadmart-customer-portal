"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Compass, ShieldCheck, Lock, FileText, Headphones } from "lucide-react";
import { LeadMartLogo } from "@/components/brand/LeadMartLogo";
import { ProductIllustration } from "@/components/brand/ProductIllustration";
import { usePortal } from "@/context/PortalContext";

export default function LoginPage() {
  const router = useRouter();
  const { locale, setLocale } = usePortal();
  const [mobile, setMobile] = useState("9847055120");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = mobile.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(cleaned)) {
      setError("Mobile numbers must be 10 digits starting with 6, 7, 8, or 9.");
      return;
    }
    setError("");
    router.push(`/auth/verify-otp?mobile=${cleaned}&flow=login`);
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-12">
      {/* Left Branded Showroom Panel */}
      <div className="lm-dark-band hidden flex-col justify-between p-10 text-white lg:col-span-6 lg:flex">
        <div className="flex items-center justify-between">
          <LeadMartLogo dark />
          <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold text-sky-200">
            Customer Portal
          </span>
        </div>

        {/* Connected Ecosystem Diagram */}
        <div className="relative mx-auto my-8 flex h-72 w-full max-w-md items-center justify-center">
          <div className="absolute h-64 w-64 rounded-full border border-sky-400/15" />
          <div className="absolute h-44 w-44 rounded-full border border-sky-400/25" />

          <div className="relative z-10 rounded-3xl border border-white/15 bg-white/10 p-4 text-center backdrop-blur-md">
            <div className="mx-auto h-20 w-24 rounded-2xl bg-white p-2">
              <ProductIllustration type="smart-home" />
            </div>
            <p className="mt-2 text-xs font-bold text-sky-300">Connected Hub</p>
          </div>

          <div className="absolute left-0 top-6 flex items-center gap-2 rounded-2xl border border-white/15 bg-[#0A1F52]/90 px-3 py-2 text-xs">
            <div className="h-9 w-9 rounded-lg bg-white p-1">
              <ProductIllustration type="cctv-surveillance" />
            </div>
            <div>
              <p className="font-bold">4K AI CCTV</p>
              <p className="text-[11px] text-sky-300">Live View</p>
            </div>
          </div>

          <div className="absolute right-0 top-10 flex items-center gap-2 rounded-2xl border border-white/15 bg-[#0A1F52]/90 px-3 py-2 text-xs">
            <div className="h-9 w-9 rounded-lg bg-white p-1">
              <ProductIllustration type="access-control" />
            </div>
            <div>
              <p className="font-bold">Smart Lock</p>
              <p className="text-[11px] text-[#FF7900]">Verified</p>
            </div>
          </div>

          <div className="absolute bottom-6 left-2 inline-flex items-center gap-1.5 rounded-full border border-[#10A657]/40 bg-[#10A657]/15 px-3 py-1.5 text-xs font-semibold text-emerald-200">
            <ShieldCheck className="h-3.5 w-3.5" /> Certified Installers
          </div>

          <div className="absolute bottom-4 right-2 flex items-center gap-2 rounded-2xl border border-white/15 bg-[#0A1F52]/90 px-3 py-2 text-xs">
            <div className="h-9 w-9 rounded-lg bg-white p-1">
              <ProductIllustration type="video-door-phones" />
            </div>
            <div>
              <p className="font-bold">Intercom</p>
              <p className="text-[11px] text-sky-300">HD Audio</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-display text-4xl font-extrabold leading-tight">
            Your Security.
            <br />
            One Connected Experience.
          </h2>
          <p className="mt-3 max-w-md text-sm text-slate-300">
            Manage your orders, certified installations, quotations and smart technology solutions across Kerala in one place.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-5 text-xs font-semibold text-slate-300">
            <span className="inline-flex items-center gap-1.5"><Lock className="h-3.5 w-3.5 text-sky-400" /> OTP-Secured Access</span>
            <span className="inline-flex items-center gap-1.5"><FileText className="h-3.5 w-3.5 text-[#FF7900]" /> GST Invoices</span>
            <span className="inline-flex items-center gap-1.5"><Headphones className="h-3.5 w-3.5 text-[#10A657]" /> Kerala Support</span>
          </div>
        </div>
      </div>

      {/* Right Sign-In Card */}
      <div className="flex flex-col justify-between bg-[#F6F9FF] p-6 sm:p-10 lg:col-span-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#075CCC] hover:underline">
            <ArrowLeft className="h-4 w-4" /> Back to Marketplace
          </Link>
          <div className="inline-flex rounded-full border border-[#DCE6F5] bg-white p-0.5 text-xs font-bold">
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-full px-3 py-1 ${locale === "en" ? "bg-[#071735] text-white" : "text-[#475569]"}`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("ml")}
              className={`rounded-full px-3 py-1 ${locale === "ml" ? "bg-[#071735] text-white" : "text-[#475569]"}`}
            >
              മലയാളം
            </button>
          </div>
        </div>

        <div className="mx-auto my-8 w-full max-w-md">
          <div className="mb-5 flex justify-center lg:hidden">
            <LeadMartLogo />
          </div>
          <div className="lm-card p-7 sm:p-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF4FF] px-3 py-1 text-xs font-bold text-[#075CCC]">
              Instant Mobile OTP Login
            </span>

            <h1 className="font-display mt-4 text-3xl font-extrabold text-[#071735]">Welcome Back</h1>
            <p className="mt-1.5 text-sm text-[#475569]">
              Sign in with your registered Indian mobile number to access your orders, installations, and service requests.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="login-mobile" className="block text-xs font-bold text-[#071735]">
                  Mobile Number
                </label>
                <div className="mt-1.5 flex overflow-hidden rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] focus-within:border-[#075CCC]">
                  <span className="flex items-center border-r border-[#DCE6F5] px-4 text-sm font-bold text-[#071735]">
                    +91
                  </span>
                  <input
                    id="login-mobile"
                    type="tel"
                    maxLength={10}
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                    placeholder="9847055120"
                    className="font-mono-id w-full bg-transparent px-4 py-3.5 text-base font-semibold text-[#071735] outline-none"
                  />
                </div>
                {error && <p className="mt-1.5 text-xs font-semibold text-[#DC2626]">{error}</p>}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#071735] py-3.5 text-sm font-bold text-white shadow-md hover:bg-[#0B2A72]"
              >
                Continue with OTP <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Demo quick-pick accounts */}
            <div className="mt-4 rounded-2xl border border-[#DCE6F5] bg-[#F6F9FF] p-3 text-xs">
              <p className="font-bold text-[#071735]">Demo Test Accounts:</p>
              <div className="mt-1.5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setMobile("9847055120")}
                  className="rounded-full bg-white border border-[#DCE6F5] px-2.5 py-1 font-semibold text-[#075CCC] hover:border-[#075CCC]"
                >
                  Ajmal Khan (B2B + Orders)
                </button>
                <button
                  type="button"
                  onClick={() => setMobile("9847011223")}
                  className="rounded-full bg-white border border-[#DCE6F5] px-2.5 py-1 font-semibold text-[#075CCC] hover:border-[#075CCC]"
                >
                  Meera Nair (Personal)
                </button>
              </div>
            </div>

            <div className="my-5 flex items-center gap-3 text-xs text-[#64748B]">
              <span className="h-px flex-1 bg-[#DCE6F5]" />
              <span>OR</span>
              <span className="h-px flex-1 bg-[#DCE6F5]" />
            </div>

            <div className="space-y-2.5">
              <Link
                href="/auth/register"
                className="flex w-full items-center justify-center rounded-full border border-[#DCE6F5] bg-white py-3 text-sm font-semibold text-[#071735] hover:border-[#075CCC]"
              >
                New to LeadMart360? <span className="ml-1 text-[#075CCC]">Create Account</span>
              </Link>
              <Link
                href="/guest"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F6F9FF] py-3 text-sm font-semibold text-[#334155] hover:bg-[#EDF3FE]"
              >
                <Compass className="h-4 w-4" /> Continue as Guest
              </Link>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#EDF3FE] pt-4 text-xs">
              <Link href="/auth/recovery" className="font-semibold text-[#075CCC] hover:underline">
                Lost access to mobile?
              </Link>
              <div className="space-x-2 text-[#475569]">
                <Link href="/legal/terms" className="hover:underline">Terms</Link>
                <span>&amp;</span>
                <Link href="/legal/privacy" className="hover:underline">Privacy</Link>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-[#64748B]">
          Protected by LeadMart360 Identity Guard • Customer Portal Only •{" "}
          <Link href="/auth/states" className="text-[#075CCC] hover:underline">Inspect Auth States</Link>
        </p>
      </div>
    </div>
  );
}

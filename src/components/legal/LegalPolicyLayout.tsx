import React from "react";
import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

export interface PolicySection {
  id: string;
  title: string;
  body: string;
}

export function LegalPolicyLayout({
  eyebrow,
  title,
  subtitle,
  metaLine,
  placeholderNotice,
  sections,
  activeSlug,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  metaLine: string;
  placeholderNotice: string;
  sections: PolicySection[];
  activeSlug: "privacy" | "terms" | "shipping" | "cancellations";
}) {
  const links = [
    { slug: "privacy", href: "/legal/privacy", label: "Privacy Policy" },
    { slug: "terms", href: "/legal/terms", label: "Terms & Conditions" },
    { slug: "shipping", href: "/legal/shipping", label: "Shipping Policy" },
    { slug: "cancellations", href: "/legal/cancellations", label: "Cancellation & Refund Policy" },
  ] as const;

  return (
    <div className="mx-auto max-w-[1150px] px-4 py-8 sm:px-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#071735] hover:text-[#075CCC]">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home <span className="text-[#94A3B8]">/ Legal &amp; Policies</span>
        </Link>
        <Badge tone="warning">Draft Policy Template — Owner Review Required Before Launch</Badge>
      </div>

      <div className="lm-dark-band rounded-3xl p-7 text-white sm:p-10">
        <span className="rounded-full bg-[#075CCC]/40 px-3 py-1 text-xs font-bold text-sky-200">{eyebrow}</span>
        <h1 className="font-display mt-3 text-3xl font-extrabold sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">{subtitle}</p>
        <p className="font-mono-id mt-4 text-xs text-sky-300">{metaLine}</p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <div className="lm-card sticky top-20 p-5">
            <h2 className="font-display text-sm font-extrabold text-[#071735]">Table of Contents</h2>
            <ul className="mt-3 space-y-2 text-xs text-[#475569]">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="hover:text-[#075CCC] hover:underline">{s.title}</a>
                </li>
              ))}
            </ul>

            <div className="mt-5 border-t border-[#EDF3FE] pt-4">
              <p className="text-xs font-bold text-[#071735]">Related Policies</p>
              <ul className="mt-2 space-y-1.5 text-xs">
                {links.map((l) => (
                  <li key={l.slug}>
                    <Link
                      href={l.href}
                      className={l.slug === activeSlug ? "font-bold text-[#071735]" : "font-semibold text-[#075CCC] hover:underline"}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link href="/support" className="mt-5 block w-full rounded-full bg-[#071735] py-2.5 text-center text-xs font-bold text-white">
              Contact Support
            </Link>
          </div>
        </aside>

        <article className="lm-card p-6 sm:p-8 lg:col-span-8">
          <div className="mb-6 flex items-start gap-2.5 rounded-2xl border border-[#C5DEFF] bg-[#EBF4FF] p-4 text-xs text-[#075CCC]">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <p><strong>Configurable Legal Placeholder:</strong> {placeholderNotice}</p>
          </div>

          <div className="space-y-6">
            {sections.map((s) => (
              <section key={s.id} id={s.id}>
                <h2 className="font-display text-lg font-extrabold text-[#071735]">{s.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{s.body}</p>
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}

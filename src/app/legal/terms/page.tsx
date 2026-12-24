import React from "react";
import { LegalPolicyLayout } from "@/components/legal/LegalPolicyLayout";

export const metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <LegalPolicyLayout
      activeSlug="terms"
      eyebrow="Platform Agreement"
      title="Terms & Conditions"
      subtitle="Governs your use of the LeadMart360 Customer Portal, including marketplace hardware purchases, installation service requests, quotations, and after-sales support."
      metaLine="Last updated: [Configurable Effective Date] • Jurisdiction: [Configurable City, India]"
      placeholderNotice="Standard commercial clauses, liability caps, and arbitration venue must be finalized by legal counsel before going live."
      sections={[
        { id: "role", title: "1. Marketplace Role", body: "LeadMart360 connects customers with verified hardware sellers and certified installation partners. Hardware sales and installation services are tracked as distinct fulfilment stages with transparent pricing." },
        { id: "account", title: "2. Account & Eligibility", body: "You are responsible for maintaining accurate contact details, delivery addresses, and account security credentials. Business accounts claiming GST input credits must provide a valid GSTIN." },
        { id: "pricing", title: "3. Orders, Pricing & Taxes", body: "Product prices are listed in Indian Rupees (₹) and include applicable GST unless stated otherwise. Order acceptance is subject to seller stock confirmation and serviceable PIN verification." },
        { id: "install", title: "4. Installation & Quotations", body: "Installation quotes are itemized separately from hardware orders. Where hardware is already purchased on LeadMart360, quotes exclude duplicate hardware billing. Quote validity is [Configurable Validity Days]." },
        { id: "warranty", title: "5. Warranty & Liability", body: "Manufacturer and seller warranty terms apply as specified on the product invoice and warranty record. Platform liability is limited to [Configurable Liability Cap]." },
        { id: "law", title: "6. Governing Law", body: "These terms are governed by the laws of India, subject to the exclusive jurisdiction of courts in [Configurable Jurisdiction City]." },
      ]}
    />
  );
}

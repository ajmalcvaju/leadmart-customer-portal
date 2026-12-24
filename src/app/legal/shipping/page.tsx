import React from "react";
import { LegalPolicyLayout } from "@/components/legal/LegalPolicyLayout";

export const metadata = { title: "Shipping & Delivery Policy" };

export default function ShippingPolicyPage() {
  return (
    <LegalPolicyLayout
      activeSlug="shipping"
      eyebrow="Delivery & Logistics"
      title="Shipping & Delivery Policy"
      subtitle="Explains how security hardware orders are dispatched by verified sellers, how PIN code serviceability works, and how hardware delivery is coordinated separately from installation visits."
      metaLine="Last updated: [Configurable Effective Date] • Coverage: [Configurable Serviceable Regions]"
      placeholderNotice="Exact dispatch SLA windows, shipping fee thresholds, and courier partner terms must be configured per seller and region before launch."
      sections={[
        { id: "dispatch", title: "1. Dispatch & Handling", body: "Confirmed hardware orders are packed and dispatched by the respective verified seller within [Configurable Dispatch Window]. Tracking updates are visible in My Orders and Order Tracking." },
        { id: "pin", title: "2. PIN Code Serviceability", body: "Hardware delivery availability and installation technician availability are checked independently for your PIN code. A PIN code may support courier delivery even if on-site installation is not yet active in that area." },
        { id: "charges", title: "3. Shipping Charges", body: "Applicable shipping or handling charges—if any—are calculated and displayed transparently on the product page and checkout summary based on [Configurable Shipping Rules] before payment." },
        { id: "separate", title: "4. Delivery vs Installation", body: "Product delivery and on-site installation are scheduled as separate events. Customers can book or reschedule installation appointments once hardware dispatch is confirmed." },
        { id: "damaged", title: "5. Damaged or Missing Items", body: "If a package arrives visibly damaged or incomplete, report it within [Configurable Reporting Window] via Help & Support with photographs of the outer packaging and label." },
      ]}
    />
  );
}

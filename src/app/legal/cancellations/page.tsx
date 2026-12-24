import React from "react";
import { LegalPolicyLayout } from "@/components/legal/LegalPolicyLayout";

export const metadata = { title: "Cancellation & Refund Policy" };

export default function CancellationPolicyPage() {
  return (
    <LegalPolicyLayout
      activeSlug="cancellations"
      eyebrow="Order & Service Cancellations"
      title="Cancellation & Refund Policy"
      subtitle="Outlines eligibility for hardware order cancellations, installation appointment rescheduling or cancellation, and how approved refunds are processed."
      metaLine="Last updated: [Configurable Effective Date] • Refund Window: [Configurable Processing Timeline]"
      placeholderNotice="Cancellation cut-off stages, return windows, and refund settlement timelines are subject to [Configurable Policy Rules] finalized before launch."
      sections={[
        { id: "order-cancel", title: "1. Hardware Order Cancellation", body: "Cancellation requests may be submitted through the Order Cancellation flow prior to seller dispatch. Once an order is shipped, cancellation eligibility depends on seller and courier status; you may need to use the Return & Replacement flow after delivery." },
        { id: "install-cancel", title: "2. Installation Cancellation", body: "Cancelling an installation appointment cancels only the scheduled service visit and does not automatically cancel any associated hardware purchase. Applicable rescheduling or late-cancellation terms follow [Configurable Service Fee Policy]." },
        { id: "returns", title: "3. Returns & Replacements", body: "Eligible hardware items may be requested for return or replacement within [Configurable Return Window] if defective, damaged in transit, or mismatched against the order specification." },
        { id: "refunds", title: "4. Refund Processing", body: "Approved refunds are initiated to the original payment method within [Configurable Refund Timeline] after cancellation approval or returned-item inspection. Track live status in My Refunds." },
        { id: "non-returnable", title: "5. Non-Returnable Items", body: "Custom-cut cabling, opened consumables, or software activation licences may be non-returnable unless defective upon arrival, subject to [Configurable Exceptions List]." },
      ]}
    />
  );
}

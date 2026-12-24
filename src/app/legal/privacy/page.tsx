import React from "react";
import { LegalPolicyLayout } from "@/components/legal/LegalPolicyLayout";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <LegalPolicyLayout
      activeSlug="privacy"
      eyebrow="Data & Privacy Governance"
      title="Privacy Policy"
      subtitle="Outlines how LeadMart360 Technologies collects, uses, stores, and protects customer information across product orders, installation requests, and support interactions."
      metaLine="Last updated: [Configurable Effective Date] • Version: [Draft v1.0]"
      placeholderNotice="Final statutory entity name, grievance officer contact, and retention periods must be inserted by LeadMart360 legal counsel prior to production release."
      sections={[
        { id: "collect", title: "1. Information We Collect", body: "We collect information you provide directly when creating an account, placing hardware orders, submitting installation service requests, or contacting support—such as your name, mobile number, email address, delivery/site address, PIN code, GSTIN (for business accounts), and uploaded site photographs." },
        { id: "use", title: "2. How Information Is Used", body: "Your details are used to verify your account via OTP, process hardware orders, coordinate site surveys and installations, issue GST invoices, manage warranty claims, and send order or appointment status notifications." },
        { id: "sharing", title: "3. Sharing with Sellers & Installers", body: "To fulfil your purchases and installation requests, relevant order, delivery, and site-survey details are shared only with the assigned verified seller, logistics partner, or certified installer for that specific transaction." },
        { id: "security", title: "4. Data Security & Retention", body: "LeadMart360 applies role-based access controls and encrypted transport for customer records. Data is retained for [Configurable Retention Period] or as required under applicable Indian commercial and tax regulations." },
        { id: "rights", title: "5. Your Privacy Rights", body: "You may review, update, or request deletion of your profile information, saved addresses, and communication preferences through Account Settings or by contacting our privacy desk." },
        { id: "contact", title: "6. Policy Updates & Contact", body: "For privacy questions or grievance redressal, contact [Configurable Grievance Officer Name] at [Configurable Privacy Email] or use our Contact Us page." },
      ]}
    />
  );
}

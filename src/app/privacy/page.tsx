import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Privacy policy", description: "How PayServe collects, uses and protects personal data for its property management, billing, smart metering and access control services in Kenya.", alternates: { canonical: "/privacy" },
  // Kept out of search until the lawyer signs off the final text (17 December handoff).
  robots: { index: false, follow: true } };

// TODO: replace with PayServe's full privacy policy.
export default function PrivacyPage() {
  return <LegalPage title="Privacy policy" updated="26 November 2026" subject="privacy policy" />;
}

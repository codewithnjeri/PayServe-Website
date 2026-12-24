import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Terms of service", description: "The terms that apply when you use PayServe's website and its property management, billing, smart metering and access control services.", alternates: { canonical: "/terms" },
  // Kept out of search until the lawyer signs off the final text (17 December handoff).
  robots: { index: false, follow: true } };

// TODO: replace with PayServe's full terms of service.
export default function TermsPage() {
  return <LegalPage title="Terms of service" updated="26 November 2026" subject="terms of service" />;
}

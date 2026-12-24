import type { Metadata } from "next";
import Link from "next/link";
import { ProductDetail, ProductPhoto } from "@/components/product-detail";
import { faqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reporting and Accounting Sync",
  description: "Invoices and payments post to QuickBooks Online, Sage, Zoho Books, SAP and Odoo, with reports on who owes what and for how long.",
  alternates: { canonical: "/invoicing/reporting" },
};

export default function ReportingPage() {
  return (
    <ProductDetail
      path="/invoicing/reporting"
      crumb={<><Link href="/invoicing" className="hover:underline">Products</Link> / Reporting and Accounting Sync</>}
      title={<>Your books, <em className="font-serif italic text-accent-600">always current.</em></>}
      intro="Invoices and payments post to your accounting system as they happen, and reports show who owes what and for how long, so you can act before month-end."
      visual={<ProductPhoto src="/images/solutions/late-payers.jpg" alt="PayServe report of late payers by age" />}
      demoHref="/book-demo"
      featuresTitle="Everything it does for your finance team"
      stepsTitle="How your numbers stay current"
      faqTitle="Questions finance teams ask"
      features={[
        { title: "Who owes what", text: "Overdue by age, per customer or unit, updated as payments arrive." },
        { title: "Repeat late payers", text: "Customers who are often late are highlighted, so you can call before it becomes a habit." },
        { title: "Collection rate", text: "Your collection rate and how long customers take to pay, month by month." },
        { title: "Reports for finance", text: "Reports ready for your finance team, with no spreadsheet needed." },
        { title: "Accounting sync", text: "Invoices and payments post to QuickBooks Online, Sage, Zoho Books, SAP and Odoo, and to other systems through our open API." },
        { title: "One set of numbers", text: "Finance, operations and management all see the same figures, with no spreadsheet copies." },
      ]}
      steps={[
        { title: "Invoices go out", text: "Every invoice is recorded as it is issued through KRA eTIMS." },
        { title: "Payments come in", text: "Each payment is matched to its invoice as it arrives." },
        { title: "Books update", text: "Both post to your accounting system, without re-typing." },
        { title: "Reports are ready", text: "See overdue by age, collection rate and repeat late payers, any time." },
      ]}
      related={[
        { title: "Integrations", text: "Every accounting system, bank and channel PayServe connects to.", href: "/integrations" },
        { title: "Payments and Collections", text: "Payments matched and receipted, ready to post.", href: "/invoicing/collections" },
        { title: "Invoicing and Billing", text: "Every invoice issued through KRA eTIMS.", href: "/invoicing/billing" },
      ]}
      faqs={[faqs.integrations, faqs.etims, faqs.start, faqs.pricing]}
      cta={{ title: "See your numbers, as they happen.", text: "Book a demo and tell us which accounting system you use. We will show you the sync." }}
    />
  );
}

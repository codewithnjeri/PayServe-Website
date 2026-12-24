import type { Metadata } from "next";
import Link from "next/link";
import { ProductDetail, ProductPhoto } from "@/components/product-detail";
import { faqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Billing Software Kenya: KRA eTIMS invoices",
  description: "Send hundreds or thousands of recurring, scheduled or single invoices in one run, each issued through KRA eTIMS with a Pay now link.",
  alternates: { canonical: "/invoicing/billing" },
};

export default function BillingPage() {
  return (
    <ProductDetail
      path="/invoicing/billing"
      crumb={<><Link href="/invoicing" className="hover:underline">Products</Link> / Invoicing and Billing</>}
      title={<>Send the right invoice, <em className="font-serif italic text-accent-600">on time, every time.</em></>}
      intro="Hundreds or thousands of recurring, scheduled or single invoices in one run, each issued through KRA eTIMS and sent to your customers the same morning."
      visual={<ProductPhoto src="/images/solutions/invoice-run-tablet.jpg" alt="PayServe invoice run on a tablet, with every invoice issued through KRA eTIMS" />}
      demoHref="/book-demo"
      featuresTitle="Everything it does for your invoicing"
      stepsTitle="From customer list to sent invoices"
      faqTitle="Questions finance teams ask"
      features={[
        { title: "Bulk, recurring and single invoices", text: "Run your whole monthly invoice run in one go, schedule recurring invoices, or send a one-off invoice when you need to." },
        { title: "Issued through KRA eTIMS", text: "Every invoice is issued through KRA eTIMS, so your customers can claim the expense and your business stays compliant." },
        { title: "A Pay now link on every invoice", text: "Customers tap the link and get an M-Pesa prompt on their phone. Bank transfers work too." },
        { title: "Sent where customers read", text: "Invoices go out by SMS, WhatsApp and email, so they are seen, not lost in an inbox." },
        { title: "Your customers, imported for you", text: "Upload or sync your customer list, and we import your customers and open invoices when you start." },
        { title: "Ready for your books", text: "Every invoice posts to your accounting system, so finance works from the same numbers." },
      ]}
      steps={[
        { title: "Load your customers", text: "Upload a list or sync from your system. We do the first import for you." },
        { title: "Set the schedule", text: "Choose recurring, scheduled or single invoices, and the day they go out." },
        { title: "Issue through eTIMS", text: "PayServe issues every invoice through KRA eTIMS in one run." },
        { title: "Send and track", text: "Invoices go out by SMS, WhatsApp and email, and you see each one until it is paid." },
      ]}
      related={[
        { title: "PayServe Collect", text: "Automatic reminders that follow every invoice until it is paid.", href: "/invoicing/collect" },
        { title: "Payments and Collections", text: "M-Pesa and bank payments, matched to invoices and receipted.", href: "/invoicing/collections" },
        { title: "Reporting and Accounting Sync", text: "Invoices and payments posted to your accounting system.", href: "/invoicing/reporting" },
      ]}
      faqs={[faqs.etims, faqs.start, faqs.pricing, faqs.collect]}
      cta={{ title: "See your invoice run on PayServe.", text: "Bring a month of invoices to your demo, and we will show you what PayServe would do with them." }}
    />
  );
}

import { JsonLd } from "@/components/json-ld";
import { software } from "@/lib/structured-data";
import type { Metadata } from "next";
import Link from "next/link";
import { ProductDetail, ProductPhoto } from "@/components/product-detail";
import { faqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "PayServe Collect | M-Pesa and bank collections",
  description: "PayServe collects by M-Pesa and bank, matches each payment to its invoice and sends the receipt. Optional: keep your own Paybill if you prefer.",
  alternates: { canonical: "/invoicing/collections" },
};

export default function CollectionsPage() {
  return (
    <>
      <JsonLd data={software("PayServe Collect", metadata.description!, "/invoicing/collections")} />
      <ProductDetail
        path="/invoicing/collections"
        crumb={<><Link href="/invoicing" className="hover:underline">Products</Link> / Payments and Collections</>}
        title="PayServe Collect"
        intro="PayServe collects by M-Pesa and bank, matches each payment to its invoice and sends the receipt. No more reconciling statements by hand at month-end."
        visual={<ProductPhoto src="/images/solutions/step-collect.jpg" alt="Payments matched to their invoices in PayServe" />}
        demoHref="/book-demo"
        featuresTitle="Everything it does for your collections"
        stepsTitle="From payment to receipt, automatically"
        faqTitle="Questions about collections"
        features={[
          { title: "M-Pesa and bank", text: "Customers pay the way they prefer. Payments come in through M-Pesa and the banks you already use." },
          { title: "Matched to the invoice", text: "Each payment is matched to the right invoice and customer as it arrives, including part payments." },
          { title: "Receipts sent for you", text: "Customers get a receipt by SMS as soon as their payment is matched." },
          { title: "Reminders stop on their own", text: "Once an invoice is paid, PayServe OnTime stops reminding that customer." },
          { title: "Optional", text: "Prefer your own Paybill or bank? Use PayServe for invoicing and reminders only, and add collections when you are ready." },
          { title: "Posted to your books", text: "Every payment is posted to your accounting system, so the books stay current." },
        ]}
        steps={[
          { title: "Customer taps Pay now", text: "The link in the invoice or reminder opens an M-Pesa prompt. Bank transfers work too." },
          { title: "Payment arrives", text: "PayServe receives the payment from M-Pesa or your bank." },
          { title: "Matched and receipted", text: "It is matched to the invoice and the customer gets a receipt." },
          { title: "Books updated", text: "The payment posts to your accounting system and the invoice shows paid." },
        ]}
        related={[
          { title: "Invoicing and Billing", text: "Every invoice issued through KRA eTIMS, with a Pay now link.", href: "/invoicing/billing" },
          { title: "PayServe OnTime", text: "Reminders that stop the moment a payment is matched.", href: "/invoicing/ontime" },
          { title: "Payment reconciliation", text: "Review receipts, resolve unmatched payments and check settlements.", href: "/payment-reconciliation" },
          { title: "Reporting and Accounting Sync", text: "See collections as they happen, with your books always current.", href: "/invoicing/reporting" },
        ]}
        faqs={[faqs.collect, faqs.billManager, faqs.integrations, faqs.pricing]}
        cta={{ title: "Stop reconciling by hand.", text: "Book a demo and we will show you payments matching to invoices as they arrive." }}
      />
    </>
  );
}

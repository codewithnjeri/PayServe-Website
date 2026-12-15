import type { Metadata } from "next";
import Link from "next/link";
import { ProductDetail, ProductPhoto } from "@/components/product-detail";

// Wording follows the "Owner and trust accounting" module in the PayServe Quotation Master (pages 14-15).

export const metadata: Metadata = {
  title: "Owner and Trust Accounting for Landlords",
  description: "Owner statements that show collections, fees and deductions, a landlord ledger kept apart from the operating account, and every remittance matched.",
  alternates: { canonical: "/real-estate/owner-accounting" },
};

export default function OwnerAccountingPage() {
  return (
    <ProductDetail
      path="/real-estate/owner-accounting"
      crumb={<><Link href="/real-estate" className="hover:underline">Real Estate</Link> / Owner and Trust Accounting</>}
      title={<>Owner statements <em className="font-serif italic text-accent-600">every line can be traced.</em></>}
      intro="Show owners how collections, charges and deductions affect their statements. Finance can trace each line back to the property or unit."
      visual={<ProductPhoto src="/images/solutions/owner-statement.jpg" alt="A property owner reviews her statement with a member of the property team" />}
      featuresTitle="What owner and trust accounting does"
      stepsTitle="From unit receipts to the owner's statement"
      features={[
        { title: "Statements owners understand", text: "Owners see the rent collected, the deductions applied and the amount due for the period, with the underlying unit visible." },
        { title: "A separate landlord ledger", text: "The landlord ledger is kept separate from the operating account." },
        { title: "Ownership register", text: "Each unit is linked to its owner, with the effective date recorded when ownership changes." },
        { title: "Fee rules from the mandate", text: "The agreed management fee and authorised deductions are set up once and applied to the owner statement." },
        { title: "Remittance records", text: "Each owner payment is matched to its period, with its payment reference kept." },
        { title: "Period-close reconciliation", text: "Review opening balances, collections, deductions and amounts remitted when the period closes." },
      ]}
      steps={[
        { title: "Collect", text: "Rent and charges are received against each unit." },
        { title: "Deduct", text: "The agreed management fee and authorised deductions are applied." },
        { title: "Report", text: "The owner statement shows receipts, deductions and the amount due." },
        { title: "Remit", text: "The payment to the owner is matched to the period and its reference kept." },
      ]}
      proof={{
        eyebrow: "An example",
        title: "An owner's monthly statement",
        text: "The portfolio accountant starts with the opening balance, adds the unit receipts, records the agreed fees and matches the remittance. The management agreement decides how receipts and deductions flow to each owner.",
        href: "/book-demo?for=real-estate",
        label: "See it with your own statements",
      }}
      related={[
        { title: "Rent Collection", text: "Rent, service charge and levies, billed and collected.", href: "/real-estate/rent-collection" },
        { title: "Landlord and Resident Portal", text: "Owners see collections and statements as they happen.", href: "/real-estate/resident-portal" },
        { title: "Reporting and Accounting Sync", text: "Your books, always current.", href: "/invoicing/reporting" },
      ]}
      faqs={[
        { q: "Is owners' money kept apart from the managing agent's?", a: "Yes. The landlord ledger is kept separate from the operating account, and each owner's entitlements, fees and remittances are recorded according to the mandate." },
        { q: "Can an owner see which unit each line relates to?", a: "Yes. The statement keeps the underlying unit visible, and finance can trace each line back to the property or unit." },
        { q: "What happens when a unit is sold?", a: "Record the new owner and the effective date of the change in the ownership register. Statements follow the owner from that date." },
        { q: "Who decides which deductions appear on the statement?", a: "The management agreement. You agree the management fee and authorised deductions, and only those go on the owner statement." },
      ]}
      cta={{ title: "Send owners statements they trust.", text: "Tell us how many owners and units you manage, and we will show you a sample statement reconciled to its receipts and remittance." }}
    />
  );
}

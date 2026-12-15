import type { Metadata } from "next";
import Link from "next/link";
import { ProductDetail, ProductPhoto } from "@/components/product-detail";

export const metadata: Metadata = {
  title: "Property Expenses and Procurement",
  description: "Route requests for supplies and replacement parts for approval, and record every expense against the right property.",
  alternates: { canonical: "/real-estate/expenses-and-procurement" },
};

export default function ExpensesPage() {
  return (
    <ProductDetail
      path="/real-estate/expenses-and-procurement"
      crumb={<><Link href="/real-estate" className="hover:underline">Real Estate</Link> / Expenses and Procurement</>}
      title={<>Property spending, <em className="font-serif italic text-accent-600">under control.</em></>}
      intro="Route requests for supplies and replacement parts for approval, and record every expense against the right property, so owners and committees see exactly where the money went."
      visual={<ProductPhoto src="/images/solutions/expenses.jpg" alt="Property expenses being approved and recorded in PayServe" />}
      stepsTitle="From request to recorded"
      features={[
        { title: "Requests with approvals", text: "Staff request supplies or parts, and the right person approves before anything is bought." },
        { title: "Every expense against its property", text: "Costs are recorded against the property they belong to, so each one has its own books." },
        { title: "Linked to maintenance", text: "Parts for a repair are tied to the maintenance request that needed them." },
        { title: "Clear for owners", text: "Owners and committees see what was spent, on what, and who approved it." },
        { title: "Into your accounts", text: "Expenses post to your accounting system with the rest of the property's numbers." },
        { title: "A full trail", text: "Every request, approval and payment kept on record." },
      ]}
      steps={[
        { title: "Request", text: "A staff member asks for the supplies or parts they need." },
        { title: "Approve", text: "The manager or committee approves, or sends it back." },
        { title: "Buy", text: "The purchase is made and the cost is recorded." },
        { title: "Report", text: "The expense shows against the property, in your reports and your books." },
      ]}
      related={[
        { title: "Maintenance and Incidents", text: "Every repair tracked to closure, with its costs.", href: "/real-estate/maintenance" },
        { title: "Reporting and Accounting Sync", text: "Your books, always current.", href: "/invoicing/reporting" },
        { title: "Resident Portal and Mobile Access", text: "Owners see statements and spending from their portal.", href: "/real-estate/resident-portal" },
      ]}
      faqs={[
        { q: "Can we set who approves spending?", a: "Yes. Choose who approves requests for each property, such as the manager or the committee." },
        { q: "Can owners see what was spent?", a: "Yes. Expenses are recorded against each property, so owners and committees can see where the money went." },
        { q: "Does it work with our accounting system?", a: "Yes. Expenses post to your accounting system alongside billing and payments." },
      ]}
      cta={{ title: "Know where every shilling went.", text: "Tell us how spending is approved at your properties today, and we will show you the setup." }}
    />
  );
}

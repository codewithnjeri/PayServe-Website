import type { Metadata } from "next";
import Link from "next/link";
import { ProductDetail, ProductPhoto } from "@/components/product-detail";

export const metadata: Metadata = {
  title: "Property Maintenance and Incident Tracking",
  description: "Residents log requests from the resident portal. Your team assigns, tracks and closes each one, with every incident on record.",
  alternates: { canonical: "/real-estate/maintenance" },
};

export default function MaintenancePage() {
  return (
    <ProductDetail
      path="/real-estate/maintenance"
      crumb={<><Link href="/real-estate" className="hover:underline">Real Estate</Link> / Maintenance and Incidents</>}
      title={<>Every repair, <em className="font-serif italic text-accent-600">tracked to closure.</em></>}
      intro="Residents log requests from the resident portal. Your team assigns, tracks and closes each one from one dashboard, with every incident on record."
      visual={<ProductPhoto src="/images/solutions/maintenance-door-repair.webp" alt="A technician repairing a door, with the request tracked in PayServe" />}
      stepsTitle="From request to repaired"
      features={[
        { title: "Requests from the resident portal", text: "Residents report a fault from their phone, with the unit and details attached." },
        { title: "Assigned to the right person", text: "Send each request to your maintenance team or a contractor, and see who is on it." },
        { title: "One central dashboard", text: "Every open, in-progress and closed request across your properties, in one place." },
        { title: "Residents kept informed", text: "Residents see the status of their request, so they don't have to call the office." },
        { title: "Every incident on record", text: "A full history per unit and per property, for audits, owners and handover." },
        { title: "Planned maintenance", text: "Schedule regular work on lifts, pumps, generators and common areas, so it is never forgotten." },
      ]}
      steps={[
        { title: "Log", text: "A resident or your team logs the fault from the portal or the dashboard." },
        { title: "Assign", text: "The request goes to the right technician or contractor." },
        { title: "Fix", text: "The work is done and the status is updated as it moves along." },
        { title: "Close", text: "The request is closed, the resident is told, and the record is kept." },
      ]}
      related={[
        { title: "Expenses and Procurement", text: "Route requests for parts and supplies for approval and record the cost.", href: "/real-estate/expenses-and-procurement" },
        { title: "Resident Portal and Mobile Access", text: "Where residents log requests, pay bills and see statements.", href: "/real-estate/resident-portal" },
        { title: "Access Control", text: "Let contractors in with a one-time PIN, on record.", href: "/access-control" },
      ]}
      faqs={[
        { q: "How do residents report a problem?", a: "From the resident portal on their phone. The request arrives on your dashboard with the unit attached." },
        { q: "Can we assign work to outside contractors?", a: "Yes. Assign each request to your own team or a contractor, and track it to closure either way." },
        { q: "Can we schedule regular maintenance?", a: "Yes. Plan recurring work on shared equipment and common areas alongside resident requests." },
      ]}
      cta={{ title: "Get every repair on record.", text: "Tell us how many properties you manage and how requests come in today, and we will show you the setup." }}
    />
  );
}

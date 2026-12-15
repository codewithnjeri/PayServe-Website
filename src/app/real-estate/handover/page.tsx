import type { Metadata } from "next";
import Link from "next/link";
import { ProductDetail, ProductPhoto } from "@/components/product-detail";

export const metadata: Metadata = {
  title: "Unit Handover Management for Developers",
  description: "Track each unit from sale to keys, and start service charge, levies and meters from each owner's own handover date.",
  alternates: { canonical: "/real-estate/handover" },
};

export default function HandoverPage() {
  return (
    <ProductDetail
      path="/real-estate/handover"
      crumb={<><Link href="/real-estate" className="hover:underline">Real Estate</Link> / Handover Management</>}
      title={<>Hand over units <em className="font-serif italic text-accent-600">without billing gaps.</em></>}
      intro="Track the handover of every unit, and start service charge, levies and meters from each owner's own handover date, with deposits and prepayments handled from day one."
      visual={<ProductPhoto src="/images/solutions/who-it-is-for.jpg" alt="Keys and a signed agreement beside a model house, with new apartment blocks behind" />}
      stepsTitle="From sale to keys to first bill"
      features={[
        { title: "Every unit's status", text: "See which units are sold, ready, inspected and handed over, across the whole development." },
        { title: "Billing from the handover date", text: "Service charge and levies start from each owner's own handover date, not a single date for everyone." },
        { title: "Deposits and prepayments", text: "Deposits and prepayments are recorded from day one, on the right account." },
        { title: "Meters on the right account", text: "Water and power meters are linked to the new owner from the moment they take the keys." },
        { title: "Snags on record", text: "Issues found at inspection are logged and tracked to closure as maintenance requests." },
        { title: "Straight into the portal", text: "New owners get access to the resident portal as soon as their unit is handed over." },
      ]}
      steps={[
        { title: "Track", text: "Follow each unit from sale to ready for handover." },
        { title: "Inspect", text: "Record the inspection and log any snags to fix." },
        { title: "Hand over", text: "Record the handover date and give the owner their keys." },
        { title: "Bill", text: "Service charge, levies and meters start from that date." },
      ]}
      proof={{
        eyebrow: "In practice",
        title: "Service charge from each owner's handover date",
        text: "Northlands Heights Apartments runs 1,024 smart water meters on prepaid billing through PayServe, with service charge billed from each owner's handover date and every transaction posted to Zoho.",
        href: "/real-estate#projects",
        label: "See our projects",
      }}
      related={[
        { title: "Rent Collection", text: "Rent, service charge and levies, billed and collected.", href: "/real-estate/rent-collection" },
        { title: "Smart Water Meters", text: "Prepaid or postpaid, on the right owner's account.", href: "/smart-meters/water" },
        { title: "Maintenance and Incidents", text: "Snags from inspection tracked to closure.", href: "/real-estate/maintenance" },
      ]}
      faqs={[
        { q: "Can each owner start billing on a different date?", a: "Yes. Service charge and levies start from each owner's own handover date." },
        { q: "What about deposits paid before handover?", a: "Deposits and prepayments are recorded from day one and held on the owner's account." },
        { q: "Is this for developers only?", a: "It is built for developers handing over new units, and for managers taking over a development from a developer." },
      ]}
      cta={{ title: "Hand over every unit cleanly.", text: "Tell us about your development and how many units are still to hand over, and we will show you the setup." }}
    />
  );
}

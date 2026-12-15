import type { Metadata } from "next";
import Link from "next/link";
import { ProductDetail, ProductPhoto } from "@/components/product-detail";

// Wording follows the "Assets and spare parts" module in the PayServe Quotation Master (pages 18-19).

export const metadata: Metadata = {
  title: "Assets and Spare Parts Management",
  description: "Keep the service history of every pump, generator and lift with the equipment, link repairs to it, and track the spare parts issued to each job.",
  alternates: { canonical: "/real-estate/assets" },
};

export default function AssetsPage() {
  return (
    <ProductDetail
      path="/real-estate/assets"
      crumb={<><Link href="/real-estate" className="hover:underline">Real Estate</Link> / Assets and Spare Parts</>}
      title={<>Every pump, generator and lift, <em className="font-serif italic text-accent-600">with its history.</em></>}
      intro="Keep the history of a pump, generator or lift with the equipment itself. The next technician can find its last service before starting work."
      visual={<ProductPhoto src="/images/solutions/asset-generator.jpg" alt="A facilities engineer checks the identification plate on a standby generator" />}
      featuresTitle="What assets and spare parts does"
      stepsTitle="From the asset register to the work order"
      features={[
        { title: "Asset register", text: "Record each asset's type, location, identifier, age and lifecycle stage." },
        { title: "Tags and labels", text: "Identify equipment by barcode or RFID tag, where labels and readers are part of the setup." },
        { title: "One record per machine", text: "Preventive work and corrective repairs are linked to the same equipment record." },
        { title: "Service history", text: "Preventive schedules, repair records and replacement dates stay attached to the asset." },
        { title: "Spare parts issued to jobs", text: "Every part issued from the store is linked to the work order and the asset it went into." },
        { title: "Reorder levels", text: "Set reorder levels for the items your maintenance team uses, and see which stock needs reordering." },
      ]}
      steps={[
        { title: "Register", text: "Record each asset with its location and identifier." },
        { title: "Tag", text: "Label it so technicians open the right record on site." },
        { title: "Service", text: "Link scheduled services and repairs to the asset as work orders." },
        { title: "Restock", text: "Issue spare parts to the job and reorder when stock runs low." },
      ]}
      proof={{
        eyebrow: "An example",
        title: "A generator service",
        text: "The engineer opens the standby generator's record, checks its last service, and links the replacement filter issued from stores to the new work order. A consistent asset identifier connects the register, the work order and the store.",
        href: "/book-demo?for=real-estate",
        label: "See it with your own equipment",
      }}
      related={[
        { title: "Maintenance and Incidents", text: "Every repair tracked to closure.", href: "/real-estate/maintenance" },
        { title: "Expenses and Procurement", text: "Property spending and approvals under control.", href: "/real-estate/expenses-and-procurement" },
        { title: "For Property Managers", text: "Run every property from one screen.", href: "/for/property-managers" },
      ]}
      faqs={[
        { q: "What kind of equipment can we register?", a: "Any equipment your team maintains, for example booster pumps, standby generators and lifts. Each gets its type, location, identifier, age and lifecycle stage." },
        { q: "Do we need RFID tags?", a: "No. Use a barcode or RFID tag where labels and readers are part of the setup. The asset identifier is what links the register, the work order and the store." },
        { q: "How does it work with maintenance requests?", a: "Repairs and scheduled services are work orders linked to the asset, so its full history builds up as your team works." },
        { q: "Can we see which spare parts went into a repair?", a: "Yes. You can trace a spare part from the store issue to a completed work order on a named asset." },
      ]}
      cta={{ title: "Know the history of every machine.", text: "Tell us what equipment your properties run, and we will show you the asset register and spare-parts setup." }}
    />
  );
}

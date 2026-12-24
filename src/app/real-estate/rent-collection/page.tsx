import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductDetail } from "@/components/product-detail";

// Copy follows this site's billing section and PayServe's published Lease and Levy Management page.
export const metadata: Metadata = {
  title: "Rent Collection Software Kenya",
  description: "Bill rent, service charge and levies from each tenant's start date, remind tenants automatically, and match every M-Pesa and bank payment to the right unit.",
  alternates: { canonical: "/real-estate/rent-collection" },
};

export default function RentCollectionPage() {
  return (
    <ProductDetail
      path="/real-estate/rent-collection"
      crumb={<><Link href="/real-estate" className="hover:underline">Real Estate</Link> / Rent Collection</>}
      title={<>Rent, service charge and levies, <em className="font-serif italic text-accent-600">billed and collected.</em></>}
      intro="Bill rent, service charge and levies from each tenant's start date, remind tenants automatically with PayServe Collect, and match every M-Pesa and bank payment to the right unit."
      visual={
        <div className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-3xl shadow-lift">
          <Image src="/images/solutions/rent-collection.jpg" alt="A rent payment changing hands beside a model house" fill loading="eager" sizes="(min-width: 1024px) 560px, 100vw" className="object-cover object-[center_45%]" />
        </div>
      }
      features={[
        { title: "Billing from each start date", text: "Rent, service charge and levies are billed from each tenant's or owner's start date, on the cycle you choose." },
        { title: "Automatic reminders", text: "PayServe Collect reminds tenants by SMS, WhatsApp and email before and after the due date." },
        { title: "Payments matched to the unit", text: "M-Pesa and bank payments are matched to the right unit and account as they arrive." },
        { title: "Payment status per unit", text: "See who has paid and who is late as payments arrive, and act while there is still time." },
        { title: "Lease renewals on time", text: "Get notified before leases expire, so renewals are never missed." },
        { title: "One view of every property", text: "Rent, levies and service charges across all your managed properties, with accounting integration." },
      ]}
      steps={[
        { title: "Bill", text: "Invoices go out on the same day every month.", photo: "/images/solutions/step-bill.jpg", photoAlt: "PayServe invoice run" },
        { title: "Remind", text: "Tenants get a reminder before the due date, and again if they are late.", photo: "/images/solutions/step-remind.jpg", photoAlt: "A PayServe Collect reminder" },
        { title: "Collect", text: "Tenants pay by M-Pesa or bank, and each payment is matched to its unit.", photo: "/images/solutions/step-collect.jpg", photoAlt: "Payments matched to invoices" },
        { title: "Track", text: "Payment status per unit shows who to follow up, before arrears build up.", photo: "/images/solutions/step-track.jpg", photoAlt: "Payment status per unit" },
      ]}
      proof={{
        eyebrow: "In practice",
        title: "How Altura gets paid on time",
        text: "Before PayServe, Altura invoiced by hand and only knew who had paid once the accountant finished reconciling. Now invoices go out on time every month and the team sees every unit's payment status as it happens.",
        href: "/stories/altura",
        label: "Read the Altura story",
        photo: "/images/projects/altura.jpg",
        photoAlt: "Altura tower, Upper Hill",
      }}
      guide={{ href: "/blog/get-paid-on-time-kenya", label: "Read: 7 habits to get paid on time" }}
      faqs={[
        { q: "Can tenants pay rent by M-Pesa?", a: "Yes. Tenants pay by M-Pesa or bank, and each payment is matched to their unit and account automatically." },
        { q: "Can we bill service charge from each owner's handover date?", a: "Yes. Rent, service charge and levies can each start from the date that applies to that tenant or owner." },
        { q: "Do we have to enter our tenants ourselves?", a: "No. We import your customers for you, and most properties are live in 7 days." },
      ]}
      cta={{ title: "Talk to us about your rent collection.", text: "Tell us how many units you bill, and how you collect rent and service charge today, and we will show you the setup." }}
    />
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ProductDetail, ProductPhoto } from "@/components/product-detail";

export const metadata: Metadata = {
  title: "Commercial Services: resident extras billed",
  description: "Offer residents housekeeping, laundry, cleaning and other services, booked from the resident portal and billed to their account.",
  alternates: { canonical: "/real-estate/commercial-services" },
};

export default function CommercialServicesPage() {
  return (
    <ProductDetail
      path="/real-estate/commercial-services"
      crumb={<><Link href="/real-estate" className="hover:underline">Real Estate</Link> / Commercial Services (VAS)</>}
      title={<>Extra services for residents, <em className="font-serif italic text-accent-600">booked and billed.</em></>}
      intro="Offer residents services such as housekeeping, booked from the resident portal, delivered by your team or partners, and billed to their account."
      visual={<ProductPhoto src="/images/solutions/housekeeping.jpg" alt="Housekeeping booked by a resident through PayServe" />}
      stepsTitle="From request to paid"
      features={[
        { title: "Your own service list", text: "Offer the services that suit your residents, such as housekeeping, with your own prices." },
        { title: "Booked from the portal", text: "Residents book a service from their phone, at a time that suits them." },
        { title: "Billed to their account", text: "The charge is added to the resident's account and collected with their other bills." },
        { title: "Your team or partners", text: "Assign each job to your own staff or a service partner, and track it to done." },
        { title: "New income for the property", text: "Turn services residents already want into income for the property." },
        { title: "Everything on record", text: "See what was booked, delivered and paid, per service and per unit." },
      ]}
      steps={[
        { title: "Choose", text: "The resident picks a service from the portal." },
        { title: "Book", text: "They choose a time, and the job is assigned." },
        { title: "Deliver", text: "Your team or partner does the work and marks it done." },
        { title: "Bill", text: "The charge goes on the resident's account and is collected." },
      ]}
      related={[
        { title: "Booking Management", text: "Shared amenities, booked and billed.", href: "/real-estate/bookings" },
        { title: "Resident Portal and Mobile Access", text: "Where residents book services and pay.", href: "/real-estate/resident-portal" },
        { title: "Rent Collection", text: "Service charges collected with rent and levies.", href: "/real-estate/rent-collection" },
      ]}
      faqs={[
        { q: "Which services can we offer?", a: "Any service you or a partner can deliver, such as housekeeping. You set the list and the prices." },
        { q: "How are residents charged?", a: "The charge is added to the resident's account and collected with their other bills, by M-Pesa or bank." },
        { q: "Can a partner company deliver the service?", a: "Yes. Assign jobs to your own staff or a service partner." },
      ]}
      cta={{ title: "Add services your residents will pay for.", text: "Tell us which services you would like to offer, and we will show you how they are booked and billed." }}
    />
  );
}

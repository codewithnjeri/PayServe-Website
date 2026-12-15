import type { Metadata } from "next";
import Link from "next/link";
import { ProductDetail, ProductPhoto } from "@/components/product-detail";

export const metadata: Metadata = {
  title: "Amenity Booking Management for Properties",
  description: "Residents book gyms, halls, meeting rooms and event spaces from the resident portal, and any hire charge is billed to their account.",
  alternates: { canonical: "/real-estate/bookings" },
};

export default function BookingsPage() {
  return (
    <ProductDetail
      path="/real-estate/bookings"
      crumb={<><Link href="/real-estate" className="hover:underline">Real Estate</Link> / Booking Management</>}
      title={<>Shared amenities, <em className="font-serif italic text-accent-600">booked and billed.</em></>}
      intro="Residents and tenants book halls, meeting rooms, courts and event spaces from the resident portal. No double bookings, and any hire charge goes straight to their account."
      visual={<ProductPhoto src="/images/solutions/booking.jpg" alt="A shared amenity booked through PayServe" />}
      stepsTitle="From booking to bill"
      features={[
        { title: "Book from the portal", text: "Residents see what is free and book a slot from their phone." },
        { title: "No double bookings", text: "Each space has one calendar, so two people can't book the same slot." },
        { title: "Hire charges billed", text: "When a charge applies, it is added to the resident's account and collected with their other bills." },
        { title: "Your rules", text: "Set opening hours, how long a slot can be, and who can book each space." },
        { title: "Meeting rooms and event spaces", text: "Commercial tenants reserve rooms and spaces the same way, and are billed when a hire charge applies." },
        { title: "One view for the office", text: "See every booking across every space, and who made it." },
      ]}
      steps={[
        { title: "Choose a space", text: "The resident picks the amenity and sees which slots are free." },
        { title: "Book", text: "They confirm the slot. It is held for them straight away." },
        { title: "Bill", text: "Any hire charge is added to their account." },
        { title: "Use", text: "The office and the gate know who has booked, and when." },
      ]}
      related={[
        { title: "Resident Portal and Mobile Access", text: "Where residents book, pay and log requests.", href: "/real-estate/resident-portal" },
        { title: "Rent Collection", text: "Booking charges collected alongside rent and service charge.", href: "/real-estate/rent-collection" },
        { title: "Commercial Services (VAS)", text: "Extra services such as housekeeping, booked and managed.", href: "/real-estate/commercial-services" },
      ]}
      faqs={[
        { q: "Can some amenities be free and others charged?", a: "Yes. Set a hire charge per space, or leave it free. Charges are billed to the resident's account." },
        { q: "Can we limit who books a space?", a: "Yes. Set who can book each space, opening hours and how long a slot can be." },
        { q: "Do residents need a separate app?", a: "No. Bookings are made from the same resident portal they use to pay bills." },
      ]}
      cta={{ title: "End the booking book at reception.", text: "Tell us which amenities you share and how they are booked today, and we will show you the setup." }}
    />
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ProductDetail, ProductPhoto } from "@/components/product-detail";

export const metadata: Metadata = {
  title: "Landlord and Resident Portal",
  description: "Residents pay by M-Pesa or bank, get instant receipts, view bills and usage, and log requests. Landlords track rent, service charge and arrears in real time.",
  alternates: { canonical: "/real-estate/resident-portal" },
};

export default function ResidentPortalPage() {
  return (
    <ProductDetail
      path="/real-estate/resident-portal"
      crumb={<><Link href="/real-estate" className="hover:underline">Real Estate</Link> / Resident Portal and Mobile Access</>}
      title={<>Bills, payments and requests, <em className="font-serif italic text-accent-600">in one app.</em></>}
      intro="Residents pay, see every charge and log requests from their phone. Landlords and owners track rent, service charge and arrears in real time."
      visual={<ProductPhoto src="/images/solutions/resident-portal.jpg" alt="The PayServe resident portal on a phone" />}
      stepsTitle="What residents do from their phone"
      features={[
        { title: "Pay in seconds", text: "Residents pay by M-Pesa or bank and get an instant receipt." },
        { title: "Every charge, explained", text: "Rent, service charge, water and power, each on its own line with the usage behind it." },
        { title: "Statements any time", text: "Residents download their statement without asking the office." },
        { title: "Requests from the phone", text: "Log a maintenance request, book an amenity or invite a visitor in a few taps." },
        { title: "Owner portal", text: "Landlords and owners see what their property earns: rent, service charge and arrears, in real time." },
        { title: "Less work for the office", text: "Fewer calls about balances and receipts, because residents can see them for themselves." },
      ]}
      steps={[
        { title: "See the bill", text: "Each charge is listed with the usage behind it." },
        { title: "Pay", text: "One tap opens an M-Pesa prompt. A receipt comes straight back." },
        { title: "Ask for help", text: "Log a request or book an amenity, and follow its status." },
        { title: "Invite visitors", text: "Send a visitor a QR code or one-time PIN for the gate." },
      ]}
      related={[
        { title: "Rent Collection", text: "Rent, service charge and levies, billed and collected.", href: "/real-estate/rent-collection" },
        { title: "Visitor Management", text: "Residents pre-register guests from the portal.", href: "/access-control/visitors" },
        { title: "Maintenance and Incidents", text: "Requests logged from the portal and tracked to closure.", href: "/real-estate/maintenance" },
      ]}
      faqs={[
        { q: "Do residents need to install anything?", a: "No. The portal opens on any phone, and residents sign in with the details we send them." },
        { q: "Can landlords see their own property only?", a: "Yes. Each landlord or owner sees the units they own: rent, service charge, arrears and statements." },
        { q: "Where do residents sign in?", a: "At resident.payserve.co.ke. Landlords sign in at landlord.payserve.co.ke." },
      ]}
      cta={{ title: "Give residents the answers themselves.", text: "Book a demo and we will walk you through the portal your residents and owners will use." }}
    />
  );
}

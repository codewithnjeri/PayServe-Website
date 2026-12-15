import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductDetail } from "@/components/product-detail";

export const metadata: Metadata = {
  title: "Smart Power Meters Kenya: prepaid or postpaid",
  description: "Smart power meters for Kenyan apartments and commercial buildings: single- or three-phase, prepaid or postpaid, read remotely and paid by M-Pesa.",
  alternates: { canonical: "/smart-meters/power" },
};

export default function SmartPowerMetersPage() {
  return (
    <ProductDetail
      path="/smart-meters/power"
      crumb={<><Link href="/real-estate" className="hover:underline">Real Estate</Link> / <Link href="/smart-meters" className="hover:underline">Smart Meters</Link> / Smart Power Meters</>}
      title={<>Smart power meters that <em className="font-serif italic text-accent-600">bill every watt.</em></>}
      intro="Single-phase and three-phase power meters with remote readings, each meter tied to the right account, and residents paying by M-Pesa, prepaid or postpaid."
      visual={
        <div className="light-island mx-auto aspect-square w-full max-w-md overflow-hidden rounded-3xl border border-line bg-white p-1 shadow-lift">
          <Image src="/images/meters/single-phase-power-meter-payserve.jpg" alt="Single-phase prepaid power meter" width={900} height={900} loading="eager" className="size-full scale-[1.04] object-contain" />
        </div>
      }
      features={[
        { title: "Prepaid or postpaid", text: "Residents buy power credit in advance by M-Pesa, or pay a monthly bill for what they used." },
        { title: "Remote readings", text: "Readings arrive on schedule without anyone reading meters door to door." },
        { title: "Each meter on the right account", text: "A controlled register ties every meter to its unit and account, so bills always land on the right person." },
        { title: "Residents pay by phone", text: "Credit and bills are paid by M-Pesa from any phone, and matched to the unit automatically." },
        { title: "Clear billing periods and tariffs", text: "Set the rate per kWh and the billing period, so every bill is easy to check." },
        { title: "Common areas metered separately", text: "Lighting, lifts and pumps get their own meters, so shared costs can be recovered fairly." },
      ]}
      steps={[
        { title: "Read", text: "The meter sends each unit's kWh reading to PayServe." },
        { title: "Bill", text: "PayServe bills the unit, or sells it credit on prepaid." },
        { title: "Pay", text: "The resident pays by M-Pesa or bank, from any phone." },
        { title: "Match", text: "The payment is matched to the right unit automatically, and the receipt goes out." },
      ]}
      models={[
        { name: "Single-phase prepaid power meter", text: "For apartments and individual units. Residents buy credit by M-Pesa and it loads to the meter.", photo: "/images/meters/single-phase-power-meter-payserve.jpg" },
        { name: "Three-phase prepaid power meter", text: "For shops, offices and other larger loads, with the same prepaid billing as single-phase units.", photo: "/images/meters/three-phase-power-meter-payserve.jpg" },
      ]}
      // From the PayServe power meter and gateway sheet (Quotation Master, page 5).
      specs={{
        title: "PayServe power meters and gateways",
        intro: "RS-485 connects the meters to the local gateway. The gateway sends readings and receives control messages through MQTT over an encrypted connection.",
        rows: [
          ["Single-phase", "DDSY1352. Rated 220 V, 10(60) A, 1,600 imp/kWh."],
          ["Three-phase", "DTSY1352. Rated 3 × 220/380 V, 3 × 10(80) A, 50 Hz, 400 imp/kWh."],
          ["Readings", "Cumulative kWh, voltage, current and power factor, as supported by the model."],
          ["Alerts and control", "Loss-of-communication and overload alerts, and authorised switching where the selected model supports it."],
          ["Gateway", "Supports 32 or more meters, with local data storage and Ethernet or cellular backhaul."],
        ],
        note: "Check the nameplate against the circuit design. Match each meter to its unit, compare the local and remote kWh readings, and test a top-up on a commissioned account.",
      }}
      proof={{
        eyebrow: "In practice",
        title: "500 smart power meters at Altura",
        text: "Altura, a mixed-use development in Upper Hill, runs 500 smart power meters billed through PayServe every month. Invoices go out on time, every payment is matched to its unit, and late payers are spotted early.",
        href: "/stories/altura",
        label: "Read the Altura story",
        photo: "/images/projects/altura-day.jpg",
        photoAlt: "Altura tower, Upper Hill",
      }}
      guide={{ href: "/blog/smart-power-meters-kenya", label: "Read the smart power meter guide" }}
      faqs={[
        { q: "Can residents pay for electricity by M-Pesa?", a: "Yes. Residents buy power credit or pay their electricity bill by M-Pesa, and the payment is matched to their unit." },
        { q: "What happens when prepaid credit runs out?", a: "Residents get a warning before their credit runs low. Agree the house rules on low credit and disconnection with your residents before you switch." },
        { q: "Do shops and offices need different meters?", a: "Often. Larger loads usually need three-phase meters, while apartments use single-phase meters. Both can be prepaid or postpaid." },
      ]}
      cta={{ title: "Talk to us about your power meters.", text: "Tell us how many units and distribution boards you have, and how you bill electricity today, and we will scope the right setup." }}
    />
  );
}

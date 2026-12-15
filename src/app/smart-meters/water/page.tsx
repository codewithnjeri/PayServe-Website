import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductDetail } from "@/components/product-detail";

export const metadata: Metadata = {
  title: "Smart Water Meters Kenya: prepaid or postpaid",
  description: "Smart water meters for Kenyan apartments and estates: prepaid or postpaid, read remotely, billed automatically and every M-Pesa payment matched.",
  alternates: { canonical: "/smart-meters/water" },
};

export default function SmartWaterMetersPage() {
  return (
    <ProductDetail
      path="/smart-meters/water"
      crumb={<><Link href="/real-estate" className="hover:underline">Real Estate</Link> / <Link href="/smart-meters" className="hover:underline">Smart Meters</Link> / Smart Water Meters</>}
      title={<>Smart water meters that <em className="font-serif italic text-accent-600">bill every drop.</em></>}
      intro="Prepaid or postpaid water meters, read remotely and billed automatically, with every M-Pesa and bank payment matched to the right unit."
      visual={
        <div className="light-island mx-auto aspect-square w-full max-w-md overflow-hidden rounded-3xl border border-line bg-white p-1 shadow-lift">
          <Image src="/images/meters/lora-water-meter.jpg" alt="PayServe LoRa smart water meter" width={900} height={900} loading="eager" className="size-full scale-[1.04] object-contain" />
        </div>
      }
      features={[
        { title: "Prepaid or postpaid", text: "Residents buy water credit in advance by M-Pesa, or pay a monthly bill for what they used. Many properties use both." },
        { title: "No manual readings", text: "Readings arrive remotely on schedule, with no missed or estimated months." },
        { title: "Accurate bills", text: "Every drop is measured per unit, so residents pay for what they use, not a share of the building's total." },
        { title: "Common areas metered separately", text: "Common areas and irrigation get their own meters, so shared costs are clear." },
        { title: "Losses show up", text: "Bulk supply is compared against metered use, so a growing gap points to a leak or an unmetered connection." },
        { title: "Unbilled consumption listed", text: "Any water used but not yet billed shows as a list, so nothing slips through." },
      ]}
      steps={[
        { title: "Read", text: "The meter sends each unit's reading to PayServe." },
        { title: "Bill", text: "PayServe bills the unit, or sells it credit on prepaid." },
        { title: "Pay", text: "The resident pays by M-Pesa or bank, from any phone." },
        { title: "Match", text: "The payment is matched to the right unit automatically, and the receipt goes out." },
      ]}
      models={[
        { name: "LoRa smart water meter", text: "A PayServe meter that sends readings over LoRa radio, so nobody has to walk the building to read it.", photo: "/images/meters/lora-water-meter.jpg" },
        { name: "Ultrasonic water meter", text: "Measures flow with ultrasound and shows usage on a digital display, with LoRa connectivity built in.", photo: "/images/meters/ultrasonic-water-meter.jpg" },
      ]}
      // From the PayServe water meter and gateway sheet (Quotation Master, page 3).
      specs={{
        title: "PayServe water meter range",
        intro: "The meter sends its reading by radio to a concentrator, which carries it back to the unit's PayServe account.",
        rows: [
          ["Meter and valve", "DN15, DN20 and DN25 have threaded nylon bodies with a remote valve. The DN50 has a flanged cast-iron body without a valve."],
          ["Nominal flow (Q3)", "4.0 m³/h for DN20, 6.3 m³/h for DN25 and 25 m³/h for DN50."],
          ["Measuring range", "R100. Specified accuracy is ±2% between Q2 and Q3."],
          ["Pressure and enclosure", "PN10–PN16 on threaded models. The DN50 is rated PN10. Meter enclosures are rated IP68."],
          ["Battery and radio", "Replaceable 3.6 V ER26500 lithium cell. Two-way 868 MHz LoRa."],
          ["Gateway backhaul", "Ethernet, Wi-Fi or 4G. The gateway stores up to 30 days of readings at 15-minute intervals."],
        ],
        note: "Match the serial number and opening reading to the unit. Confirm the meter diameter, pressure rating and gateway coverage for the property.",
      }}
      proof={{
        eyebrow: "In practice",
        title: "Running at Northlands Heights",
        text: "Northlands Heights Apartments runs smart water meters on prepaid billing through PayServe, with every transaction posted to Zoho.",
        href: "/stories/northlands-heights",
        label: "Read the Northlands story",
        photo: "/images/projects/northlands-heights.jpg",
        photoAlt: "Northlands Heights Apartments",
      }}
      guide={{ href: "/blog/smart-water-meters-apartments-kenya", label: "Read the smart water meter guide" }}
      faqs={[
        { q: "Can residents pay for water by M-Pesa?", a: "Yes. Residents buy credit or pay their water bill by M-Pesa, and the payment is matched to their unit." },
        { q: "What happens when prepaid credit runs out?", a: "Residents get a warning before their credit runs low. Agree the house rules on low credit with your residents before you switch." },
        { q: "Can we meter common areas separately?", a: "Yes. Common areas and irrigation get their own meters, so shared water costs are visible and fair." },
      ]}
      cta={{ title: "Talk to us about your water meters.", text: "Tell us how many units and common-area points you have, and how you bill water today, and we will scope the right setup." }}
    />
  );
}

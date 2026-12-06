import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Car, ClipboardList, QrCode, Wrench } from "lucide-react";
import { Button, Heading, Section } from "@/components/ui";
import { CtaBand, Faq, PageHero } from "@/components/sections";

// PayServe has published only "integration with parking systems for seamless entry" so far.
// TODO: add PayServe's confirmed parking features (e.g. resident vehicle lists, parking fees, slot allocation)
// once PayServe supplies them. Do not add features here that PayServe has not confirmed.
export const metadata: Metadata = {
  title: "Parking Management: connect parking to gate access",
  description: "Connect your parking barriers to PayServe access control, so residents and pre-registered visitors get in smoothly by car.",
};

const points = [
  { icon: Car, title: "Barriers connected to access control", text: "PayServe integrates with your parking system, so entry by car follows the same access rules as the gate." },
  { icon: QrCode, title: "Visitors arrive by car too", text: "Guests pre-registered by a resident use their QR code or one-time PIN at the parking entrance." },
  { icon: ClipboardList, title: "One record of every entry", text: "Vehicle entries sit in the same access log as the gate, for audits and incidents." },
  { icon: Wrench, title: "Scoped for your property", text: "Barrier hardware and how it connects are agreed for each project before installation." },
];

const faqs = [
  {
    q: "Do we need new barriers?",
    a: "Not necessarily. Parking hardware and its integration are scoped for each property, so we start from what you already have and confirm compatibility.",
  },
  {
    q: "What should we prepare?",
    a: "List your parking entrances and exits, the barrier hardware at each one, who parks there (residents, tenants, visitors) and how guards handle exceptions. Include connectivity and power backup at each barrier.",
  },
  {
    q: "Does it work with visitor management?",
    a: "Yes. Parking connects to the same visitor passes, so a guest a resident has registered can drive in without the guard calling ahead.",
  },
];

export default function ParkingManagementPage() {
  return (
    <>
      <PageHero
        crumb={<><Link href="/real-estate" className="hover:underline">Real Estate</Link> / <Link href="/access-control" className="hover:underline">Security</Link> / Parking Management</>}
        title="Parking management at the gate."
        intro="Connect your parking barriers to PayServe access control, so residents and pre-registered visitors get in smoothly by car, and every entry is on record."
        actions={<>
          <Button href="/book-demo?for=real-estate" variant="accent" className="min-h-14 px-8 text-base">Book a Demo</Button>
          <Button href="/access-control/visitors" variant="outline" className="min-h-14 px-7 text-base">Visitor management</Button>
        </>}
        visual={
          <div className="relative mx-auto aspect-[3/2] w-full max-w-xl overflow-hidden rounded-3xl shadow-lift">
            <Image src="/images/solutions/access-control.jpg" alt="A car at the barrier gate of a residential car park" fill loading="eager" sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </div>
        }
      />

      <Section tone="surface">
        <Heading center eyebrow="Parking management" title="Parking that follows your gate rules" />
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {points.map((p) => (
            <li key={p.title} className="flex gap-5 rounded-3xl border border-line bg-white p-7 shadow-card">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-navy-800 text-white"><p.icon className="size-6" aria-hidden /></span>
              <div>
                <h2 className="text-xl font-extrabold">{p.title}</h2>
                <p className="mt-2 leading-relaxed text-body">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Faq id="faq" title="Planning parking for your property" items={faqs} />

      <CtaBand demoHref="/book-demo?for=real-estate" title="Talk to us about your parking." text="Tell us how many entrances and barriers you have, and who parks there, and we will scope the right setup." />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BellRing, Building2, ClipboardList, Clock, ParkingCircle, QrCode } from "lucide-react";
import { Button, Heading, Pill, Section, TextLink } from "@/components/ui";
import { QrPass } from "@/components/visuals";
import { CtaBand, Faq, PageHero } from "@/components/sections";

// Copy follows PayServe's published Visitor & Access Control Management page.
export const metadata: Metadata = {
  title: "Visitor Management: QR access for properties",
  description: "Coordinate visitor registration, QR entry approvals and access records for apartments, gated communities and commercial buildings.",
  alternates: { canonical: "/access-control/visitors" },
};

const features = [
  { icon: QrCode, title: "Pre-registration with QR codes", text: "Residents register visitors ahead of time, and each guest gets a QR code or one-time PIN to show at the gate." },
  { icon: Clock, title: "Passes expire on their own", text: "Access is revoked automatically after the visit, so old passes cannot be reused." },
  { icon: BellRing, title: "Arrival alerts", text: "Track visitors as they arrive, and notify the resident when their guest is at the gate." },
  { icon: ClipboardList, title: "Visitor history for audits", text: "Every visit is logged, so management has a full record for reports and incidents." },
  { icon: Building2, title: "One visit, every gate", text: "When a visitor enters through one gate, every other gate knows. They can leave by whichever gate suits them, and the guard there sees who they are and who they visited. Works across several buildings from one platform." },
  { icon: ParkingCircle, title: "Works with parking", text: "Connects with parking systems, so pre-registered visitors get in smoothly by car too." },
];

const faqs = [
  {
    q: "What should we prepare before implementation?",
    a: "List your gates, access hardware, guard stations, resident approval rules and visitor categories. Agree how registrations, approvals, entry records and exceptions will be handled before going live.",
  },
  {
    q: "Does the software replace our gate hardware?",
    a: "No. Access hardware and its integration are scoped for each property. Confirm compatibility, connectivity, power backup and the guard procedure for interruptions as part of the project.",
  },
  {
    q: "Can a visitor leave through a different gate?",
    a: "Yes. An entry at one gate is shared with every other gate on the property, so the visitor can leave by whichever gate they like. The guard at that gate can see when they came in and who they visited, and their exit is recorded.",
  },
  {
    q: "Which properties is it for?",
    a: "Apartments, gated communities, commercial buildings and mixed-use developments, anywhere guards check visitors at a gate or reception.",
  },
];

export default function VisitorManagementPage() {
  return (
    <>
      <PageHero
        crumb={<><Link href="/real-estate" className="hover:underline">Real Estate</Link> / <Link href="/access-control" className="hover:underline">Security</Link> / Visitor Management</>}
        title="Visitor management for your property."
        intro="Coordinate visitor registration, QR entry approvals and access records for apartments, gated communities and commercial buildings."
        actions={<>
          <Button href="/book-demo?for=real-estate" variant="accent" className="min-h-14 px-8 text-base">Book a Demo</Button>
          <Button href="/access-control#how" variant="outline" className="min-h-14 px-7 text-base">See how it works</Button>
        </>}
        visual={<div className="flex justify-center"><QrPass className="scale-110" /></div>}
      />

      <Section tone="surface">
        <Heading center eyebrow="Visitor management" title="Every visitor, expected and on record" />
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <li key={f.title} className="rounded-3xl border border-line bg-white p-7 shadow-card">
              <span className="grid size-12 place-items-center rounded-2xl bg-accent text-navy-950"><f.icon className="size-6" aria-hidden /></span>
              <h2 className="mt-5 text-xl font-extrabold">{f.title}</h2>
              <p className="mt-2 leading-relaxed text-body">{f.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative h-80 overflow-hidden rounded-3xl shadow-lift">
            <Image src="/images/solutions/guards.jpg" alt="A guard at the Northlands Heights gate scans a visitor's QR pass" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
          </div>
          <div>
            <Heading eyebrow="Proof" title="Running at Northlands Heights" intro="QR visitor access runs at Northlands Heights Apartments, a community of more than 1,000 homes." />
            <TextLink href="/stories/northlands-heights" className="mt-6">Read the Northlands story</TextLink>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Gated communities", "Residential buildings", "Commercial buildings", "Mixed-use developments"].map((t) => <Pill key={t}>{t}</Pill>)}
            </div>
          </div>
        </div>
      </Section>

      <Faq id="faq" title="Planning visitor access for your property" items={faqs} />

      <CtaBand demoHref="/book-demo?for=real-estate" title="Talk to us about your visitors." text="Tell us about your gates, guards and how residents approve guests, and we will scope the right setup." />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClipboardList, QrCode, ScanLine, UserPlus } from "lucide-react";
import { Button, cx, Heading, Pill, Section, TextLink } from "@/components/ui";
import { ImageSlot, QrPass } from "@/components/visuals";
import { CtaBand, PageHero } from "@/components/sections";

export const metadata: Metadata = {
  title: "Visitor and Access Control for Kenyan properties",
  description: "Visitor and access control for Kenyan apartments, estates and offices: residents invite guests by QR code or one-time PIN, guards verify them in seconds, and every entry is logged.",
};

const steps = [
  { icon: UserPlus, title: "Invite", text: "A resident adds a guest in the app.", photo: { src: "/images/solutions/residents-invite.jpg", alt: "Inviting a guest in the PayServe app", pos: "object-[center_30%]" } },
  { icon: QrCode, title: "Share", text: "The guest receives a QR code or one-time PIN.", photo: { src: "/images/solutions/gated-communities.jpg", alt: "A guest's phone showing a QR pass at the Northlands Heights gate", pos: "object-[85%_center]" } },
  { icon: ScanLine, title: "Verify", text: "The guard scans or enters it at the gate, and the resident is notified on arrival.", photo: { src: "/images/solutions/access-control.jpg", alt: "A car at the barrier gate of a residential car park", pos: "object-center" } },
  { icon: ClipboardList, title: "Log", text: "The pass expires after the visit, and every entry is recorded.", photo: { src: "/images/solutions/gate-log-screen.jpg", alt: "PayServe gate log listing every entry by time, gate and method", pos: "object-center" } },
];

const roles = [
  { who: "Residents", text: "Invite guests in seconds and know when they arrive.", shot: "Screenshot: resident inviting a guest", photo: { src: "/images/solutions/residents-invite.jpg", alt: "A resident invites a guest in the PayServe app: the guest's QR pass, ready to share on WhatsApp, and an alert that he has arrived", pos: "object-[center_30%]" } },
  { who: "Guards", text: "Know who is expected, verify visitors in seconds, and see who is inside from any gate, so visitors can leave by whichever gate they like.", shot: "Screenshot: guard's list of expected visitors", photo: { src: "/images/solutions/guards.jpg", alt: "A guard at the Northlands Heights gate scans a visitor's QR pass on her phone" } },
  { who: "Management", text: "A full gate history for audits and incidents.", shot: "Screenshot: gate log by date", photo: { src: "/images/solutions/gate-log.jpg", alt: "PayServe gate log on the management office screens: every entry by time, gate and method, with today's incidents" } },
];

export default function AccessControlPage() {
  return (
    <>
      <PageHero
        crumb={<><Link href="/real-estate" className="hover:underline">Real Estate</Link> / Security</>}
        title="Secure gate access for properties."
        intro="Residents invite guests from their phone, guards verify them in seconds, and every entry is logged."
        actions={<>
          <Button href="/book-demo?for=real-estate" variant="accent" className="min-h-14 px-8 text-base">Book a Demo</Button>
          <Button href="#how" variant="outline" className="min-h-14 px-7 text-base">See how it works</Button>
        </>}
        visual={<div className="flex justify-center"><QrPass className="scale-110" /></div>}
      />

      <Section id="how" tone="surface">
        <Heading center eyebrow="How it works" title="Four steps at the gate" />
        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="flex flex-col rounded-3xl bg-navy-900 p-7 text-white shadow-card">
              <div className="flex items-center justify-between">
                <span className="grid size-14 place-items-center rounded-2xl bg-accent text-navy-950"><s.icon className="size-6" /></span>
                <span className="font-display text-4xl font-extrabold text-white/20">{i + 1}</span>
              </div>
              <h2 className="mt-6 text-xl font-extrabold text-white">{s.title}</h2>
              <p className="mt-2 flex-1 leading-relaxed text-white/80">{s.text}</p>
              <div className="relative mt-5 h-40 shrink-0 overflow-hidden rounded-2xl">
                <Image src={s.photo.src} alt={s.photo.alt} fill sizes="(min-width: 1024px) 260px, (min-width: 768px) 45vw, 90vw" className={cx("object-cover", s.photo.pos)} />
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <Heading eyebrow="Everyone at the gate" title="For everyone at the gate" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {roles.map((r, i) => (
            <div key={r.who} className="overflow-hidden rounded-3xl border border-line">
              {"photo" in r && r.photo ? (
                <div className="relative h-48 overflow-hidden"><Image src={r.photo.src} alt={r.photo.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className={cx("object-cover", "pos" in r.photo && r.photo.pos)} /></div>
              ) : (
                <ImageSlot label={r.shot} icon={i === 0 ? "phone" : "gate"} tone={i} className="h-48 rounded-none" />
              )}
              <div className="p-7">
                <h3 className="text-xl font-extrabold">{r.who}</h3>
                <p className="mt-2 leading-relaxed text-body">{r.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl bg-navy-900 p-10 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">Proof</p>
            <p className="mt-4 font-display text-2xl font-bold leading-snug">QR visitor access runs at Northlands Heights Apartments, a community of more than 1,000 homes.</p>
            <TextLink light href="/real-estate#case" className="mt-6">Read the Northlands story</TextLink>
          </div>
          <div className="flex flex-col justify-center">
            <Heading eyebrow="Who it is for" title="Built for properties with a gate" />
            <div className="mt-6 flex flex-wrap gap-3">
              {["Gated communities", "Residential buildings", "Offices and commercial buildings", "Mixed-use developments"].map((t) => <Pill key={t}>{t}</Pill>)}
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <Heading eyebrow="More security" title="Visitors and parking" />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {[
            { href: "/access-control/visitors", title: "Visitor Management", text: "Pre-register guests, let them in by QR code or PIN, and keep a full visitor history." },
            { href: "/access-control/parking", title: "Parking Management", text: "Connect your parking barriers to gate access, so residents and visitors get in smoothly by car." },
          ].map((c) => (
            <Link key={c.href} href={c.href} className="group rounded-3xl border border-line bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-lift">
              <h3 className="text-2xl font-extrabold">{c.title}</h3>
              <p className="mt-2 leading-relaxed text-body">{c.text}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-navy-800">Learn more <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span></span>
            </Link>
          ))}
        </div>
      </Section>

      <CtaBand demoHref="/book-demo?for=real-estate" title="Talk to us about your gate." text="Tell us how many units and entry points you have, and we will show you the right setup." />
    </>
  );
}

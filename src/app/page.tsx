import type { Metadata } from "next";
import Image from "next/image";
import loraWaterMeter from "../../public/images/meters/lora-water-meter.jpg";
import Link from "next/link";
import { StoryCard } from "@/components/story-card";
import { HeroSlider } from "@/components/hero-slider";
import { stories } from "@/content/stories";
import {
  ArrowRight, Award, BarChart3, Bell, Building2, CheckCircle2, FileText, HandCoins, Headphones, Landmark, Layers, LifeBuoy, MessageSquare, Receipt, Rocket, ShieldCheck, Truck, Umbrella, Wallet, Warehouse, Briefcase,
} from "lucide-react";
import { Button, CheckList, Container, cx, Heading, Section, TextLink } from "@/components/ui";
import { AgingDashboard, ImageSlot, MeterTile, QrPass, RentRoll } from "@/components/visuals";
import {
  BlogStrip, CtaBand, Faq, IntegrationsMarquee, ReminderSchedule, TrustMarquee,
} from "@/components/sections";
import { Carousel } from "@/components/interactive";
import { faqs, insightBullets, collectBullets, site } from "@/lib/site";
import { posts } from "@/content/posts";
import { newsArticles } from "@/content/media-coverage";

// Title and description come from the root layout (the old site's wording, which Google already ranks).
export const metadata: Metadata = { alternates: { canonical: "/" } };

const realEstateSolutions = [
  { group: "Metering and billing", title: "Smart Water Meters", head: "Bill every drop.", text: "Prepaid or postpaid water meters, read remotely and billed automatically. Common areas and irrigation are metered separately, and bulk supply is checked against metered use, so losses show up.", proof: "1,024 meters at Northlands Heights Apartments", href: "/smart-meters/water", cta: "Smart water meters", icon: "water" as const, backdrop: loraWaterMeter },
  { group: "Metering and billing", title: "Smart Power Meters", head: "Bill every watt.", text: "Smart power meters with remote readings, each one tied to the right account. Residents pay by phone and get clear bills.", proof: "500 meters at Altura, Upper Hill", href: "/smart-meters/power", cta: "Smart power meters", icon: "power" as const, backdrop: "/images/meters/single-phase-power-meter-payserve.jpg" },
  { group: "Metering and billing", title: "Rent Collection", head: "Bill every tenant.", text: "Bill rent and service charge from each tenant's start date, remind tenants automatically with PayServe Collect, and match every M-Pesa and bank payment to the right unit.", proof: "Service charge billed from each owner's handover date at Northlands Heights", href: "/real-estate/rent-collection", cta: "Rent and service charge billing", icon: "building" as const, image: "/images/solutions/rent-collection.jpg", focus: "object-[center_45%]" },
  { group: "Security", title: "Access Control", head: "Secure every gate.", text: "Residents register guests from their phone, guests enter with a QR code or one-time PIN, passes expire after the visit, and every entry is logged.", proof: "QR visitor access at Northlands Heights", href: "/access-control", cta: "Access control", icon: "gate" as const, image: "/images/solutions/access-control.jpg" },
  { group: "Property operations", title: "Maintenance", head: "Track every repair.", text: "Residents log requests from the resident portal. Your team assigns, tracks and closes each one, with every incident on record.", proof: "Every incident on record", href: "/real-estate/maintenance", cta: "Maintenance", icon: "repair" as const, image: "/images/solutions/maintenance-door-repair.webp" },
];

// The four stories the home page shows (from the 17 December developer handoff).
const homeStories = ["volaire-apartments", "northlands-heights", "altura", "lavington-five-roads-association"]
  .map((slug) => stories.find((s) => s.slug === slug))
  .filter((s): s is (typeof stories)[number] => Boolean(s));

const stats = [
  { value: site.unitsBilled, label: "units billed on PayServe in Kenya" },
  { value: "KES 1bn+", label: "in payments processed through PayServe" },
  { value: "10,000+", label: "invoices sent every month" },
  { value: "95%", label: "of invoices paid on time, up from 70% before PayServe" },
];

// Client photo tiles under the proof numbers. Photos live in public/images/projects.
const clients = [
  { name: "Altura", type: "Mixed-use", photo: "/images/projects/altura.jpg" },
  { name: "Sarit Centre", type: "Commercial", photo: "/images/projects/sarit-centre.jpg" },
  { name: "Yaya Centre", type: "Commercial", photo: "/images/projects/yaya-center.jpg" },
  { name: "JJ Tower", type: "Mixed-use", photo: "/images/projects/jj-tower.jpg" },
  { name: "Mumwe Gardens", type: "Gated community", photo: "/images/projects/mumwe-gardens.jpg" },
];

const problems = [
  "Invoices go out late, because month-end never leaves you enough time.",
  "You make the same awkward call to the same customer, every month.",
  "Money lands with no reference, and you spend days working out who paid.",
  "By the time you know who hasn't paid, it's too late to ask nicely.",
];

const steps = [
  { n: 1, title: "Bill", text: "Create invoices in bulk or on a schedule and send them out on the same day, every time.", icon: FileText, image: { src: "/images/solutions/step-bill.jpg", alt: "PayServe invoice run on a tablet: 1,248 invoices ready to send, with rent, service charge and water on a recurring schedule" } },
  { n: 2, title: "Remind", text: "PayServe Collect sends reminders by SMS, WhatsApp and email before and after the due date, each with a Pay now link, so nobody has to chase.", icon: Bell, image: { src: "/images/solutions/step-remind.jpg", alt: "PayServe Collect on a tablet: one invoice's reminders by SMS, WhatsApp and email, with the WhatsApp message and its Pay now button" } },
  { n: 3, title: "Collect", tag: "optional", text: "Let PayServe collect by M-Pesa and bank, with every payment matched and receipted. Or keep your own Paybill.", icon: HandCoins, image: { src: "/images/solutions/step-collect.jpg", alt: "PayServe collections on a tablet: M-Pesa and bank payments, each matched to its invoice with a receipt sent, and a choice of PayServe or your own Paybill" } },
  { n: 4, title: "Track", text: "See what you billed against what was paid, and which accounts are overdue.", icon: BarChart3, image: { src: "/images/solutions/step-track.jpg", alt: "PayServe report on a tablet: KES 18.4M billed against KES 16.9M collected in December, a month-by-month chart, and the overdue accounts" } },
];

const builtFor: { title: string; text: string; href: string; icon: typeof Building2; image?: string }[] = [
  { title: "Real Estate", text: "Rent, service charge, utilities and property operations, plus smart meters", href: "/real-estate", icon: Building2, image: "/images/solutions/built-for-real-estate.jpg" },
  { title: "Distribution and Wholesale", text: "Every order and retailer account invoiced and followed up", href: "/invoicing/industries#distribution", icon: Warehouse, image: "/images/solutions/built-for-distribution.jpg" },
  { title: "Logistics and Freight", text: "Every shipment invoiced and every recharge followed up", href: "/invoicing/industries#logistics", icon: Truck, image: "/images/solutions/built-for-logistics.jpg" },
  { title: "Security Services", text: "Monthly contract invoices for every client site", href: "/invoicing/industries#security", icon: ShieldCheck, image: "/images/solutions/built-for-security.jpg" },
  { title: "Professional and B2B Services", text: "Retainers and project fees, billed and followed up", href: "/invoicing/industries#professional", icon: Briefcase, image: "/images/solutions/built-for-professional.jpg" },
  { title: "Insurance", text: "Premiums and instalments invoiced and followed up before renewal", href: "/invoicing/industries#insurance", icon: Umbrella },
];

const why = [
  { title: "M-Pesa integration", text: "Customers pay by Paybill, Till or a Pay now prompt. Money goes straight to your own Paybill and is matched to the right invoice in real time.", icon: Wallet },
  { title: "Bank integration", text: "Transfers, RTGS, EFT and PesaLink payments from KCB, Equity, Co-op, NCBA and Absa are matched automatically, with no manual reconciliation.", icon: Landmark },
  { title: "Nothing slips through", text: "Every invoice is tracked until it is paid.", icon: CheckCircle2 },
  { title: "Start small", text: "Begin with invoicing; add collections when you are ready.", icon: Layers },
  { title: "Your books stay current", text: "Invoices and payments post to QuickBooks Online, Sage, Zoho Books, SAP or Odoo.", icon: Receipt },
  { title: "Local support", text: "Talk to a real team on WhatsApp, phone or ticket.", icon: Headphones },
  { title: "eTIMS compliant", text: "Every invoice goes through KRA eTIMS.", icon: ShieldCheck },
  { title: "Live in 7 days", text: "We import your customers and open invoices, and train your team.", icon: Rocket },
];

function SolutionVisual({ i }: { i: number }) {
  if (i === 0) return <MeterTile kind="water" />;
  if (i === 1) return <MeterTile kind="power" />;
  if (i === 2) return <RentRoll rows={3} className="w-80" />;
  if (i === 3) return <QrPass />;
  return null;
}

export default function Home() {
  return (
    <>
      {/* 01 · Hero */}
      {/* One screen tall (less the 73px header), with the trust strip pinned to the bottom so the logos show on every device. */}
      <section className="relative flex min-h-[calc(100svh-73px)] flex-col overflow-hidden border-b border-line bg-white">
        <div className="relative flex flex-1 items-center">
          <Container className="pb-6 pt-6 sm:pb-10 sm:pt-10 lg:py-[clamp(1rem,4svh,2.5rem)]">
            <div className="max-w-2xl lg:w-1/2 lg:max-w-[38rem]">
              <HeroSlider />
            </div>
          </Container>
        </div>

        <div className="relative bg-white">
          <Container className="pb-3 pt-2 sm:pb-5 sm:pt-4">
            <p className="text-center font-display text-base font-bold text-ink sm:text-lg">Trusted by leading African companies</p>
            <div className="mt-1 sm:mt-3"><TrustMarquee /></div>
          </Container>
        </div>
      </section>

      {/* What do you need? */}
      <section className="bg-white">
        <Container className="pb-4 pt-12">
          <h2 className="text-2xl font-bold">The Operating Layer for Real Estate Revenue Assurance</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {[
              { tag: "For property", title: "PayServe for Real Estate", text: "Rent, service charge, smart meters and access control.", href: "/real-estate", cta: "Explore Real Estate", dark: true },
              { tag: "Collections", title: "Payments and Collections", text: "Match M-Pesa and bank payments to open invoices.", href: "/invoicing/collections", cta: "Explore Payments and Collections", dark: false },
              { tag: "Revenue assurance", title: "Property billing and reconciliation", text: "Trace charges and receipts from handover to the owner statement.", href: "/revenue-assurance", cta: "Explore revenue assurance", dark: true },
              { tag: "Business", title: "PayServe Collect", text: "Invoices out on time, automatic reminders, payments matched.", href: "/invoicing", cta: "Explore PayServe Collect", dark: false },
            ].map((c) => (
              <Link key={c.title} href={c.href} className={cx("group rounded-2xl p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-lift", c.dark ? "bg-navy-900 text-white hover:bg-navy-800 dark:border dark:border-line dark:bg-surface" : "bg-accent text-navy-950 hover:brightness-105")}>
                <span className={cx("text-[11px] font-bold uppercase tracking-[0.14em]", c.dark ? "text-accent" : "text-navy-950/75")}>{c.tag}</span>
                <span className={cx("mt-1.5 block font-display text-lg font-bold", c.dark ? "text-white" : "text-navy-950")}>{c.title}</span>
                <span className={cx("mt-1 block text-sm", c.dark ? "text-white/80" : "text-navy-950/85")}>{c.text}</span>
                <span className={cx("mt-3 inline-flex items-center gap-1 text-sm font-semibold underline-offset-4 group-hover:underline", c.dark ? "text-accent" : "text-navy-950")}>{c.cta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <li className="flex items-center gap-1.5"><CheckCircle2 className="size-4 text-accent-600" /> Live in 7 days</li>
            <li className="flex items-center gap-1.5"><CheckCircle2 className="size-4 text-accent-600" /> We import your customers for you</li>
            {/* TODO: add a "Watch a 2-minute tour" link here once the tour video exists. */}
          </ul>
        </Container>
      </section>

      {/* 02 · Real estate solutions: RealPage-style pillar cards */}
      <Section id="real-estate" className="pt-10! sm:pt-12!">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading
            eyebrow="Real estate solutions"
            title="Collect rent without the awkward conversations."
            intro="Smart meters and rent collection, plus gate security and maintenance, for developers, property managers and estates. Most property platforms stop at rent. PayServe also runs your meters and your gate."
          />
          <Button href="/real-estate" variant="outline">Explore real estate solutions</Button>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {realEstateSolutions.map((s, i) => (
            <article key={s.title} className={cx("group flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition-all hover:-translate-y-1 hover:shadow-lift", i < 2 ? "lg:col-span-3" : "lg:col-span-2")}>
              {"image" in s && s.image ? (
                <div className={cx("relative overflow-hidden", i < 2 ? "h-64" : "h-52")}>
                  <Image src={s.image} alt={s.title} fill sizes="(min-width: 1024px) 420px, 100vw" className={cx("object-cover transition-transform duration-500 group-hover:scale-105", "focus" in s && s.focus)} />
                </div>
              ) : (
                "backdrop" in s && s.backdrop ? (
                  <div className="light-island grid h-64 grid-cols-[minmax(0,1fr)_44%] items-center gap-1 overflow-hidden border-b border-line bg-white pl-2 sm:pl-5">
                    <div className="min-w-0 [&>*]:w-full [&>*]:max-w-64 [&>*]:shadow-lift">
                      <SolutionVisual i={i} />
                    </div>
                    <div className="relative h-full overflow-hidden">
                      <Image
                        src={s.backdrop}
                        alt={s.title}
                        fill
                        sizes="(min-width: 768px) 22vw, 44vw"
                        className={cx(
                          "object-contain",
                          s.icon === "power" && "scale-[1.04] transition-transform duration-500 group-hover:scale-[1.07]",
                        )}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="relative">
                    <ImageSlot label={`Photo: ${s.title}`} icon={s.icon} tone={i} className={cx("rounded-none", i < 2 ? "h-64" : "h-52")} />
                    <div className={cx("absolute inset-0 flex items-center justify-center p-6 [&>*]:transition-transform", i < 2 ? "[&>*]:scale-[0.85] group-hover:[&>*]:scale-90" : "[&>*]:scale-[0.62] group-hover:[&>*]:scale-[0.66]")}>
                      <SolutionVisual i={i} />
                    </div>
                  </div>
                )
              )}
              <div className="flex flex-1 flex-col p-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{s.group} · {s.title}</p>
                <h3 className="mt-2 text-2xl font-extrabold">{s.head}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-body">{s.text}</p>
                <p className="mt-5 rounded-xl bg-accent-50 px-4 py-3 text-sm font-semibold text-[#8a4f00]">{s.proof}</p>
                <TextLink href={s.href} className="mt-5">{s.cta}</TextLink>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* 03 · Proof */}
      <section className="border-y border-line bg-white relative overflow-hidden py-20 sm:py-24">
        <Container className="relative">
          <Heading center eyebrow="Proof" title="Trusted where billing is hardest" />
          {/* navy figures band, like the "868 MHz / IP68 / 12 months" strip in the PayServe quotation */}
          <dl className="mt-14 grid gap-8 rounded-2xl bg-navy-900 px-8 py-10 text-white sm:grid-cols-2 lg:grid-cols-4 lg:px-12">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-serif text-5xl font-normal">{s.value}</dd>
                <dd className="mt-3 text-sm leading-relaxed text-white/75">{s.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 flex items-center justify-center gap-2 font-display font-bold text-navy-900"><Award className="size-5 text-accent-600" aria-hidden /> PropTech Award</p>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5" aria-label="PayServe clients">
            {clients.map((c) => (
              <li key={c.name} className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-navy-900 shadow-card last:col-span-2 last:aspect-[2/1] sm:last:col-span-1 sm:last:aspect-[4/5]">
                <Image src={c.photo} alt={c.name} fill sizes="(min-width: 1024px) 230px, (min-width: 640px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="font-display text-lg font-extrabold leading-tight">{c.name}</p>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent">{c.type}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Client stories */}
      <Section id="stories">
        <Heading eyebrow="Client stories" title={`The engine that bills ${site.unitsBilled} units runs invoicing for any business.`} />
        <Carousel label="Client stories" className="mt-4">
          {homeStories.map((s, i) => (
            <StoryCard key={s.slug} story={s} large={i === 0} className="w-[88%] shrink-0 snap-start sm:w-[60%] lg:w-[46%]" />
          ))}
        </Carousel>
        <TextLink href="/projects#directory" className="mt-6">See all {stories.length} stories</TextLink>
      </Section>

      {/* 04 · The problem */}
      <Section tone="surface">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Heading eyebrow="The problem" title="You sent the reminder. You made the call. You waited. Again." />
          <div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {problems.map((p) => (
                <li key={p} className="rounded-2xl border border-line bg-white p-6 leading-relaxed text-body">
                  <MessageSquare className="mb-3 size-6 text-accent" aria-hidden />{p}
                </li>
              ))}
            </ul>
            <p className="mt-6 font-display text-xl font-bold text-navy-900">PayServe does the chasing, so you don&apos;t have to.</p>
          </div>
        </div>
      </Section>

      {/* 05 · How it works */}
      <Section id="how">
        <Heading center eyebrow="How it works" title="From invoice to paid" intro="Start with invoicing. Add collections when you are ready." />
        <ol className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-8 hidden h-0.5 bg-gradient-to-r from-navy-100 via-accent/60 to-navy-100 lg:block" aria-hidden />
          {steps.map((s) => (
            <li key={s.n} className="relative flex flex-col rounded-3xl bg-navy-900 p-7 text-white shadow-card">
              <span className="relative grid size-16 place-items-center rounded-2xl bg-accent text-navy-950"><s.icon className="size-7" /></span>
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-white/60">Step {s.n}</p>
              <h3 className="mt-1 text-xl font-extrabold text-white">{s.title} {s.tag && <span className="ml-1 rounded-full bg-white/15 px-2 py-0.5 align-middle text-[11px] font-semibold uppercase text-white/80">{s.tag}</span>}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-white/80">{s.text}</p>
              {"image" in s && s.image && (
                <div className="relative mt-5 h-40 shrink-0 overflow-hidden rounded-2xl">
                  <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 1024px) 280px, (min-width: 768px) 45vw, 90vw" className="object-cover" />
                </div>
              )}
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center"><TextLink href="/invoicing">See how it works</TextLink></div>
      </Section>

      {/* 06 · PayServe Collect */}
      <section className="border-y border-line bg-white py-20 sm:py-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Heading eyebrow="PayServe Collect" title="PayServe Collect does the chasing for you." intro="Most late payments come from invoices nobody followed up. PayServe Collect sends reminders on the schedule you set, flags overdue accounts and tracks every shilling you billed until it is paid." />
            <CheckList items={collectBullets} className="mt-8" />
            <Button href="/invoicing/collect" variant="accent" className="mt-9">Explore PayServe Collect <ArrowRight className="size-4" /></Button>
          </div>
          <ReminderSchedule />
        </Container>
      </section>

      {/* 07 · Late-payer insights */}
      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative order-2 flex justify-center overflow-hidden rounded-[2rem] bg-surface p-8 sm:justify-start sm:p-12 lg:order-1">
            <Image src="/images/solutions/late-payers.jpg" alt="" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-navy-950/25" aria-hidden />
            <div className="relative"><AgingDashboard /></div>
          </div>
          <div className="order-1 lg:order-2">
            <Heading eyebrow="Late payers" title="Spot late payers before month-end." intro="Manual reconciliation tells you who didn't pay after the chance to act has passed. PayServe shows you as payments arrive." />
            <CheckList items={insightBullets} className="mt-8" />
            <TextLink href="/invoicing/reporting" className="mt-8">See reporting</TextLink>
          </div>
        </div>
      </Section>

      {/* 08 · Built for */}
      <Section tone="surface">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading eyebrow="Built for" title="Built for businesses that send a lot of invoices." />
          <TextLink href="/invoicing/industries">Every business we work with</TextLink>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {builtFor.map((b) => (
            <Link key={b.title} href={b.href} className={cx("group relative isolate flex flex-col overflow-hidden rounded-2xl border p-6 transition-all hover:-translate-y-1 hover:border-navy-800 hover:shadow-lift", b.image ? "border-transparent text-white" : "border-line bg-white")}>
              {b.image && (
                <>
                  <Image src={b.image} alt="" fill sizes="(min-width: 1024px) 260px, (min-width: 640px) 50vw, 100vw" className="-z-20 object-cover object-[center_65%] transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-950/55 via-navy-950/65 to-navy-950/85" aria-hidden />
                </>
              )}
              <b.icon className={cx("size-8", b.image ? "text-white" : "text-navy-800")} aria-hidden />
              <h3 className="mt-5 font-bold">{b.title}</h3>
              <p className={cx("mt-2 flex-1 text-sm leading-relaxed", b.image ? "text-white/85" : "text-body")}>{b.text}</p>
              <ArrowRight className="mt-4 size-5 text-accent transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          ))}
        </div>
      </Section>

      {/* 09 · Payments */}
      <Section>
        <Heading eyebrow="Payments" title="Every shilling, matched." intro="Choose Invoicing and Collections, and PayServe connects to M-Pesa and Kenya's major banks. Payments are matched to the right account, receipts go out automatically, and your finance team reviews instead of retyping." />
        <div className="mt-12">
          <IntegrationsMarquee withBanks />
        </div>
        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-navy-100 bg-navy-50 p-6 sm:flex-row sm:items-center">
          <ShieldCheck className="size-10 shrink-0 text-navy-800" aria-hidden />
          <p className="text-body"><b className="text-ink">KRA eTIMS, built in.</b> Every invoice is issued through eTIMS, so your customers can claim the expense and your business stays compliant.</p>
        </div>
      </Section>

      {/* 10 · Why PayServe */}
      <Section tone="surface">
        <Heading center eyebrow="Why PayServe" title="Why businesses switch to PayServe" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {why.map((w) => (
            <div key={w.title} className="flex gap-4 rounded-2xl bg-navy-900 p-6 text-white shadow-card">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent text-navy-950"><w.icon className="size-6" /></span>
              <div><h3 className="font-bold text-white">{w.title}</h3><p className="mt-1 text-white/80">{w.text}</p></div>
            </div>
          ))}
        </div>
      </Section>

      <section className="border-t border-line bg-white py-12">
        <Container>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-3xl text-ink">PayServe in the news</h2>
            <TextLink href="/media-coverage">View all coverage</TextLink>
          </div>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2">
            {newsArticles.slice(0, 2).map(({ publisher, title, href }) => (
              <li key={href} className="border-t border-line pt-4">
                <p className="text-sm font-bold text-label">{publisher}</p>
                <h3 className="mt-2 text-xl leading-snug text-navy-900">
                  <a href={href} className="hover:underline">{title}</a>
                </h3>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 11 · Blog */}
      <BlogStrip title="Guides for getting paid on time" posts={[posts.paid, posts.meters, posts.water]} />

      {/* 12 · Questions */}
      <Faq items={[faqs.billManager, faqs.collect, faqs.integrations, faqs.start, faqs.pricing, faqs.etims]} />

      {/* Support: anyone with a problem can raise a ticket, no account needed */}
      <section className="border-y border-line bg-white py-12">
        <Container className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent text-navy-950"><LifeBuoy className="size-6" aria-hidden /></span>
            <div>
              <h2 className="text-2xl font-extrabold">Having a problem with PayServe?</h2>
              <p className="mt-1 max-w-xl text-body">Raise a ticket and it goes straight to our support team. No account needed. Urgent problems go to the on-call team.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/support-resources/tickets/new" variant="accent" className="min-h-12 px-7">Raise a ticket</Button>
            <Button href="/support-resources/tickets" variant="outline" className="min-h-12 px-6">Track a ticket</Button>
          </div>
        </Container>
      </section>

      {/* 13 · Closing CTA */}
      <CtaBand title="Stop chasing. Start getting paid." text="Book a demo. Tell us how many invoices you send each month, and we will show you how PayServe gets them paid on time." />
    </>
  );
}

import type { Metadata } from "next";
import { Button, Heading, Section } from "@/components/ui";
import { CtaBand, FeatureCard, PageHero } from "@/components/sections";
import { site } from "@/lib/site";
import { MailAppIcon, PhoneAppIcon, WhatsAppIcon } from "@/components/app-icons";
import { AddressMenu } from "@/components/layout/AddressMenu";

export const metadata: Metadata = {
  title: "About PayServe",
  description: "Invoicing, reminders and collections for businesses that send a lot of invoices, plus smart meters and access control for property.",
  alternates: { canonical: "/about" },
};

// Uses only copy that already appears elsewhere on the site.
// TODO: add PayServe's story, team and history once PayServe supplies them.
export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="Company · About"
        title="About PayServe"
        intro="PayServe Limited provides property management software, smart metering and revenue assurance in Kenya. PayServe Real Estate connects property operations with billing. PayServe Collect matches incoming bank and M-Pesa payments to invoices."
        actions={<Button href="/book-demo" variant="accent" className="min-h-14 px-8 text-base">Book a Demo</Button>}
        stats={[{ value: site.unitsBilled, label: "units already billed on PayServe across East Africa" }]}
      />

      <Section>
        <Heading eyebrow="What we do" title="Invoicing that gets you paid on time" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <FeatureCard
            title="For every business"
            text="Invoicing, reminders and collections for businesses that send a lot of invoices."
            href="/invoicing"
            linkLabel="See invoicing"
          />
          <FeatureCard
            title="For real estate"
            text="Smart meters and access control for property, billed and collected through the same engine."
            href="/real-estate"
            linkLabel="See real estate"
          />
        </div>
      </Section>

      <Section tone="surface">
        <Heading eyebrow="Find us" title="Talk to the team" />
        <ul className="mt-8 space-y-4 text-body">
          <li><AddressMenu below /></li>
          <li><a href={`tel:${site.phone.replace(/\s/g, "")}`} aria-label={`Call PayServe on ${site.phone}`} className="flex items-center gap-3 hover:text-navy-800"><PhoneAppIcon />{site.phone}</a></li>
          <li><a href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp us: chat with PayServe on WhatsApp" className="flex items-center gap-3 hover:text-navy-800"><WhatsAppIcon />WhatsApp us</a></li>
          <li><a href={`mailto:${site.salesEmail}`} aria-label={`Email PayServe sales at ${site.salesEmail}`} className="flex items-center gap-3 hover:text-navy-800"><MailAppIcon />{site.salesEmail}</a></li>
        </ul>
      </Section>

      <CtaBand title="See PayServe with your own invoices." text="Three quick details and we will set up a demo around your business." />
    </>
  );
}

import type { Metadata } from "next";
import { Code2, FileSpreadsheet } from "lucide-react";
import { Button, Container, Heading, Section } from "@/components/ui";
import { BrandMark, CtaBand, Faq, PageHero } from "@/components/sections";
import { banks, clientLogos, faqs, integrations, type Brand } from "@/lib/site";

export const metadata: Metadata = {
  title: "M-Pesa, Bank, QuickBooks, Sage and ERP Integrations",
  description: "PayServe integrates with M-Pesa (Daraja), KCB, Equity, Co-op, NCBA, Absa, KRA eTIMS, QuickBooks Online, Sage, Zoho Books, SAP and Odoo.",
  alternates: { canonical: "/integrations" },
};

const erpNames = ["SAP", "Odoo"];
const mpesa = banks.filter((b) => b.name === "M-Pesa");
const bankList = banks.filter((b) => b.name !== "M-Pesa");
const accounting = integrations.filter((b) => b.logo && !erpNames.includes(b.name));
const erps = integrations.filter((b) => erpNames.includes(b.name));

// Client logos, grouped by the kind of business
const clientGroups: [string, string[]][] = [
  ["Shopping centres", ["Sarit Centre", "Yaya Centre", "Two Rivers"]],
  ["Developers", ["Takow Real Estate", "Fairdeal Properties", "Megna Homes"]],
  ["Residential properties", ["Northlands Heights", "Mirah Heights", "Qwako Suites"]],
  ["Property and facility managers", ["Huduma Realters", "Swan Facilities", "Cyka Holdings", "AAD Consulting"]],
];
const clientsIn = (names: string[]) => clientLogos.filter((b) => names.includes(b.name));

function LogoGrid({ items, className = "mt-10" }: { items: Brand[]; className?: string }) {
  return (
    <ul className={`${className} grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4`}>
      {items.map((b) => (
        <li
          key={b.name}
          className="light-island flex h-28 items-center justify-center gap-3 rounded-2xl border border-line bg-white px-5 text-center font-display text-lg font-bold text-navy-900 shadow-card"
        >
          <BrandMark brand={b} large />
        </li>
      ))}
    </ul>
  );
}

export default function IntegrationsPage() {
  return (
    <>
      <PageHero
        crumb="Products · integrations"
        title="Works with the tools you already use."
        intro="Get paid through M-Pesa and Kenya's major banks, and keep your accounting software or ERP up to date. Using something else? We can connect it through our open API or a simple spreadsheet upload."
        actions={<>
          <Button href="/book-demo" variant="accent" className="min-h-14 px-8 text-base">Book a Demo</Button>
          <Button href="#accounting" variant="outline" className="min-h-14 px-7 text-base">See accounting and ERPs</Button>
        </>}
      />

      <Section id="mpesa">
        <Heading
          eyebrow="M-Pesa"
          title="M-Pesa, straight to your own Paybill"
          intro="Customers pay by Paybill, Till or a Pay now prompt. Money goes straight to your own Paybill and is matched to the right invoice in real time."
        />
        <LogoGrid items={mpesa} />
      </Section>

      <Section id="banks" tone="surface">
        <Heading
          eyebrow="Banks"
          title="Kenya's major banks"
          intro="Transfers, RTGS, EFT and PesaLink payments are matched to the right account and receipted automatically, with no manual reconciliation."
        />
        <LogoGrid items={bankList} />
      </Section>

      <Section id="accounting">
        <Heading
          eyebrow="Accounting software"
          title="Your books stay current"
          intro="Invoices and payments post to your accounting system, so your finance team reviews instead of retyping."
        />
        <LogoGrid items={accounting} />
      </Section>

      <Section id="erp" tone="surface">
        <Heading
          eyebrow="ERPs"
          title="SAP and Odoo, live today"
          intro="Invoices and payments post to SAP and Odoo. Other ERPs connect through our open API."
        />
        <LogoGrid items={erps} />
      </Section>

      <Section id="clients">
        <Heading
          eyebrow="Clients"
          title="Trusted by property businesses across Kenya"
          intro="Shopping centres, developers, residential buildings and property managers use PayServe for billing, collections, metering and access."
        />
        {clientGroups.map(([group, names]) => (
          <div key={group} className="mt-10">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-label">{group}</h3>
            <LogoGrid items={clientsIn(names)} className="mt-4" />
          </div>
        ))}
      </Section>

      {/* Anything else: a bold navy band so the fallback options stand out */}
      <section id="other" className="bg-hero scroll-mt-28 py-20 text-white sm:py-24">
        <Container>
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
              <span className="h-0.5 w-6 rounded bg-accent" />Anything else
            </p>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Not on the list? We can still connect it.</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/80">If your bank, accounting software or ERP is not shown above, there are two simple ways to link it to PayServe.</p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="flex min-w-0 flex-col rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur sm:p-8">
              <span className="grid size-14 place-items-center rounded-2xl bg-accent text-navy-950"><Code2 className="size-7" aria-hidden /></span>
              <h3 className="mt-6 text-2xl font-bold">Open API</h3>
              <p className="mt-2 text-lg leading-relaxed text-white/80">Your developers or ours connect PayServe to any system that can send or receive data.</p>
              <pre className="mt-6 overflow-x-auto rounded-2xl bg-navy-950/80 p-5 font-mono text-sm leading-relaxed text-white/90" aria-label="Example of a payment record sent by the API"><code>{`{
  "invoice": "INV-2048",
  "amount": 45000,
  "currency": "KES",
  "status": "paid",
  "paid_via": "M-Pesa"
}`}</code></pre>
            </div>

            <div className="flex min-w-0 flex-col rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur sm:p-8">
              <span className="grid size-14 place-items-center rounded-2xl bg-accent text-navy-950"><FileSpreadsheet className="size-7" aria-hidden /></span>
              <h3 className="mt-6 text-2xl font-bold">Spreadsheet upload</h3>
              <p className="mt-2 text-lg leading-relaxed text-white/80">No technical work needed. Import customers and export payments as a CSV file.</p>
              <div className="light-island mt-6 overflow-x-auto rounded-2xl bg-white text-sm text-ink">
                <table className="w-full text-left" aria-label="Example of a payments export">
                  <thead className="bg-navy-50 text-xs font-bold uppercase tracking-wider text-navy-800">
                    <tr><th className="px-4 py-3">Invoice</th><th className="px-4 py-3">Customer</th><th className="px-4 py-3 text-right">KES</th><th className="px-4 py-3">Status</th></tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    <tr><td className="px-4 py-2.5">INV-2048</td><td className="px-4 py-2.5">Unit B-1204</td><td className="px-4 py-2.5 text-right">45,000</td><td className="px-4 py-2.5 font-semibold text-success">Paid</td></tr>
                    <tr><td className="px-4 py-2.5">INV-2049</td><td className="px-4 py-2.5">Unit A-1102</td><td className="px-4 py-2.5 text-right">38,500</td><td className="px-4 py-2.5 font-semibold text-success">Paid</td></tr>
                    <tr><td className="px-4 py-2.5">INV-2050</td><td className="px-4 py-2.5">Unit C-07</td><td className="px-4 py-2.5 text-right">12,500</td><td className="px-4 py-2.5 font-semibold text-accent-600">Due</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <Button href="/book-demo" variant="accent" className="min-h-14 px-8 text-base">Talk to us about your system</Button>
          </div>
        </Container>
      </section>

      <Faq items={[faqs.integrations, faqs.collect, faqs.start]} />

      <CtaBand title="Tell us what you use." text="Book a demo and we will show you how PayServe connects to your bank and your books." />
    </>
  );
}

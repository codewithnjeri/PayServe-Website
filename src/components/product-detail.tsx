import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button, cx, Heading, Section, TextLink } from "./ui";
import { CtaBand, Faq, PageHero } from "./sections";
import { JsonLd } from "./json-ld";
import { pageTitle } from "@/lib/search-index";
import { breadcrumbs, service, siteUrl } from "@/lib/structured-data";

const sections: Record<string, { name: string; path: string }> = {
  "real-estate": { name: "Real Estate", path: "/real-estate" },
  for: { name: "Real Estate", path: "/real-estate" },
  invoicing: { name: "Invoicing", path: "/invoicing" },
  "smart-meters": { name: "Smart Meters", path: "/smart-meters" },
  "access-control": { name: "Access Control", path: "/access-control" },
};

/* Shared layout for single-product pages (meters, rent collection, invoicing and property operations modules). */
export type ProductDetailProps = {
  crumb: ReactNode;
  title: ReactNode;
  intro: string;
  visual: ReactNode;
  features: { title: string; text: string }[];
  steps: { title: string; text: string; photo?: string; photoAlt?: string }[];
  models?: { name: string; text: string; photo: string }[];
  /** Technical data table, shown under the meter models (id="specifications"). */
  specs?: { title: string; intro: string; rows: [string, string][]; note?: string };
  proof?: { eyebrow: string; title: string; text: string; href: string; label: string; photo?: string; photoAlt?: string };
  guide?: { href: string; label: string };
  faqs: { q: string; a: string }[];
  cta: { title: string; text: string };
  /* Defaults suit property products; invoicing products pass their own. */
  demoHref?: string;
  featuresTitle?: string;
  stepsTitle?: string;
  faqTitle?: string;
  related?: { title: string; text: string; href: string }[];
  /** The page's own address, for the breadcrumb and service markup search engines read. */
  path?: string;
  /** Name in that markup; defaults to the page's title in site search. */
  name?: string;
};

export function ProductDetail({
  crumb, title, intro, visual, features, steps, models, specs, proof, guide, faqs, cta,
  demoHref = "/book-demo?for=real-estate",
  featuresTitle = "Everything it does for your property",
  stepsTitle,
  faqTitle = "Questions property teams ask",
  related,
  path,
  name,
}: ProductDetailProps) {
  const label = name ?? (path ? pageTitle(path) : undefined);
  const section = path ? sections[path.split("/")[1]] : undefined;
  return (
    <>
      {path && label && (
        <JsonLd
          data={[
            breadcrumbs([...(section ? [section] : []), { name: label, path }]),
            ...(models ?? []).map((m) => ({ "@context": "https://schema.org", "@type": "Product", name: m.name, description: m.text, image: siteUrl + m.photo })),
            service({ name: label, description: intro, path }),
          ]}
        />
      )}
      <PageHero
        crumb={crumb}
        title={title}
        intro={intro}
        actions={<>
          <Button href={demoHref} variant="accent" className="min-h-14 px-8 text-base">Book a Demo</Button>
          <Button href="#how" variant="outline" className="min-h-14 px-7 text-base">See how it works</Button>
        </>}
        visual={visual}
      />

      <Section tone="surface">
        <Heading center eyebrow="What you get" title={featuresTitle} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <li key={f.title} className="rounded-3xl border border-line bg-white p-6 shadow-card">
              <CheckCircle2 className="size-7 text-accent" aria-hidden />
              <h2 className="mt-4 text-lg font-extrabold">{f.title}</h2>
              <p className="mt-2 leading-relaxed text-body">{f.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="how">
        <Heading center eyebrow="How it works" title={stepsTitle ?? `${steps.length} steps, every month`} />
        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="flex flex-col overflow-hidden rounded-3xl bg-navy-900 text-white shadow-card">
              {s.photo && (
                <div className="relative h-40 shrink-0">
                  <Image src={s.photo} alt={s.photoAlt ?? s.title} fill sizes="(min-width: 1024px) 280px, (min-width: 768px) 45vw, 90vw" className="object-cover" />
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                <span className="font-display text-4xl font-extrabold text-accent">{i + 1}</span>
                <h3 className="mt-3 text-xl font-extrabold text-white">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-white/80">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {models && models.length > 0 && (
        <Section tone="surface">
          <Heading eyebrow="Our meters" title="The meters we install" />
          <div className={cx("mt-10 grid gap-6", models.length > 1 ? "sm:grid-cols-2" : "")}>
            {models.map((m) => (
              <article key={m.name} className="flex flex-col overflow-hidden rounded-3xl border border-line bg-white sm:flex-row">
                <div className="light-island h-56 shrink-0 overflow-hidden border-b border-line bg-white p-1 sm:w-48 sm:border-b-0 sm:border-r">
                  <Image src={m.photo} alt={m.name} width={900} height={900} className="size-full object-contain" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-extrabold">{m.name}</h3>
                  <p className="mt-2 leading-relaxed text-body">{m.text}</p>
                </div>
              </article>
            ))}
          </div>
        </Section>
      )}

      {specs && (
        <Section id="specifications">
          <Heading eyebrow="Specifications" title={specs.title} intro={specs.intro} />
          <div className="mt-10 overflow-hidden rounded-3xl border border-line">
            <table className="w-full text-left text-[15px]">
              <caption className="sr-only">{specs.title}</caption>
              <tbody>
                {specs.rows.map(([k, v], i) => (
                  <tr key={k} className={cx("align-top", i > 0 && "border-t border-line")}>
                    <th scope="row" className="w-1/3 bg-surface px-5 py-4 font-semibold text-ink sm:w-64 sm:px-6">{k}</th>
                    <td className="px-5 py-4 leading-relaxed text-body sm:px-6">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {specs.note && (
            <p className="mt-6 max-w-3xl rounded-2xl border-l-4 border-accent bg-surface px-5 py-4 leading-relaxed text-body">
              <span className="font-semibold text-ink">At commissioning: </span>{specs.note}
            </p>
          )}
        </Section>
      )}

      {proof && (
        <Section>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            {proof.photo && (
              <div className="relative h-80 overflow-hidden rounded-3xl shadow-lift">
                <Image src={proof.photo} alt={proof.photoAlt ?? proof.title} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
              </div>
            )}
            <div>
              <Heading eyebrow={proof.eyebrow} title={proof.title} intro={proof.text} />
              <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                <TextLink href={proof.href}>{proof.label}</TextLink>
                {guide && <TextLink href={guide.href}>{guide.label}</TextLink>}
              </div>
            </div>
          </div>
        </Section>
      )}

      {related && related.length > 0 && (
        <Section tone="surface">
          <Heading eyebrow="Works well with" title="Add these when you need them" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <Link key={r.href} href={r.href} className="group rounded-3xl border border-line bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:border-navy-800">
                <h3 className="text-lg font-extrabold">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-body">{r.text}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800">Learn more <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span></span>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <Faq id="faq" title={faqTitle} items={faqs} />
      <CtaBand demoHref={demoHref} title={cta.title} text={cta.text} />
    </>
  );
}

/* Hero photo used by most product pages. */
export function ProductPhoto({ src, alt, position = "object-center" }: { src: string; alt: string; position?: string }) {
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-3xl shadow-lift">
      <Image src={src} alt={alt} fill loading="eager" sizes="(min-width: 1024px) 560px, 100vw" className={cx("object-cover", position)} />
    </div>
  );
}

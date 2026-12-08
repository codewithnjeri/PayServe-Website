import Image from "next/image";
import type { ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button, cx, Heading, Section, TextLink } from "./ui";
import { CtaBand, Faq, PageHero } from "./sections";

/* Shared layout for single-product pages (smart water meters, smart power meters, rent collection). */
export type ProductDetailProps = {
  crumb: ReactNode;
  title: ReactNode;
  intro: string;
  visual: ReactNode;
  features: { title: string; text: string }[];
  steps: { title: string; text: string; photo?: string; photoAlt?: string }[];
  models?: { name: string; text: string; photo: string }[];
  proof?: { eyebrow: string; title: string; text: string; href: string; label: string; photo?: string; photoAlt?: string };
  guide?: { href: string; label: string };
  faqs: { q: string; a: string }[];
  cta: { title: string; text: string };
};

export function ProductDetail({ crumb, title, intro, visual, features, steps, models, proof, guide, faqs, cta }: ProductDetailProps) {
  return (
    <>
      <PageHero
        crumb={crumb}
        title={title}
        intro={intro}
        actions={<>
          <Button href="/book-demo?for=real-estate" variant="accent" className="min-h-14 px-8 text-base">Book a Demo</Button>
          <Button href="#how" variant="outline" className="min-h-14 px-7 text-base">See how it works</Button>
        </>}
        visual={visual}
      />

      <Section tone="surface">
        <Heading center eyebrow="What you get" title="Everything it does for your property" />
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
        <Heading center eyebrow="How it works" title={`${steps.length} steps, every month`} />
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

      <Faq id="faq" title="Questions property teams ask" items={faqs} />
      <CtaBand demoHref="/book-demo?for=real-estate" title={cta.title} text={cta.text} />
    </>
  );
}

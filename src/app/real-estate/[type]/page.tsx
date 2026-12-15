import type { Metadata } from "next";
import { describe } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { propertyTypes } from "@/content/property-types";
import { projects } from "@/lib/site";
import { Button, cx, Heading, Section, TextLink } from "@/components/ui";
import { ImageSlot } from "@/components/visuals";
import { CtaBand, PageHero, ProjectsCarousel } from "@/components/sections";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbs, service } from "@/lib/structured-data";

export function generateStaticParams() {
  return propertyTypes.map((t) => ({ type: t.slug }));
}

// Prerendered from generateStaticParams; waits for params so unknown slugs return a real 404.
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/real-estate/[type]">): Promise<Metadata> {
  const { type } = await params;
  const t = propertyTypes.find((x) => x.slug === type);
  if (!t) return {};
  const path = `/real-estate/${t.slug}`;
  return { title: { absolute: `${t.title}: Property Management Kenya` }, description: describe(path, t.intro), alternates: { canonical: path } };
}

export default async function PropertyTypePage({ params }: PageProps<"/real-estate/[type]">) {
  const { type } = await params;
  const t = propertyTypes.find((x) => x.slug === type);
  if (!t) notFound();
  const hasProjects = !!t.projectTag && projects.some((p) => p.tags.includes(t.projectTag!));
  const others = propertyTypes.filter((x) => x.slug !== t.slug);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbs([{ name: "Real Estate", path: "/real-estate" }, { name: t.title, path: `/real-estate/${t.slug}` }]),
          service({ name: `Property management software for ${t.title.toLowerCase()}`, description: t.intro, path: `/real-estate/${t.slug}`, image: t.photo }),
        ]}
      />
      <PageHero
        crumb={<><Link href="/real-estate" className="hover:underline">Real Estate</Link> / <Link href="/real-estate#types" className="hover:underline">By property type</Link> / {t.title}</>}
        title={t.headline}
        intro={t.intro}
        actions={<>
          <Button href="/book-demo?for=real-estate" variant="accent" className="min-h-14 px-8 text-base">Book a Demo</Button>
          <Button href="#features" variant="outline" className="min-h-14 px-7 text-base">What you get</Button>
        </>}
        visual={
          t.photo ? (
            <div className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-3xl shadow-lift">
              <Image src={t.photo} alt={t.photoAlt ?? t.title} fill loading="eager" sizes="(min-width: 1024px) 560px, 100vw" className={cx("object-cover", t.photoPos)} />
            </div>
          ) : (
            <ImageSlot label={`Photo: ${t.title}`} icon="building" className="mx-auto aspect-[4/3] w-full max-w-xl" />
          )
        }
      />

      <Section id="features" tone="surface">
        <Heading center eyebrow={t.title} title="What PayServe does for you" />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.features.map((f) => (
            <li key={f.title} className="rounded-3xl border border-line bg-white p-6 shadow-card">
              <CheckCircle2 className="size-7 text-accent" aria-hidden />
              <h2 className="mt-4 text-lg font-extrabold">{f.title}</h2>
              <p className="mt-2 leading-relaxed text-body">{f.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3">
          {t.links.map((l) => <TextLink key={l.href} href={l.href}>{l.label}</TextLink>)}
        </div>
      </Section>

      {hasProjects && (
        <Section>
          <Heading eyebrow="Projects" title={`${t.title} on PayServe`} />
          <div className="mt-8"><ProjectsCarousel filter={t.projectTag} /></div>
        </Section>
      )}

      <Section tone={hasProjects ? "surface" : "white"}>
        <Heading eyebrow="By property type" title="Other property types" />
        <ul className="mt-8 flex flex-wrap gap-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/real-estate/${o.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-5 font-semibold text-navy-800 transition-colors hover:border-navy-800 hover:bg-navy-50">{o.title}</Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand demoHref="/book-demo?for=real-estate" title={`Talk to us about your ${t.title.toLowerCase()}.`} text="Tell us about your property, how you bill today and what you want to run on PayServe, and we will scope the right setup." />
    </>
  );
}

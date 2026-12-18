import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { solutions, type SolutionPath } from "@/content/solutions";
import { breadcrumbs } from "@/lib/structured-data";
import { JsonLd } from "./json-ld";
import { Faq, PageHero } from "./sections";
import { Button, Section, TextLink } from "./ui";

export function solutionMetadata(path: SolutionPath): Metadata {
  const { title, description, photo } = solutions[path];
  return { title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, images: [photo] } };
}

export function SolutionPage({ path }: { path: SolutionPath }) {
  const page = solutions[path];
  return <>
    <JsonLd data={breadcrumbs([{ name: "Real Estate", path: "/real-estate" }, { name: page.title, path }])} />
    <PageHero crumb={<Link href="/real-estate">PayServe Real Estate</Link>} title={page.title} intro={page.description}
      visual={<Image src={page.photo} alt={page.alt} width={760} height={520} className="aspect-[3/2] w-full rounded-3xl object-contain" />}
      actions={<Button href="/book-demo?for=real-estate&request=quote" variant="accent">Request a quotation</Button>} />
    <Faq title="Planning your rollout" items={page.questions} />
    <Section><h2 className="text-2xl font-bold">Products, projects and guides</h2>
      <ul className="mt-5 space-y-4">{page.links.map(([label, href]) => <li key={href}><TextLink href={href}>{label}</TextLink></li>)}</ul>
    </Section>
  </>;
}

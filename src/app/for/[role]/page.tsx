import type { Metadata } from "next";
import { describe } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductDetail, ProductPhoto } from "@/components/product-detail";
import { roles } from "@/content/roles";

export function generateStaticParams() {
  return roles.map((r) => ({ role: r.slug }));
}

// Prerendered from generateStaticParams; waits for params so unknown slugs return a real 404.
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/for/[role]">): Promise<Metadata> {
  const { role } = await params;
  const r = roles.find((x) => x.slug === role);
  if (!r) return {};
  const path = `/for/${r.slug}`;
  return { title: { absolute: `PayServe for ${r.label} in Kenya` }, description: describe(path, r.intro), alternates: { canonical: path } };
}

export default async function RolePage({ params }: PageProps<"/for/[role]">) {
  const { role } = await params;
  const r = roles.find((x) => x.slug === role);
  if (!r) notFound();
  const others = roles.filter((x) => x.slug !== r.slug);

  return (
    <ProductDetail
      path={`/for/${r.slug}`}
      name={`For ${r.label}`}
      crumb={<><Link href="/real-estate" className="hover:underline">Real Estate</Link> / For {r.label}</>}
      title={<>{r.titleLead} <em className="font-serif italic text-accent-600">{r.titleEm}</em></>}
      intro={r.intro}
      visual={<ProductPhoto src={r.photo} alt={r.photoAlt} position={r.photoPos} />}
      featuresTitle={`What PayServe does for ${r.label.toLowerCase()}`}
      stepsTitle="How it works for you"
      features={r.features}
      steps={r.steps}
      related={[...r.related, ...others.map((o) => ({ title: `For ${o.label}`, text: o.iAm.replace("I am", "If you are") + ".", href: `/for/${o.slug}` }))]}
      faqs={r.faqs}
      cta={r.cta}
    />
  );
}

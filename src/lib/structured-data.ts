// schema.org structured data (JSON-LD) that tells Google and AI search who PayServe is and what each page is.
// Render with <JsonLd data={...} /> from "@/components/json-ld". Test at https://search.google.com/test/rich-results
import { site } from "@/lib/site";

export const siteUrl = "https://payserve.co.ke";
const orgId = `${siteUrl}/#organization`;
const abs = (path: string) => (path.startsWith("http") ? path : `${siteUrl}${path}`);

// One record for the company, referenced by id from every other block.
export const organization = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": orgId,
  name: site.name,
  url: siteUrl,
  legalName: "PayServe Limited",
  logo: abs("/payserve-logo.png"),
  image: abs("/payserve-logo.png"),
  description:
    "Property management software and smart metering for Kenya: rent and service charge billing, smart water and power meters, M-Pesa and bank collections, visitor access control, and invoicing for businesses.",
  telephone: site.phone,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address[0]}, ${site.address[1]}`,
    addressLocality: "Westlands, Nairobi",
    addressCountry: "KE",
  },
  geo: { "@type": "GeoCoordinates", latitude: site.location.lat, longitude: site.location.lng },
  areaServed: { "@type": "Country", name: "Kenya" },
  contactPoint: [
    { "@type": "ContactPoint", contactType: "sales", email: site.salesEmail, telephone: site.phone, areaServed: "KE", availableLanguage: ["en", "sw"] },
    { "@type": "ContactPoint", contactType: "customer support", email: site.supportEmail, telephone: site.phone, areaServed: "KE", availableLanguage: ["en", "sw"] },
  ],
  sameAs: Object.values(site.social),
};

export function software(name: string, description: string, path: string) {
  return { "@context": "https://schema.org", "@type": "SoftwareApplication", name, description, url: abs(path), applicationCategory: "BusinessApplication", publisher: { "@id": orgId } };
}

export const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: site.name,
  url: siteUrl,
  publisher: { "@id": orgId },
  inLanguage: "en-KE",
};

export function breadcrumbs(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
  };
}

export function faqPage(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function service(s: { name: string; description: string; path: string; image?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.description,
    url: abs(s.path),
    ...(s.image ? { image: abs(s.image) } : {}),
    provider: { "@id": orgId },
    areaServed: { "@type": "Country", name: "Kenya" },
  };
}

const months: Record<string, string> = { Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06", Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12" };
/** "13 Oct 2026" → "2026-10-13" (no Date object, so it is the same at every render). */
export function isoDate(d: string) {
  const m = d.match(/^(\d{1,2}) (\w{3}) (\d{4})$/);
  return m && months[m[2]] ? `${m[3]}-${months[m[2]]}-${m[1].padStart(2, "0")}` : undefined;
}

export function blogPosting(a: { title: string; description: string; path: string; updated: string; image?: string }) {
  const date = isoDate(a.updated);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.title,
    description: a.description,
    url: abs(a.path),
    mainEntityOfPage: abs(a.path),
    ...(a.image ? { image: abs(a.image) } : {}),
    ...(date ? { dateModified: date } : {}),
    author: { "@id": orgId },
    publisher: { "@id": orgId },
    inLanguage: "en-KE",
  };
}

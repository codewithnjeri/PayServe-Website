import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { roles } from "@/content/roles";

// Built at deploy time, like the pages themselves.
export function generateStaticParams() {
  return roles.map((r) => ({ role: r.slug }));
}

export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: Pick<PageProps<"/for/[role]">, "params">) {
  const { role } = await params;
  const r = roles.find((x) => x.slug === role);
  return ogImage({ eyebrow: r ? `PayServe for ${r.label}` : "PayServe", title: r ? `${r.titleLead} ${r.titleEm}` : "Property management software for Kenya" });
}

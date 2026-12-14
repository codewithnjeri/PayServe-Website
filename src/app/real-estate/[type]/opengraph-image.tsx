import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { propertyTypes } from "@/content/property-types";

// Built at deploy time, like the pages themselves.
export function generateStaticParams() {
  return propertyTypes.map((t) => ({ type: t.slug }));
}

export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: Pick<PageProps<"/real-estate/[type]">, "params">) {
  const { type } = await params;
  const t = propertyTypes.find((x) => x.slug === type);
  return ogImage({ eyebrow: "Property management software", title: t ? `For ${t.title.toLowerCase()}` : "For every kind of property" });
}

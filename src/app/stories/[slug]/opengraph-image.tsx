import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { stories } from "@/content/stories";

// Built at deploy time, like the pages themselves.
export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }));
}

export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: Pick<PageProps<"/stories/[slug]">, "params">) {
  const { slug } = await params;
  const s = stories.find((x) => x.slug === slug);
  return ogImage({ eyebrow: "Client story", title: s ? `${s.org}: ${s.type}` : "PayServe client stories" });
}

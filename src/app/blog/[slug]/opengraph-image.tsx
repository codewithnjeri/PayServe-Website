import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { articles } from "@/content/posts";

// Built at deploy time, like the pages themselves.
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: Pick<PageProps<"/blog/[slug]">, "params">) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  return ogImage({ eyebrow: a ? `Blog · ${a.category}` : "Blog", title: a?.title ?? "PayServe blog" });
}

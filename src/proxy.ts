import { NextResponse, type NextRequest } from "next/server";
import { articles } from "@/content/posts";
import { propertyTypes } from "@/content/property-types";
import { roles } from "@/content/roles";
import { stories } from "@/content/stories";

// Real 404s for made-up addresses under the [slug] pages.
// These pages stream, and a streamed page has already sent "200 OK" by the time it calls notFound().
// Google then reports them as "soft 404s". Checking the slug here, before the page renders, fixes the status.
// (Next.js docs: loading.md, "Status codes".)

const fixedPages: Record<string, string[]> = JSON.parse(process.env.STATIC_CHILD_ROUTES || "{}");

const known: Record<string, Set<string>> = {
  blog: new Set(articles.map((a) => a.slug)),
  stories: new Set(stories.map((s) => s.slug)),
  for: new Set(roles.map((r) => r.slug)),
  "real-estate": new Set(propertyTypes.map((t) => t.slug)),
};
for (const [dir, names] of Object.entries(fixedPages)) names.forEach((n) => known[dir]?.add(n));

export function proxy(request: NextRequest) {
  const [, dir, slug] = request.nextUrl.pathname.split("/");
  let name = slug;
  try {
    name = decodeURIComponent(slug);
  } catch {}
  if (known[dir]?.has(name)) return NextResponse.next();
  // Any address with no page renders the site's not-found page; the status makes it a real 404.
  return NextResponse.rewrite(new URL("/_page-not-found", request.url), { status: 404 });
}

export const config = {
  matcher: ["/blog/:slug", "/stories/:slug", "/for/:slug", "/real-estate/:slug"],
};

"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PostCardView } from "@/components/sections";
import { cx } from "@/components/ui";
import { companyProfiles, newsArticles } from "@/content/media-coverage";
import type { PostCard } from "@/content/types";

const mediaCategory = "Media coverage";

export function BlogGrid({ posts, planned, categories }: { posts: PostCard[]; planned: PostCard[]; categories: string[] }) {
  const [cat, setCat] = useState("All");
  const match = (p: PostCard) => cat === "All" || p.category === cat || (cat === "Smart meters" && p.category === "Smart meters");
  const live = posts.filter(match);
  const next = planned.filter(match);
  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
        {[...categories, mediaCategory].map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}
            className={cx("min-h-10 rounded-full px-4 text-sm font-semibold transition-colors", cat === c ? "bg-navy-900 text-white" : "border border-line text-ink hover:bg-navy-50")}>
            {c}
          </button>
        ))}
      </div>
      {cat !== mediaCategory && <div className="relative z-10 mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {live.map((p) => <PostCardView key={p.title} post={p} size="lg" />)}
        {live.length === 0 && <p className="rounded-2xl border border-line bg-white p-8 text-body md:col-span-3">No published guides in this topic yet. See what is coming next below.</p>}
      </div>}
      {(cat === "All" || cat === mediaCategory) && (
        <section className="mt-16" aria-labelledby="blog-media-heading">
          <h2 id="blog-media-heading" className="text-2xl font-extrabold text-ink">PayServe in the media</h2>
          <ul className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-2">
            {[
              { label: "News article", entries: newsArticles },
              { label: "Company profile", entries: companyProfiles },
            ].flatMap(({ label, entries }) => entries.map(({ href, title, publisher, dateLabel, summary }) => (
              <li key={href} className="border-t border-line pt-4">
                <p className="text-sm text-muted">
                  <strong className="text-label">{publisher}</strong> · {label}{dateLabel && ` · ${dateLabel}`}
                </p>
                <h3 className="mt-2 text-xl leading-snug text-navy-900">
                  <a href={href} className="hover:underline">{title} <ArrowUpRight aria-hidden className="inline size-4" /></a>
                </h3>
                <p className="mt-2 text-body">{summary}</p>
              </li>
            )))}
          </ul>
        </section>
      )}
      {next.length > 0 && (
        <div className="mt-20">
          <h2 className="text-2xl font-extrabold text-ink">Coming next</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {next.map((p) => <PostCardView key={p.title} post={p} />)}
          </div>
        </div>
      )}
    </>
  );
}

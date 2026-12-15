import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui";
import { companyProfiles, newsArticles } from "@/content/media-coverage";

export const metadata: Metadata = {
  title: { absolute: "PayServe in the Media" },
  description: "Read news articles and company profiles about PayServe’s work in property management, billing and smart metering in Kenya.",
  alternates: { canonical: "/media-coverage" },
};

export default function MediaCoveragePage() {
  return (
    <Container className="py-16 sm:py-24">
      <h1 className="text-4xl text-ink sm:text-6xl">PayServe in the media</h1>
      {[
        { heading: "In the news", mentions: newsArticles },
        { heading: "Company profiles", mentions: companyProfiles },
      ].map(({ heading, mentions }) => (
        <section key={heading} className="mt-14 grid gap-6 border-t border-line pt-8 lg:grid-cols-[1fr_3fr]">
          <h2 className="text-2xl text-ink">{heading}</h2>
          <ul className="divide-y divide-line">
            {mentions.map(({ href, title, publisher, dateLabel, summary }) => (
              <li key={href} className="py-6 first:pt-0">
                <p className="text-sm text-muted">
                  <strong className="text-label">{publisher}</strong>{dateLabel && ` · ${dateLabel}`}
                </p>
                <h3 className="mt-2 max-w-3xl text-2xl leading-tight text-navy-900 sm:text-3xl">
                  <a href={href} className="hover:underline">
                    {title} <ArrowUpRight aria-hidden className="inline size-5" />
                  </a>
                </h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-body">{summary}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </Container>
  );
}

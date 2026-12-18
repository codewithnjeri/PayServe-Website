import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container, cx, TextLink } from "@/components/ui";
import type { Story } from "@/content/stories";
import type { Block, StoryLong } from "@/content/story-long";

/* Long client stories. Five designs, so the stories don't all look alike:
   editorial (article with chapters), ledger (big numbers), journey (timeline),
   dialogue (questions and answers) and dossier (project file). */

const serviceLinks: Record<string, string> = {
  "Smart water meters": "/smart-meters/water",
  "Smart power meters": "/smart-meters/power",
  "Water billing": "/smart-meters/water",
  "Utility billing": "/utility-billing-software",
  "Smart metering": "/smart-meters",
  "Service charges": "/service-charge-management",
  "Rent collection": "/real-estate/rent-collection",
  "Leases and levies": "/real-estate/rent-collection",
  "Visitor management": "/access-control/visitors",
  "Access control": "/access-control",
  "Parking": "/access-control/parking",
  "Bookings": "/real-estate/bookings",
  "Assets": "/real-estate/assets",
  "Statements of account": "/real-estate/owner-accounting",
  "Property management": "/real-estate",
  "Resident app": "/real-estate/resident-portal",
  "Accounting sync": "/invoicing/reporting",
};

function Services({ items, dark }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) => {
        const href = serviceLinks[s];
        const cls = cx("inline-flex items-center rounded-full border px-3.5 py-1.5 text-sm font-semibold",
          dark ? "border-white/30 text-white" : "border-line bg-white text-navy-900 dark:bg-transparent dark:text-ink");
        return <li key={s}>{href ? <Link href={href} className={cx(cls, dark ? "hover:bg-white/10" : "hover:border-accent")}>{s}</Link> : <span className={cls}>{s}</span>}</li>;
      })}
    </ul>
  );
}

function Crumbs({ org, dark }: { org: string; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={cx("text-sm", dark ? "text-white/75" : "text-body")}>
      <Link href="/" className="hover:underline">Home</Link> <span className="mx-1.5">/</span>
      <Link href="/projects#directory" className="hover:underline">Client stories</Link> <span className="mx-1.5">/</span>
      <span className={dark ? "text-white" : "text-navy-700"}>{org}</span>
    </nav>
  );
}

function Photo({ s, className }: { s: Story; className?: string }) {
  if (!s.photo) return null;
  return (
    <Image src={s.photo} alt={s.org} width={s.photoSize[0]} height={s.photoSize[1]} loading="eager"
      sizes="(min-width: 1024px) 600px, 100vw" className={cx("h-auto w-full rounded-3xl object-cover shadow-lift", s.focus, className)} />
  );
}

/** The client's own words (Altura) or the project summary. */
function Summary({ s, className }: { s: Story; className?: string }) {
  const Tag = s.isQuote ? "blockquote" : "p";
  return (
    <div className={className}>
      <Tag className="border-l-4 border-accent pl-6 font-display text-xl font-semibold leading-relaxed text-ink sm:text-2xl">
        {s.isQuote ? <>&ldquo;{s.quote}&rdquo;</> : s.quote}
      </Tag>
      {s.who && <p className="mt-3 pl-7 text-sm text-muted">{s.who}</p>}
    </div>
  );
}

/* ---------- Heroes ---------- */

function Hero({ s, l }: { s: Story; l: StoryLong }) {
  const eyebrow = <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent-600">{s.type}</p>;
  switch (l.layout) {
    case "ledger":
      return (
        <section className="bg-navy-900 text-white">
          <Container className="py-16 sm:py-20">
            <Crumbs org={s.org} dark />
            <p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-accent">{s.type}</p>
            <h1 className="mt-3 max-w-4xl text-4xl font-extrabold leading-[1.08] text-white sm:text-6xl">{l.headline}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{l.standfirst}</p>
            <dl className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
              {l.facts.map(([v, k]) => (
                <div key={k} className="bg-navy-900 p-6">
                  <dt className="text-sm text-white/70">{k}</dt>
                  <dd className="mt-1 font-display text-3xl font-bold text-accent sm:text-4xl">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8"><Services items={l.services} dark /></div>
          </Container>
        </section>
      );
    case "journey":
      return (
        <section className="relative overflow-hidden bg-surface">
          <Container className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <Crumbs org={s.org} />
              <div className="mt-8">{eyebrow}</div>
              <h1 className="mt-3 text-4xl font-extrabold leading-[1.08] sm:text-5xl">{l.headline}</h1>
              <p className="mt-6 text-lg leading-relaxed text-body">{l.standfirst}</p>
              <div className="mt-8"><Services items={l.services} /></div>
            </div>
            {s.photo ? <Photo s={s} className="max-h-[70vh] -rotate-1" /> : <FactCard l={l} />}
          </Container>
        </section>
      );
    case "dialogue":
      return (
        <section className="bg-accent-50">
          <Container className="py-14 sm:py-20">
            <div className="mx-auto max-w-3xl text-center">
              <Crumbs org={s.org} />
              <div className="mt-8">{eyebrow}</div>
              <h1 className="mt-3 text-4xl font-extrabold leading-[1.08] sm:text-5xl">{l.headline}</h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-body">{l.standfirst}</p>
              <div className="mt-8 flex justify-center"><Services items={l.services} /></div>
            </div>
            {s.photo && <div className="mx-auto mt-12 max-w-4xl"><Photo s={s} className="max-h-[60vh]" /></div>}
          </Container>
        </section>
      );
    case "dossier":
      return (
        <section className="border-b border-line bg-white">
          <Container className="py-14 sm:py-20">
            <Crumbs org={s.org} />
            <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Project file · {s.org}</p>
                <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] sm:text-5xl">{l.headline}</h1>
                <p className="mt-6 text-lg leading-relaxed text-body">{l.standfirst}</p>
                {s.photo && <Photo s={s} className="mt-8 max-h-[55vh]" />}
              </div>
              <FactCard l={l} title="Spec sheet" />
            </div>
          </Container>
        </section>
      );
    default: // editorial
      return (
        <section className="bg-white">
          <Container className="py-14 sm:py-20">
            <div className={s.photo ? "grid items-start gap-10 lg:grid-cols-2 lg:gap-16" : "mx-auto max-w-3xl"}>
              {s.photo && <div className="lg:sticky lg:top-28"><Photo s={s} className="max-h-[75vh]" /></div>}
              <div>
                <Crumbs org={s.org} />
                <div className="mt-6">{eyebrow}</div>
                <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] sm:text-5xl">{s.org}</h1>
                <p className="mt-5 font-serif text-2xl italic leading-snug text-accent-600">{l.headline}</p>
                <Summary s={s} className="mt-8" />
                <p className="mt-8 text-lg leading-relaxed text-body">{l.standfirst}</p>
                <div className="mt-8"><Services items={l.services} /></div>
              </div>
            </div>
          </Container>
        </section>
      );
  }
}

function FactCard({ l, title = "At a glance" }: { l: StoryLong; title?: string }) {
  return (
    <aside className="self-start rounded-3xl border border-line bg-white p-7 shadow-card dark:bg-surface">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">{title}</p>
      <dl className="mt-5 divide-y divide-line">
        {l.facts.map(([v, k]) => (
          <div key={k} className="flex items-baseline justify-between gap-4 py-3">
            <dt className="text-sm text-body">{k}</dt>
            <dd className="text-right font-display text-lg font-bold text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-muted">Services</p>
      <div className="mt-3"><Services items={l.services} /></div>
    </aside>
  );
}

/* ---------- Blocks ---------- */

function H2({ children, n, layout }: { children: ReactNode; n: number; layout: StoryLong["layout"] }) {
  if (layout === "dossier") return <h2 className="text-2xl font-bold sm:text-3xl"><span className="mr-3 font-mono text-base text-accent-600">{String(n).padStart(2, "0")}</span>{children}</h2>;
  if (layout === "editorial") return <h2 className="text-2xl font-bold sm:text-3xl"><span className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-accent-600">Chapter {n}</span>{children}</h2>;
  return <h2 className="text-2xl font-bold sm:text-3xl">{children}</h2>;
}

function BlockView({ b, n, layout, first }: { b: Block; n: number; layout: StoryLong["layout"]; first: boolean }) {
  switch (b.t) {
    case "text":
      return (
        <div>
          <H2 n={n} layout={layout}>{b.h}</H2>
          <div className="mt-5 space-y-5 text-lg leading-relaxed text-body">
            {b.p.map((p, i) => (
              <p key={i} className={first && i === 0 && layout === "editorial" ? "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-accent-600" : undefined}>{p}</p>
            ))}
          </div>
        </div>
      );
    case "pull":
      return <p className="border-y-2 border-accent py-8 text-center font-serif text-2xl italic leading-snug text-ink sm:text-3xl">{b.text}</p>;
    case "facts":
      return (
        <div>
          {b.h && <H2 n={n} layout={layout}>{b.h}</H2>}
          <dl className="mt-6 grid gap-4 sm:grid-cols-3">
            {b.facts.map(([v, k]) => (
              <div key={k} className="rounded-2xl bg-navy-900 p-6 text-white">
                <dd className="font-display text-4xl font-bold text-accent">{v}</dd>
                <dt className="mt-2 text-sm text-white/80">{k}</dt>
              </div>
            ))}
          </dl>
        </div>
      );
    case "steps":
      return (
        <div>
          <H2 n={n} layout={layout}>{b.h}</H2>
          {b.intro && <p className="mt-4 text-lg leading-relaxed text-body">{b.intro}</p>}
          {layout === "journey" ? (
            <ol className="relative mt-8 space-y-8 border-l-2 border-dashed border-accent pl-8">
              {b.steps.map(([h, t], i) => (
                <li key={h} className="relative">
                  <span className="absolute -left-[2.6rem] top-0 grid size-8 place-items-center rounded-full bg-accent font-bold text-navy-950">{i + 1}</span>
                  <h3 className="text-lg font-bold text-ink">{h}</h3>
                  <p className="mt-1 leading-relaxed text-body">{t}</p>
                </li>
              ))}
            </ol>
          ) : (
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {b.steps.map(([h, t], i) => (
                <li key={h} className="rounded-2xl bg-navy-900 p-6 text-white">
                  <span className="font-display text-3xl font-bold text-accent">{i + 1}</span>
                  <h3 className="mt-2 text-lg font-bold text-white">{h}</h3>
                  <p className="mt-1 leading-relaxed text-white/80">{t}</p>
                </li>
              ))}
            </ol>
          )}
        </div>
      );
    case "qa":
      return (
        <div>
          <H2 n={n} layout={layout}>{b.h}</H2>
          <div className="mt-6 space-y-5">
            {b.items.map(([q, a]) => (
              <div key={q}>
                <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-navy-900 px-5 py-3 font-semibold text-white">{q}</p>
                <p className="mt-3 max-w-[90%] rounded-2xl rounded-bl-sm border border-line bg-white px-5 py-4 leading-relaxed text-body dark:bg-surface">{a}</p>
              </div>
            ))}
          </div>
        </div>
      );
    case "split":
      return (
        <div>
          <H2 n={n} layout={layout}>{b.h}</H2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {[b.a, b.b].map((side, i) => (
              <div key={side.h} className={cx("rounded-3xl p-7", i === 0 ? "bg-navy-900 text-white" : "border border-line bg-surface")}>
                <h3 className={cx("text-lg font-bold", i === 0 ? "text-white" : "text-ink")}>{side.h}</h3>
                <ul className="mt-4 space-y-3">
                  {side.p.map((p) => (
                    <li key={p} className={cx("flex gap-2.5 leading-relaxed", i === 0 ? "text-white/85" : "text-body")}>
                      <CheckCircle2 className={cx("mt-1 size-4 shrink-0", i === 0 ? "text-accent" : "text-accent-600")} aria-hidden />{p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      );
    case "list":
      return (
        <div>
          <H2 n={n} layout={layout}>{b.h}</H2>
          {b.intro && <p className="mt-4 text-lg leading-relaxed text-body">{b.intro}</p>}
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {b.items.map(([h, t]) => (
              <li key={h} className="rounded-2xl border border-line bg-white p-6 shadow-card dark:bg-surface">
                <h3 className="font-bold text-ink">{h}</h3>
                <p className="mt-1.5 leading-relaxed text-body">{t}</p>
              </li>
            ))}
          </ul>
        </div>
      );
  }
}

export function LongStoryView({ s, l }: { s: Story; l: StoryLong }) {
  // Chapter numbers skip pull lines.
  const nums = l.blocks.map((_, i) => l.blocks.slice(0, i + 1).filter((x) => x.t !== "pull").length);
  // The long story already covers the summary and detail; only a real client quote (Altura) is repeated in full.
  const showSummary = l.layout !== "editorial" && s.isQuote;
  return (
    <>
      <Hero s={s} l={l} />
      <section className={l.layout === "dossier" ? "bg-surface" : "bg-white"}>
        <Container className="py-16 sm:py-20">
          <div className="mx-auto max-w-3xl space-y-14">
            {showSummary && <Summary s={s} />}
            {l.blocks.map((b, i) => <BlockView key={i} b={b} n={nums[i]} layout={l.layout} first={i === 0} />)}
            {s.link && <TextLink href={s.link.href}>{s.link.label}</TextLink>}
            <p className="rounded-2xl bg-surface px-6 py-5 text-[15px] leading-relaxed text-body">
              Running a property like {s.org.replace(/^Takow · /, "")}?{" "}
              <Link href="/book-demo" className="inline-flex items-center gap-1 font-semibold text-navy-800 hover:underline dark:text-ink">
                Book a demo and we will show you the same setup <ArrowRight className="size-4" aria-hidden />
              </Link>
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}

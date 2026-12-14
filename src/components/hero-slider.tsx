"use client";

import Image from "next/image";
import invoicingHero from "../../public/images/hero/invoicing.webp";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { cx } from "./ui";

// Home hero slideshow: one slide per product line. Copy comes from the product pages on this site.
const slides: { key: string; tab: string; title: [string, string]; text: string | [string, string]; href: string; cta: string }[] = [
  {
    key: "invoicing",
    tab: "Invoicing",
    title: ["Invoicing that gets you", "paid on time."],
    text: ["Send invoices and reminders.", "Match incoming payments."],
    href: "/invoicing",
    cta: "Explore invoicing",
  },
  {
    key: "levy-lease",
    tab: "Levy & Lease",
    title: ["Rent, levies and leases,", "billed and collected."],
    text: ["Track lease renewals.", "Match payments to each unit."],
    href: "/real-estate/rent-collection",
    cta: "Explore levy and lease billing",
  },
  {
    key: "security",
    tab: "Security",
    title: ["Secure every gate.", "Log every visit."],
    text: ["Residents send guest passes.", "Guests enter by QR code or PIN."],
    href: "/access-control",
    cta: "Explore access control",
  },
  {
    key: "meters",
    tab: "Smart Meters",
    title: ["Smart meters that", "bill themselves."],
    text: "Water and power read remotely, billed automatically and paid by M-Pesa, prepaid or postpaid.",
    href: "/smart-meters",
    cta: "Explore smart meters",
  },
];

const INTERVAL = 6000;

export function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  // The first slide appears without fading in, so the headline shows at once; later slides fade in.
  const [moved, setMoved] = useState(false);
  const enter = moved ? "animate-rise" : "animate-lift";

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => { setMoved(true); setI((n) => (n + 1) % slides.length); }, INTERVAL);
    return () => clearTimeout(t);
  }, [i, paused]);

  const s = slides[i];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="What PayServe does"
    >
      {/* Names the slide that is showing; changes with the slides. */}
      <p key={`label-${s.key}`} className={cx(enter, "mb-6 text-xs font-bold uppercase tracking-[0.24em] text-label sm:text-sm")} aria-hidden>{s.tab}</p>

      <div role="tablist" aria-label="Choose a product" className="flex flex-wrap gap-2">
        {slides.map((x, n) => (
          <button
            key={x.key}
            type="button"
            role="tab"
            id={`hero-tab-${x.key}`}
            aria-selected={n === i}
            aria-controls="hero-slide"
            onClick={() => { setMoved(true); setI(n); }}
            className={cx(
              "relative overflow-hidden rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
              n === i ? "border-accent bg-accent text-navy-950" : "border-line text-ink/80 hover:border-navy-800 hover:text-ink",
            )}
          >
            {x.tab}
            {n === i && !paused && (
              <span key={`p-${i}`} aria-hidden className="hero-progress absolute inset-x-0 bottom-0 h-0.5 origin-left bg-navy-950/40" style={{ animationDuration: `${INTERVAL}ms` }} />
            )}
          </button>
        ))}
      </div>

      <div id="hero-slide" role="tabpanel" aria-labelledby={`hero-tab-${s.key}`} aria-live={paused ? "polite" : "off"} key={s.key} className={cx("@container", enter)}>
        <h1 className="mt-8 text-[min(4.1rem,8.5cqi)] font-extrabold leading-[1.08] text-ink">
          <span className="block whitespace-nowrap">{s.title[0]}</span>{" "}
          <em className="block whitespace-nowrap font-serif italic text-accent-600">{s.title[1]}</em>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-body">
          {typeof s.text === "string" ? s.text : <>{s.text[0]}<br />{s.text[1]}</>}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link href="/book-demo" className="inline-flex min-h-14 items-center justify-center rounded-full bg-accent px-8 text-base font-semibold text-navy-950 transition-colors hover:bg-accent-600">Book a Demo</Link>
          <Link href={s.href} className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full border-2 border-navy-900 px-7 text-base font-semibold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white">
            {s.cta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </div>

      <div aria-hidden="true" className="hero-photo-fade relative mt-8 hidden aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl lg:absolute lg:block lg:inset-y-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:w-1/2 lg:max-w-none lg:rounded-none">
        {slides.map((slide, index) => (
          <Image
            key={slide.key}
            src={slide.key === "invoicing" ? invoicingHero : `/images/hero/${slide.key}.webp`}
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, (min-width: 512px) 448px, 100vw"
            loading={index === 0 ? "eager" : "lazy"}
            className={cx(
              "object-cover motion-safe:transition-opacity motion-safe:duration-300",
              // Portrait slides are anchored to the top, so wide or zoomed-out screens crop the feet, never the head.
              slide.key === "invoicing" ? "object-[center_69%]" : "object-top",
              index === i ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
      </div>
    </div>
  );
}

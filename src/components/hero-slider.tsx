"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cx } from "./ui";

// Home hero slideshow: one slide per product line. Copy comes from the product pages on this site.
const slides: { key: string; tab: string; title: ReactNode; text: string; href: string; cta: string }[] = [
  {
    key: "invoicing",
    tab: "Invoicing",
    title: <>Invoicing that gets you <em className="font-serif italic text-accent">paid on time.</em></>,
    text: "PayServe sends your invoices on time, reminds customers automatically, and collects and matches every payment through M-Pesa or your bank.",
    href: "/invoicing",
    cta: "Explore invoicing",
  },
  {
    key: "levy-lease",
    tab: "Levy & Lease",
    title: <>Rent, levies and leases, <em className="font-serif italic text-accent">billed and collected.</em></>,
    text: "Bill rent, service charge and levies from each tenant's start date, remind tenants automatically, match every M-Pesa and bank payment to the right unit, and never miss a lease renewal.",
    href: "/real-estate/rent-collection",
    cta: "Explore levy and lease billing",
  },
  {
    key: "security",
    tab: "Security",
    title: <>Secure every gate. <em className="font-serif italic text-accent">Log every visit.</em></>,
    text: "Residents pre-register guests from their phone, guests enter with a QR code or one-time PIN, passes expire after the visit, and every entry is logged.",
    href: "/access-control",
    cta: "Explore access control",
  },
  {
    key: "meters",
    tab: "Smart Meters",
    title: <>Smart meters that <em className="font-serif italic text-accent">bill themselves.</em></>,
    text: "Water and power read remotely, billed automatically and paid by M-Pesa, prepaid or postpaid.",
    href: "/smart-meters",
    cta: "Explore smart meters",
  },
];

const INTERVAL = 6000;

export function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((n) => (n + 1) % slides.length), INTERVAL);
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
      <p key={`label-${s.key}`} className="animate-rise mb-6 text-xs font-bold uppercase tracking-[0.24em] text-accent sm:text-sm" aria-hidden>{s.tab}</p>

      <div role="tablist" aria-label="Choose a product" className="flex flex-wrap gap-2">
        {slides.map((x, n) => (
          <button
            key={x.key}
            type="button"
            role="tab"
            id={`hero-tab-${x.key}`}
            aria-selected={n === i}
            aria-controls="hero-slide"
            onClick={() => setI(n)}
            className={cx(
              "relative overflow-hidden rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
              n === i ? "border-accent bg-accent text-navy-950" : "border-white/25 text-white/85 hover:border-white/60 hover:text-white",
            )}
          >
            {x.tab}
            {n === i && !paused && (
              <span key={`p-${i}`} aria-hidden className="hero-progress absolute inset-x-0 bottom-0 h-0.5 origin-left bg-navy-950/40" style={{ animationDuration: `${INTERVAL}ms` }} />
            )}
          </button>
        ))}
      </div>

      <div id="hero-slide" role="tabpanel" aria-labelledby={`hero-tab-${s.key}`} aria-live={paused ? "polite" : "off"} key={s.key} className="animate-rise">
        <h1 className="mt-8 text-[2.6rem] font-extrabold leading-[1.03] text-white sm:text-[4.1rem]">{s.title}</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{s.text}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link href="/book-demo" className="inline-flex min-h-14 items-center justify-center rounded-full bg-accent px-8 text-base font-semibold text-navy-950 transition-colors hover:bg-accent-600">Book a Demo</Link>
          <Link href={s.href} className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full border-2 border-white/70 px-7 text-base font-semibold text-white transition-colors hover:bg-white hover:text-navy-950">
            {s.cta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </div>

      <div aria-hidden="true" className="hero-photo-fade relative mt-8 aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:w-1/2 lg:max-w-none lg:rounded-none">
        {slides.map((slide, index) => (
          <Image
            key={slide.key}
            src={`/images/hero/${slide.key}.webp`}
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, (min-width: 512px) 448px, 100vw"
            loading={index === 0 ? "eager" : "lazy"}
            className={cx(
              "object-cover object-[center_15%] motion-safe:transition-opacity motion-safe:duration-300",
              index === i ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
      </div>
    </div>
  );
}

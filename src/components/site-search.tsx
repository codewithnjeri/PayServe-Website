"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import type { SearchEntry } from "@/lib/search-index";
import { cx } from "./ui";
import { track } from "@/lib/track";

// Lower case, no accents; "M-Pesa" matches "mpesa" and "m pesa".
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const words = (s: string) => {
  const n = norm(s);
  return [...n.split(/[^a-z0-9]+/), ...n.split(/[^a-z0-9-]+/).filter((w) => w.includes("-")).map((w) => w.replace(/-/g, ""))].filter(Boolean);
};

type Prepared = SearchEntry & { t: string[]; k: string[]; x: string[] };

function score(e: Prepared, terms: string[]) {
  let total = 0;
  for (const term of terms) {
    const hit = (list: string[]) => list.some((w) => w.startsWith(term));
    const s = hit(e.t) ? 3 : hit(e.k) ? 2 : hit(e.x) ? 1 : 0;
    if (!s) return 0; // every word typed must match somewhere
    total += s;
  }
  if (e.t[0]?.startsWith(terms[0])) total += 1;
  if (e.kind === "Product" || e.kind === "Page") total += 1; // product pages before blog posts and FAQ answers when equally good
  return total;
}

const suggestions = [
  { label: "Smart water meters", q: "water meters" },
  { label: "Rent collection", q: "rent" },
  { label: "Payment reminders", q: "reminders" },
  { label: "eTIMS invoices", q: "etims" },
  { label: "Visitor management", q: "visitors" },
  { label: "Pricing", q: "priced" },
];

export function SiteSearch({ className }: { className?: string }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [index, setIndex] = useState<Prepared[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);

  const open = () => {
    dialog.current?.showModal();
    input.current?.select();
    if (index || failed) return;
    fetch("/search-index.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: SearchEntry[]) => setIndex(data.map((e) => ({ ...e, t: words(e.title), k: words(`${e.keywords ?? ""} ${e.kind}`), x: words(e.text) }))))
      .catch(() => setFailed(true));
  };
  const close = () => dialog.current?.close();

  // Ctrl+K / Cmd+K anywhere, or "/" when not typing in a field.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName));
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const results = useMemo(() => {
    const terms = words(q);
    if (!index || !terms.length) return [];
    return index
      .map((e) => ({ e, s: score(e, terms) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 12)
      .map((r) => r.e);
  }, [index, q]);

  const go = (href: string) => {
    track("Search", { query: q.trim().slice(0, 60), result: href });
    close();
    router.push(href);
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((i) => Math.min(i + 1, results.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((i) => Math.max(i - 1, 0)); }
    else if (e.key === "Enter" && results[active]) { e.preventDefault(); go(results[active].href); }
  };

  return (
    <>
      <button type="button" onClick={open} aria-label="Search the site" aria-keyshortcuts="Control+K /" className={cx("grid size-11 place-items-center rounded-full text-white transition-colors hover:bg-white/10", className)}>
        <Search className="size-5" aria-hidden />
      </button>

      <dialog
        ref={dialog}
        aria-label="Search PayServe"
        onClick={(e) => { if (e.target === dialog.current) close(); }}
        className="m-0 mx-auto mt-[8vh] w-[min(100vw-2rem,40rem)] max-w-none overflow-hidden rounded-2xl border border-line bg-white p-0 text-ink shadow-lift backdrop:bg-navy-950/60 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-center gap-3 border-b-2 border-line px-5 transition-colors focus-within:border-accent">
          <Search className="size-5 shrink-0 text-muted" aria-hidden />
          <input
            ref={input}
            type="search"
            value={q}
            onChange={(e) => { setQ(e.target.value); setActive(0); }}
            onKeyDown={onInputKey}
            placeholder="Search products, guides, clients and questions"
            aria-label="Search"
            aria-controls="site-search-results"
            aria-activedescendant={results[active] ? `site-search-${active}` : undefined}
            style={{ outline: "none" }} // focus shows as the orange line under the bar; the site-wide outline would be clipped here
            className="min-h-16 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
          />
          <button type="button" onClick={close} aria-label="Close search" className="grid size-9 place-items-center rounded-full text-muted hover:bg-navy-50 hover:text-ink">
            <X className="size-5" aria-hidden />
          </button>
        </div>

        <div className="max-h-[min(60vh,32rem)] overflow-y-auto p-2">
          {failed ? (
            <p className="px-4 py-6 text-center text-body">Search isn&apos;t available right now. Try the menu, or <Link href="/book-demo" onClick={close} className="font-semibold text-navy-800 underline">ask our team</Link>.</p>
          ) : !q.trim() ? (
            <div className="px-3 py-3">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Popular</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button key={s.q} type="button" onClick={() => { setQ(s.q); setActive(0); input.current?.focus(); }} className="rounded-full border border-line px-3.5 py-1.5 text-sm font-semibold text-navy-900 hover:border-navy-800 hover:bg-navy-50">
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          ) : !index ? (
            <p className="px-4 py-6 text-center text-muted">Loading…</p>
          ) : results.length === 0 ? (
            <p className="px-4 py-6 text-center text-body">
              Nothing found for &ldquo;{q}&rdquo;. <Link href="/book-demo" onClick={close} className="font-semibold text-navy-800 underline">Ask our team</Link> instead.
            </p>
          ) : (
            <ul id="site-search-results" role="listbox" aria-label="Search results">
              {results.map((r, i) => (
                <li key={`${r.kind}-${r.href}-${r.title}`} id={`site-search-${i}`} role="option" aria-selected={i === active}>
                  <Link
                    href={r.href}
                    onClick={() => { track("Search", { query: q.trim().slice(0, 60), result: r.href }); close(); }}
                    onMouseMove={() => setActive(i)}
                    className={cx("group flex items-start gap-3 rounded-xl px-4 py-3", i === active && "bg-navy-50")}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-accent-600">{r.kind}</span>
                      <span className="mt-0.5 block font-semibold text-ink">{r.title}</span>
                      <span className="mt-0.5 line-clamp-2 block text-sm leading-snug text-body">{r.text}</span>
                    </span>
                    <ArrowRight className={cx("mt-5 size-4 shrink-0 text-navy-800 transition-opacity", i === active ? "opacity-100" : "opacity-0")} aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <p className="hidden border-t border-line px-5 py-2.5 text-xs text-muted sm:block">
          <kbd className="rounded border border-line px-1.5 font-sans">↑</kbd> <kbd className="rounded border border-line px-1.5 font-sans">↓</kbd> to move, <kbd className="rounded border border-line px-1.5 font-sans">Enter</kbd> to open, <kbd className="rounded border border-line px-1.5 font-sans">Esc</kbd> to close. Open search any time with <kbd className="rounded border border-line px-1.5 font-sans">Ctrl K</kbd> or <kbd className="rounded border border-line px-1.5 font-sans">/</kbd>.
        </p>
      </dialog>
    </>
  );
}

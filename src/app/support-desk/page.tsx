import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { CheckCircle2, Paperclip, Phone, Search } from "lucide-react";
import { Container, cx } from "@/components/ui";
import { WhatsAppIcon } from "@/components/app-icons";
import { currentAgent, supportDeskConfigured } from "@/lib/support-auth";
import { listTickets, ticketCounts, ticketsDbConfigured, type TicketStatus } from "@/lib/tickets-db";
import { markTicket, signOut } from "./actions";
import { SignInForm, StatusButton } from "./DeskForms";

export const metadata: Metadata = { title: "Support desk", robots: { index: false, follow: false } };

type Search = { status?: string; q?: string };

export default function SupportDeskPage({ searchParams }: { searchParams: Promise<Search> }) {
  return (
    <section className="min-h-[70vh] bg-surface">
      <Container className="py-12">
        <Suspense fallback={<p className="text-body">Loading the support desk…</p>}>
          <Desk searchParams={searchParams} />
        </Suspense>
      </Container>
    </section>
  );
}

const when = new Intl.DateTimeFormat("en-KE", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Nairobi" });

const whatsappFor = (phone: string, ref: string) => {
  let n = phone.replace(/[^\d]/g, "");
  if (n.startsWith("0")) n = `254${n.slice(1)}`;
  return `https://wa.me/${n}?text=${encodeURIComponent(`Hi, this is PayServe support about your ticket ${ref}.`)}`;
};

async function Desk({ searchParams }: { searchParams: Promise<Search> }) {
  await connection(); // settings are read at request time, never baked in at build time
  if (!supportDeskConfigured() || !ticketsDbConfigured()) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-line bg-white p-8">
        <h1 className="text-3xl font-extrabold">Support desk</h1>
        <p className="mt-3 text-body">
          The support desk is not switched on yet. Set <code>SUPPORT_DESK_PASSWORD</code> (at least 8 characters) and <code>DATABASE_URL</code> on the server, then reload this page.
        </p>
      </div>
    );
  }

  const agent = await currentAgent();
  if (!agent) return <SignInForm />;

  const { status: rawStatus, q = "" } = await searchParams;
  const filter: TicketStatus | "all" = rawStatus === "solved" || rawStatus === "all" ? rawStatus : "open";
  const [tickets, counts] = await Promise.all([listTickets(filter, q), ticketCounts()]);
  const tab = (s: typeof filter) => `/support-desk?status=${s}${q ? `&q=${encodeURIComponent(q)}` : ""}`;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-label">PayServe support</p>
          <h1 className="mt-2 text-4xl font-extrabold">Support desk</h1>
        </div>
        <form action={signOut} className="flex items-center gap-3 text-sm text-body">
          Signed in as <b className="text-ink">{agent}</b>
          <button className="rounded-full border border-line bg-white px-4 py-2 font-semibold hover:border-navy-800">Sign out</button>
        </form>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <nav aria-label="Ticket status" className="flex gap-2">
          {([["open", "Open", counts.open], ["solved", "Solved", counts.solved], ["all", "All", counts.all]] as const).map(([s, label, n]) => (
            <Link key={s} href={tab(s)} aria-current={filter === s ? "page" : undefined}
              className={cx("rounded-full border px-4 py-2 text-sm font-semibold", filter === s ? "border-navy-900 bg-navy-900 text-white" : "border-line bg-white text-ink hover:border-navy-800")}>
              {label} <span className="opacity-70">({n})</span>
            </Link>
          ))}
        </nav>
        <form className="flex items-center gap-2" role="search">
          <input type="hidden" name="status" value={filter} />
          <label className="relative">
            <span className="sr-only">Search tickets</span>
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
            <input name="q" defaultValue={q} placeholder="Reference, name, phone, words…" className="min-h-10 w-72 rounded-full border border-line bg-white pl-9 pr-4 text-sm outline-none focus:border-navy-800" />
          </label>
        </form>
      </div>

      {tickets.length === 0 ? (
        <p className="mt-10 rounded-3xl border border-dashed border-line bg-white p-10 text-center text-body">
          {filter === "open" && !q ? "No open tickets. Nice work." : "No tickets match."}
        </p>
      ) : (
        <ul className="mt-6 space-y-4">
          {tickets.map((t) => (
            <li key={t.id} className={cx("rounded-3xl border bg-white p-6", t.status === "solved" ? "border-line opacity-80" : t.urgent ? "border-[#b42318]" : "border-line")}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-sm font-bold text-navy-800">{t.ref}</span>
                  {t.urgent && t.status === "open" && <span className="rounded-full bg-[#b42318] px-2.5 py-0.5 text-xs font-bold text-white">Urgent</span>}
                  {t.status === "solved" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#e7f6ec] px-2.5 py-0.5 text-xs font-bold text-[#0a6b31]">
                      <CheckCircle2 className="size-3.5" aria-hidden /> Solved{t.solvedBy ? ` by ${t.solvedBy}` : ""}{t.solvedAt ? `, ${when.format(t.solvedAt)}` : ""}
                    </span>
                  )}
                  <span className="text-sm text-muted">{when.format(t.createdAt)}</span>
                </div>
                <form action={markTicket}>
                  <input type="hidden" name="id" value={t.id} />
                  <input type="hidden" name="status" value={t.status === "solved" ? "open" : "solved"} />
                  <StatusButton solved={t.status === "solved"} />
                </form>
              </div>

              <p className="mt-4 whitespace-pre-wrap text-ink">{t.issue}</p>

              {t.files.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-3">
                  {t.files.map((f) => (
                    <a key={f.id} href={`/api/support-desk/files/${f.id}`} target="_blank" rel="noopener noreferrer" title={f.filename}
                      className="group block overflow-hidden rounded-xl border border-line">
                      {/* eslint-disable-next-line @next/next/no-img-element -- private, signed-in images served by our own route */}
                      <img src={`/api/support-desk/files/${f.id}`} alt={`Screenshot: ${f.filename}`} className="h-28 w-40 object-cover transition-transform group-hover:scale-105" />
                    </a>
                  ))}
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-4 text-sm text-body">
                <b className="text-ink">{t.name}</b>
                {t.company && <span>{t.company}</span>}
                <a href={`tel:${t.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 hover:text-navy-800"><Phone className="size-4" aria-hidden />{t.phone}</a>
                <a href={whatsappFor(t.phone, t.ref)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-navy-800"><WhatsAppIcon className="size-5" />WhatsApp</a>
                {t.email && <a href={`mailto:${t.email}?subject=${encodeURIComponent(`Your PayServe ticket ${t.ref}`)}`} className="hover:text-navy-800">{t.email}</a>}
                {t.files.length > 0 && <span className="inline-flex items-center gap-1"><Paperclip className="size-4" aria-hidden />{t.files.length}</span>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

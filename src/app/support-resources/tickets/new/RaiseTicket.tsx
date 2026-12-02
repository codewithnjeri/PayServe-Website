"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Headset, Search } from "lucide-react";
import { cx } from "@/components/ui";
import { WhatsAppIcon } from "@/components/app-icons";
import { site } from "@/lib/site";

const articles = [
  { title: "How to buy water tokens by M-Pesa", area: "Smart water meters", words: ["water", "token", "credit", "meter", "prepaid"] },
  { title: "Why is my invoice showing a balance after I paid?", area: "Payments", words: ["paid", "balance", "invoice", "mpesa", "m-pesa", "payment"] },
  { title: "Resetting a resident's gate access PIN", area: "Access control", words: ["gate", "pin", "qr", "access", "guest"] },
  { title: "Changing your reminder schedule", area: "PayServe OnTime", words: ["reminder", "schedule", "sms", "whatsapp"] },
];

const input = "mt-2 min-h-12 w-full rounded-xl border border-[#c9cfdb] bg-white px-4 text-base font-normal text-ink outline-none transition focus:border-navy-800 focus:ring-4 focus:ring-navy-100";

// Tickets go to the PayServe support team on WhatsApp, with the details already typed in.
function whatsappLink(d: { issue: string; urgent: boolean; name: string; phone: string; company: string }) {
  const lines = [
    `Hi PayServe support, I would like to raise a ticket.${d.urgent ? " It is urgent." : ""}`,
    "",
    d.issue,
    "",
    `Name: ${d.name}`,
    `Phone: ${d.phone}`,
    ...(d.company ? [`Company or property: ${d.company}`] : []),
  ];
  return `${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function RaiseTicket() {
  const [text, setText] = useState("");
  const [urgent, setUrgent] = useState<boolean | null>(null);
  const [link, setLink] = useState<string | null>(null);

  const suggestions = useMemo(() => {
    const q = text.toLowerCase();
    if (q.trim().length < 3) return [];
    return articles.filter((a) => a.words.some((w) => q.includes(w)));
  }, [text]);

  // Opened straight from the click so browsers do not block it as a pop-up.
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const ticket = {
      issue: text.trim(),
      urgent: urgent === true,
      name: String(f.get("name") ?? "").trim(),
      phone: String(f.get("phone") ?? "").trim(),
      company: String(f.get("company") ?? "").trim(),
    };
    const url = whatsappLink(ticket);
    window.open(url, "_blank", "noopener,noreferrer");
    setLink(url);
    // Also keep a copy in the server log; the visitor does not wait for it.
    fetch("/api/tickets", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(ticket) }).catch(() => {});
  }

  if (link) {
    return (
      <div className="rounded-3xl border border-line bg-white p-8 shadow-lift sm:p-10" aria-live="polite">
        <CheckCircle2 className="size-12 text-success" />
        <h2 className="mt-4 text-2xl font-extrabold">Almost done. Press send in WhatsApp.</h2>
        <p className="mt-2 text-body">
          We opened WhatsApp with your ticket to the PayServe support team. Press send there, and attach a screenshot in the chat if it helps.
          We reply within {urgent ? "1 hour" : "1 business day"}.
        </p>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#25D366] px-6 font-bold text-white transition-colors hover:bg-[#1ebe5b]"
        >
          <WhatsAppIcon className="size-7 bg-white/20" /> WhatsApp did not open? Send it here
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-3xl border border-line bg-white p-7 shadow-lift sm:p-10">
      <label htmlFor="issue" className="text-lg font-bold">What is wrong?</label>
      <p id="issue-hint" className="mt-1 text-sm text-muted">Include a unit, meter or M-Pesa reference if you have one. We work out the rest.</p>
      <textarea id="issue" aria-describedby="issue-hint" required rows={5} value={text} onChange={(e) => setText(e.target.value)}
        placeholder="e.g. Unit B-1204 paid by M-Pesa but the invoice still shows a balance"
        className="mt-4 w-full rounded-2xl border border-[#c9cfdb] p-4 text-base outline-none focus:border-navy-800 focus:ring-4 focus:ring-navy-100" />

      {suggestions.length > 0 && (
        <div className="mt-4 rounded-2xl bg-surface p-5" aria-live="polite">
          <p className="flex items-center gap-2 text-sm font-semibold text-muted"><Search className="size-4" /> These might answer it right away</p>
          <ul className="mt-3 space-y-2">
            {suggestions.map((s) => (
              <li key={s.title}><span className="font-semibold text-navy-800">{s.title}</span> <span className="text-sm text-muted">· {s.area}</span></li>
            ))}
          </ul>
        </div>
      )}

      <fieldset className="mt-6">
        <legend className="font-bold">Is something down right now?</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {[{ v: true, t: "Yes, it is urgent", d: "Water or power off, gate not opening, or invoices not going out" }, { v: false, t: "No", d: "It can wait for a normal reply" }].map((o) => (
            <label key={o.t} className={cx("flex cursor-pointer gap-3 rounded-2xl border-2 p-4", urgent === o.v ? (o.v ? "border-[#b42318] bg-[#fdf2f2]" : "border-navy-900 bg-navy-50") : "border-line")}>
              <input type="radio" name="urgent" required checked={urgent === o.v} onChange={() => setUrgent(o.v)} className="mt-1" />
              <span><b className="block">{o.t}</b><span className="text-sm text-muted">{o.d}</span></span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold">Your name<input required name="name" autoComplete="name" className={input} /></label>
        <label className="block text-sm font-semibold">Phone or WhatsApp<input required name="phone" type="tel" autoComplete="tel" placeholder="+254" className={input} /></label>
        <label className="block text-sm font-semibold sm:col-span-2">Company or property <span className="font-normal text-muted">(optional)</span><input name="company" autoComplete="organization" className={input} /></label>
      </div>

      <div className="mt-6 flex items-center gap-3 rounded-2xl border border-line px-4 py-3 text-sm">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-navy-100 text-navy-800"><Headset className="size-4" aria-hidden /></span>
        <span className="flex-1">Your ticket goes straight to the <b>PayServe support team</b> on WhatsApp. You can attach a screenshot in the chat.</span>
      </div>

      <button type="submit" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-accent px-8 text-base font-bold text-navy-950 hover:bg-accent-600">Send</button>
      <p className="mt-4 text-sm text-muted">Opens WhatsApp with your ticket ready to send. We sort the product area and priority for you.</p>
    </form>
  );
}

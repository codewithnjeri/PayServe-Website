"use client";

import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { cx } from "@/components/ui";
import { OfferDaysLeft } from "@/components/interactive";
import { offer, site } from "@/lib/site";
import { WhatsAppIcon } from "@/components/app-icons";
import { requestKind, requestLabels } from "@/lib/sales-request";
import { track } from "@/lib/track";

const needs = [
  { value: "invoicing", title: "Invoicing for my business", sub: "PayServe OnTime" },
  { value: "real-estate", title: "Billing, meters or gate for a property", sub: "PayServe for Real Estate" },
];

const initialNeed = "invoicing";
const input = "min-h-12 w-full rounded-xl border border-[#c9cfdb] bg-white px-4 text-base font-normal text-ink outline-none transition focus:border-navy-800 focus:ring-4 focus:ring-navy-100";

const needLabel: Record<string, string> = { invoicing: "Invoicing for my business", "real-estate": "Billing, meters or gate for a property" };

// Opens WhatsApp to PayServe's number with the demo request already typed, so the visitor only has to press send.
function whatsappLink(d: Record<string, string>) {
  const lines = [
    `Hi PayServe, I am contacting you about a ${requestLabels[requestKind(d.request)].toLowerCase()}.`,
    `Name: ${d.name ?? ""}`,
    `Phone: ${d.phone ?? ""}`,
    `Email: ${d.email ?? ""}`,
    `Interested in: ${needLabel[d.need] ?? d.need ?? ""}`,
  ];
  return `${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function DemoForm() {
  const [kind, setKind] = useState<keyof typeof requestLabels>("demo");
  const [need, setNeed] = useState(initialNeed);
  const [sent, setSent] = useState<Record<string, string> | null>(null);

  // Pre-select from ?for=real-estate, or from the page the visitor came from.
  useEffect(() => {
    queueMicrotask(() => setKind(requestKind(new URLSearchParams(window.location.search).get("request"))));
    const p = new URLSearchParams(window.location.search).get("for");
    const fromProperty = p === "real-estate" || (!p && /real-estate|smart-meters|access-control/.test(document.referrer));
    if (fromProperty) queueMicrotask(() => setNeed("real-estate"));
  }, []);

  // The request goes to PayServe on WhatsApp: open the chat with the details typed in.
  // Opened straight from the click so browsers do not block it as a pop-up.
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    window.open(whatsappLink(data), "_blank", "noopener,noreferrer");
    setSent(data);
    if (kind === "demo") track("Demo requested", { interest: data.need });
    track("Sales contact started", { request_type: kind, interest: data.need });
    // Count delivery separately from opening WhatsApp.
    fetch("/api/demo", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data), keepalive: true })
      .then(async (response) => {
        if (response.ok && (await response.json()).emailed) {
          track("generate_lead", { request_type: kind, interest: data.need });
        }
      }).catch(() => {});
  }

  if (sent) {
    return (
      <div className="rounded-3xl border border-line bg-white p-8 shadow-lift sm:p-10" aria-live="polite">
        <CheckCircle2 className="size-12 text-success" />
        <h2 className="mt-4 text-2xl font-extrabold">Almost done. Press send in WhatsApp.</h2>
        <p className="mt-2 text-body">We opened WhatsApp with your request to PayServe. Press send there, and suggest a time if you like. We reply within one working day.</p>
        <a
          href={whatsappLink(sent)}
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
      <label className="mb-5 block text-sm font-semibold">Reason for contacting sales
        <select name="request" value={kind} onChange={(e) => setKind(requestKind(e.target.value))} className={cx(input, "mt-2")}>
          {Object.entries(requestLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>
      <fieldset>
        <legend className="text-sm font-semibold">What do you need?</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {needs.map((n) => (
            <label key={n.value} className={cx("flex cursor-pointer gap-3 rounded-2xl border-2 p-4 transition-colors", need === n.value ? "border-navy-900 bg-navy-50" : "border-line hover:border-navy-100")}>
              <input type="radio" name="need" value={n.value} checked={need === n.value} onChange={() => setNeed(n.value)} className="mt-1 accent-[#001858]" />
              <span><b className="block leading-snug">{n.title}</b><span className="text-sm text-muted">{n.sub}</span></span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-6 space-y-5">
        <label className="block text-sm font-semibold">Your name<input required name="name" autoComplete="name" className={cx(input, "mt-2")} /></label>
        <label className="block text-sm font-semibold">Phone or WhatsApp<input required name="phone" type="tel" autoComplete="tel" placeholder="+254" className={cx(input, "mt-2")} /></label>
        <label className="block text-sm font-semibold">Work email<input required name="email" type="email" autoComplete="email" className={cx(input, "mt-2")} /></label>
      </div>
      {offer.enabled && (
        <p className="mt-6 flex items-center gap-2 rounded-xl bg-success/10 px-4 py-3 text-[15px] font-semibold text-[#14672f]">
          <CheckCircle2 className="size-5" /> 15% special offer applied
          <span className="font-normal"><OfferDaysLeft endsAt={offer.endsAt} /></span>
        </p>
      )}
      <button type="submit" className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-accent text-lg font-bold text-navy-950 transition-colors hover:bg-accent-600">
        {kind === "quote" ? "Request my quotation" : kind === "enquiry" ? "Send my enquiry" : "Request my demo"}
      </button>
      <p className="mt-4 text-sm leading-relaxed text-muted">Opens WhatsApp with your details ready to send to PayServe. We reply within one working day. Invoice volumes, payment methods and the rest, we cover on the call.</p>
    </form>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, Headset, ImagePlus, Search, X } from "lucide-react";
import { cx } from "@/components/ui";
import { WhatsAppIcon } from "@/components/app-icons";
import { site } from "@/lib/site";

const articles = [
  { title: "How to buy water tokens by M-Pesa", area: "Smart water meters", words: ["water", "token", "credit", "meter", "prepaid"] },
  { title: "Why is my invoice showing a balance after I paid?", area: "Payments", words: ["paid", "balance", "invoice", "mpesa", "m-pesa", "payment"] },
  { title: "Resetting a resident's gate access PIN", area: "Access control", words: ["gate", "pin", "qr", "access", "guest"] },
  { title: "Changing your reminder schedule", area: "PayServe Collect", words: ["reminder", "schedule", "sms", "whatsapp"] },
];

const input = "mt-2 min-h-12 w-full rounded-xl border border-[#c9cfdb] bg-white px-4 text-base font-normal text-ink outline-none transition focus:border-navy-800 focus:ring-4 focus:ring-navy-100";

const MAX_SHOTS = 3;
const MAX_TOTAL = 4 * 1024 * 1024; // matches the server limit
const IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp", "image/gif"];

type Shot = { id: string; file: File; url: string };
type Result = { ref: string; saved: boolean; emailed: boolean; urgent: boolean; whatsapp: string; shots: number };

const newRef = () => `PS-${Date.now().toString(36).slice(-5).toUpperCase()}${Math.random().toString(36).slice(2, 4).toUpperCase()}`;

// Phone photos and full-screen captures can be several MB. Shrink big ones so three always fit.
async function shrink(file: File): Promise<File> {
  if (file.type === "image/gif" || file.size < 700 * 1024) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.85));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file;
  }
}

function whatsappLink(d: { ref: string; issue: string; urgent: boolean; name: string; shots: number }) {
  const lines = [
    `Hi PayServe support, this is about my ticket ${d.ref}.${d.urgent ? " It is urgent." : ""}`,
    "",
    d.issue,
    "",
    `Name: ${d.name}`,
    ...(d.shots ? [`I attached ${d.shots} screenshot${d.shots > 1 ? "s" : ""} to the ticket.`] : []),
  ];
  return `${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function RaiseTicket() {
  const [text, setText] = useState("");
  const [urgent, setUrgent] = useState<boolean | null>(null);
  const [shots, setShots] = useState<Shot[]>([]);
  const [shotError, setShotError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const shotsRef = useRef(shots);

  useEffect(() => {
    shotsRef.current = shots;
  }, [shots]);
  // Free the preview images when the form goes away.
  useEffect(() => () => shotsRef.current.forEach((s) => URL.revokeObjectURL(s.url)), []);

  const suggestions = useMemo(() => {
    const q = text.toLowerCase();
    if (q.trim().length < 3) return [];
    return articles.filter((a) => a.words.some((w) => q.includes(w)));
  }, [text]);

  async function addFiles(list: FileList | File[]) {
    setShotError(null);
    const all = Array.from(list);
    const images = all.filter((f) => IMAGE_TYPES.includes(f.type));
    if (images.length < all.length) setShotError("Only PNG, JPG, WebP or GIF images can be attached.");
    const room = MAX_SHOTS - shots.length;
    if (images.length > room) setShotError(`You can attach up to ${MAX_SHOTS} screenshots.`);
    const added = await Promise.all(images.slice(0, Math.max(0, room)).map(shrink));
    const total = [...shots.map((s) => s.file), ...added].reduce((n, f) => n + f.size, 0);
    if (total > MAX_TOTAL) {
      setShotError("Those screenshots are too large together. Try fewer or smaller images.");
      return;
    }
    setShots((prev) => [...prev, ...added.map((file) => ({ id: crypto.randomUUID(), file, url: URL.createObjectURL(file) }))]);
  }

  function removeShot(id: string) {
    setShots((prev) => {
      const s = prev.find((x) => x.id === id);
      if (s) URL.revokeObjectURL(s.url);
      return prev.filter((x) => x.id !== id);
    });
    setShotError(null);
  }

  // Paste a screenshot straight from the clipboard (Print Screen, Snipping Tool, Cmd+Shift+4…).
  function onPaste(e: React.ClipboardEvent) {
    const files = Array.from(e.clipboardData.files).filter((f) => f.type.startsWith("image/"));
    if (files.length) {
      e.preventDefault();
      void addFiles(files.map((f, i) => (f.name && f.name !== "image.png" ? f : new File([f], `pasted-screenshot-${shots.length + i + 1}.png`, { type: f.type }))));
    }
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    setError(null);
    const f = new FormData(e.currentTarget);
    const ref = newRef();
    const ticket = {
      ref,
      issue: text.trim(),
      urgent: urgent === true,
      name: String(f.get("name") ?? "").trim(),
      phone: String(f.get("phone") ?? "").trim(),
      email: String(f.get("email") ?? "").trim(),
      company: String(f.get("company") ?? "").trim(),
    };
    const body = new FormData();
    Object.entries(ticket).forEach(([k, v]) => body.append(k, String(v)));
    body.append("website", String(f.get("website") ?? ""));
    shots.forEach((s) => body.append("screenshots", s.file, s.file.name));

    setSending(true);
    try {
      const res = await fetch("/api/tickets", { method: "POST", body });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; saved?: boolean; emailed?: boolean; ref?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Your ticket could not be sent. Please try again, or WhatsApp us.");
        return;
      }
      const finalRef = data.ref ?? ref;
      setResult({
        ref: finalRef,
        saved: Boolean(data.saved),
        emailed: Boolean(data.emailed),
        urgent: ticket.urgent,
        shots: shots.length,
        whatsapp: whatsappLink({ ...ticket, ref: finalRef, shots: shots.length }),
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError("You seem to be offline. Check your connection and press Send again.");
    } finally {
      setSending(false);
    }
  }

  if (result) {
    const reached = result.saved || result.emailed;
    return (
      <div className="rounded-3xl border border-line bg-white p-8 shadow-lift sm:p-10" aria-live="polite">
        {reached ? <CheckCircle2 className="size-12 text-success" /> : <AlertTriangle className="size-12 text-accent-600" />}
        <h2 className="mt-4 text-2xl font-extrabold">{reached ? "Ticket sent to PayServe support." : "Please send your ticket on WhatsApp."}</h2>
        <p className="mt-3 text-body">
          Your reference is <b className="font-mono text-ink">{result.ref}</b>. Keep it in case you need to follow up.
        </p>
        {reached ? (
          <p className="mt-2 text-body">
            {result.shots > 0 && `Your ${result.shots === 1 ? "screenshot is" : `${result.shots} screenshots are`} attached. `}
            We reply within {result.urgent ? "1 hour" : "1 business day"}. Want a faster chat? Send it on WhatsApp too.
          </p>
        ) : (
          <p className="mt-2 text-body">
            Our ticket system did not take it this time. Press the button below to send it on WhatsApp instead{result.shots > 0 && ", and attach your screenshot in the chat"}.
          </p>
        )}
        <a
          href={result.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#25D366] px-6 font-bold text-white transition-colors hover:bg-[#1ebe5b]"
        >
          <WhatsAppIcon className="size-7 bg-white/20" /> {reached ? "Also chat on WhatsApp" : "Send on WhatsApp"}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} onPaste={onPaste} className="rounded-3xl border border-line bg-white p-7 shadow-lift sm:p-10">
      <label htmlFor="issue" className="text-lg font-bold">What is wrong?</label>
      <p id="issue-hint" className="mt-1 text-sm text-muted">Include a unit, meter or M-Pesa reference if you have one. We work out the rest.</p>
      <textarea id="issue" aria-describedby="issue-hint" required rows={5} maxLength={5000} value={text} onChange={(e) => setText(e.target.value)}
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

      {/* Screenshots */}
      <div className="mt-6">
        <p className="font-bold">Screenshots <span className="font-normal text-muted">(optional, up to {MAX_SHOTS})</span></p>
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => { e.preventDefault(); setDragging(false); void addFiles(e.dataTransfer.files); }}
          className={cx("mt-3 rounded-2xl border-2 border-dashed p-4 transition-colors", dragging ? "border-navy-800 bg-navy-50" : "border-[#c9cfdb]")}
        >
          <div className="flex flex-wrap items-center gap-3">
            {shots.map((s) => (
              <div key={s.id} className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element -- local preview of the visitor's own file */}
                <img src={s.url} alt={`Screenshot: ${s.file.name}`} className="h-20 w-28 rounded-xl border border-line object-cover" />
                <button type="button" onClick={() => removeShot(s.id)} aria-label={`Remove ${s.file.name}`}
                  className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-navy-950 text-white shadow hover:bg-[#b42318]">
                  <X className="size-3.5" aria-hidden />
                </button>
              </div>
            ))}
            {shots.length < MAX_SHOTS && (
              <button type="button" onClick={() => fileInput.current?.click()}
                className="flex min-h-20 flex-1 items-center gap-3 rounded-xl px-3 text-left text-sm text-body hover:bg-surface">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-navy-100 text-navy-800"><ImagePlus className="size-5" aria-hidden /></span>
                <span><b className="block text-ink">Add a screenshot</b>Choose a file, drag it here, or paste it with Ctrl+V</span>
              </button>
            )}
          </div>
          <input ref={fileInput} type="file" accept={IMAGE_TYPES.join(",")} multiple className="sr-only" tabIndex={-1} aria-hidden
            onChange={(e) => { if (e.target.files) void addFiles(e.target.files); e.target.value = ""; }} />
        </div>
        {shotError && <p role="alert" className="mt-2 text-sm font-semibold text-[#b42318]">{shotError}</p>}
      </div>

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
        <label className="block text-sm font-semibold">Your name<input required name="name" autoComplete="name" maxLength={120} className={input} /></label>
        <label className="block text-sm font-semibold">Phone or WhatsApp<input required name="phone" type="tel" autoComplete="tel" placeholder="+254" maxLength={40} className={input} /></label>
        <label className="block text-sm font-semibold">Email <span className="font-normal text-muted">(optional)</span><input name="email" type="email" autoComplete="email" maxLength={200} className={input} /></label>
        <label className="block text-sm font-semibold">Company or property <span className="font-normal text-muted">(optional)</span><input name="company" autoComplete="organization" maxLength={200} className={input} /></label>
        {/* Hidden from people; bots fill it in. */}
        <label className="sr-only" aria-hidden>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="mt-6 flex items-center gap-3 rounded-2xl border border-line px-4 py-3 text-sm">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-navy-100 text-navy-800"><Headset className="size-4" aria-hidden /></span>
        <span className="flex-1">Your ticket and screenshots go straight to the <b>PayServe support team</b>. You get a reference number to follow up.</span>
      </div>

      {error && <p role="alert" className="mt-6 rounded-xl bg-[#fdf2f2] px-4 py-3 text-sm font-semibold text-[#b42318]">{error}</p>}

      <button type="submit" disabled={sending} className="mt-6 inline-flex min-h-12 items-center rounded-full bg-accent px-8 text-base font-bold text-navy-950 hover:bg-accent-600 disabled:opacity-60">
        {sending ? "Sending…" : "Send ticket"}
      </button>
      <p className="mt-4 text-sm text-muted">We sort the product area and priority for you.</p>
    </form>
  );
}

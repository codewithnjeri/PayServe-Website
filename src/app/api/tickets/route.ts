import { NextResponse } from "next/server";
import { site } from "@/lib/site";
import { saveTicket, ticketsDbConfigured } from "@/lib/tickets-db";

// Support tickets from /support-resources/tickets/new.
// 1. Saved in the database, where the support team sees them at /support-desk and marks them solved.
// 2. Emailed with the screenshots to the support inbox through Resend.
// The form also opens WhatsApp with the same reference, so support can match the chat to the ticket.
//
// Env:
//   DATABASE_URL        Postgres connection string (tickets are saved only when set)
//   RESEND_API_KEY      Resend key (tickets are emailed only when set)
//   TICKETS_FROM_EMAIL  sender on a domain verified in Resend, e.g. "PayServe Tickets <tickets@payserve.co.ke>"
//   TICKETS_TO_EMAIL    optional, overrides the inbox (defaults to support@payserve.co.ke)
//   SITE_URL            optional, the site address used for the support desk link in the email

const MAX_FILES = 3;
const MAX_TOTAL_BYTES = 4 * 1024 * 1024; // Vercel Functions accept request bodies up to 4.5 MB
const IMAGE_TYPES = new Set(["image/png", "image/jpeg", "image/webp", "image/gif"]);

const text = (v: FormDataEntryValue | null, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const newRef = () => `PS-${Date.now().toString(36).slice(-5).toUpperCase()}${Math.random().toString(36).slice(2, 4).toUpperCase()}`;

export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "We could not read the ticket. Please try again." }, { status: 400 });
  }

  // People never see this field; bots fill it in.
  if (text(form.get("website"), 200)) return NextResponse.json({ ok: true, saved: false, emailed: false, ref: newRef() });

  const ticket = {
    ref: /^PS-[A-Z0-9]{4,12}$/.test(text(form.get("ref"), 20)) ? text(form.get("ref"), 20) : newRef(),
    issue: text(form.get("issue"), 5000),
    urgent: form.get("urgent") === "true",
    name: text(form.get("name"), 120),
    phone: text(form.get("phone"), 40),
    email: text(form.get("email"), 200),
    company: text(form.get("company"), 200),
  };
  if (!ticket.issue || !ticket.name || !ticket.phone) {
    return NextResponse.json({ ok: false, error: "Please fill in what is wrong, your name and your phone number." }, { status: 422 });
  }
  if (ticket.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ticket.email)) {
    return NextResponse.json({ ok: false, error: "That email address does not look right." }, { status: 422 });
  }

  const uploads = form.getAll("screenshots").filter((f): f is File => typeof f !== "string" && f.size > 0);
  if (uploads.length > MAX_FILES) return NextResponse.json({ ok: false, error: `Attach up to ${MAX_FILES} screenshots.` }, { status: 422 });
  if (uploads.some((f) => !IMAGE_TYPES.has(f.type))) return NextResponse.json({ ok: false, error: "Screenshots must be PNG, JPG, WebP or GIF images." }, { status: 422 });
  if (uploads.reduce((n, f) => n + f.size, 0) > MAX_TOTAL_BYTES) return NextResponse.json({ ok: false, error: "The screenshots are too large. Try fewer or smaller images." }, { status: 413 });

  const files = await Promise.all(
    uploads.map(async (f, i) => ({
      filename: (f.name && f.name !== "blob" ? f.name : `screenshot-${i + 1}.${f.type.split("/")[1]}`).slice(0, 120),
      contentType: f.type,
      data: Buffer.from(await f.arrayBuffer()),
    })),
  );

  const [saved, emailed] = await Promise.all([save(ticket, files), email(ticket, files)]);

  if (!saved && !emailed) {
    // Nothing reached the team: keep a copy in the server log so the ticket is not lost.
    console.error("[support ticket] not saved and not emailed", { ...ticket, screenshots: files.map((f) => f.filename) });
  }
  return NextResponse.json({ ok: true, saved, emailed, ref: ticket.ref });
}

type TicketFields = { ref: string; issue: string; urgent: boolean; name: string; phone: string; email: string; company: string };
type TicketFile = { filename: string; contentType: string; data: Buffer };

async function save(ticket: TicketFields, files: TicketFile[]) {
  if (!ticketsDbConfigured()) {
    console.warn("[support ticket] DATABASE_URL is not set, ticket not saved");
    return false;
  }
  try {
    await saveTicket({ ...ticket, files });
    return true;
  } catch (err) {
    console.error("[support ticket] could not save to the database", err);
    return false;
  }
}

async function email(ticket: TicketFields, files: TicketFile[]) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[support ticket] RESEND_API_KEY is not set, ticket not emailed");
    return false;
  }

  const rows: [string, string][] = [
    ["Reference", ticket.ref],
    ["Urgent", ticket.urgent ? "YES, something is down" : "No"],
    ["Name", ticket.name],
    ["Phone / WhatsApp", ticket.phone],
    ...(ticket.email ? ([["Email", ticket.email]] as [string, string][]) : []),
    ...(ticket.company ? ([["Company or property", ticket.company]] as [string, string][]) : []),
    ["Screenshots", files.length ? `${files.length} attached` : "None"],
  ];
  const deskUrl = `${process.env.SITE_URL || "https://payserve.co.ke"}/support-desk`;
  const html = `
    <h2 style="font-family:sans-serif">${ticket.urgent ? "URGENT: " : ""}New support ticket ${escape(ticket.ref)}</h2>
    <p style="font-family:sans-serif;white-space:pre-wrap;font-size:15px;border-left:3px solid #f29b1d;padding-left:12px">${escape(ticket.issue)}</p>
    <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">
      ${rows.map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#667"><b>${escape(k)}</b></td><td style="padding:4px 0">${escape(v)}</td></tr>`).join("")}
    </table>
    <p style="font-family:sans-serif;font-size:14px"><a href="${deskUrl}">Open the support desk</a> to mark it solved.</p>`;
  const plain = [ticket.issue, "", ...rows.map(([k, v]) => `${k}: ${v}`), "", `Support desk: ${deskUrl}`].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.TICKETS_FROM_EMAIL || "PayServe Tickets <tickets@payserve.co.ke>",
        to: [process.env.TICKETS_TO_EMAIL || site.supportEmail],
        ...(ticket.email ? { reply_to: ticket.email } : {}),
        subject: `${ticket.urgent ? "[URGENT] " : ""}Ticket ${ticket.ref}: ${ticket.issue.split("\n")[0].slice(0, 70)}`,
        html,
        text: plain,
        attachments: files.map((f) => ({ filename: f.filename, content: f.data.toString("base64") })),
      }),
    });
    if (!res.ok) {
      console.error("[support ticket] Resend refused the email", res.status, await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.error("[support ticket] could not reach Resend", err);
    return false;
  }
}

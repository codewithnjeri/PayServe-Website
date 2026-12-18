import { NextResponse } from "next/server";
import { requestKind, requestLabels } from "@/lib/sales-request";
import { site } from "@/lib/site";

// Demo requests from /book-demo, emailed to the sales inbox through Resend.
// The form also opens WhatsApp with the same details, so sales can match the chat to the request.
//
// Env:
//   RESEND_API_KEY   Resend key (requests are emailed only when set; otherwise WhatsApp remains available)
//   DEMO_FROM_EMAIL  sender on a domain verified in Resend, e.g. "PayServe Demos <demos@payserve.co.ke>"
//   DEMO_TO_EMAIL    optional, overrides the inbox (defaults to sales@payserve.co.ke)

const needLabel: Record<string, string> = { invoicing: "Invoicing for my business", "real-estate": "Billing, meters or gate for a property" };

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ ok: false }, { status: 400 });
  const b = body as Record<string, unknown>;
  const name = clean(b.name, 120);
  const phone = clean(b.phone, 40);
  const email = clean(b.email, 200);
  const need = clean(b.need, 40);
  if (!name || !phone || !email) return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 422 });

  const reason = requestLabels[requestKind(b.request)];
  const emailed = await emailSales({ reason, name, phone, email, need: needLabel[need] ?? need });
  return NextResponse.json({ ok: true, emailed });
}

async function emailSales(d: { reason: string; name: string; phone: string; email: string; need: string }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[sales request] Email delivery is not configured");
    return false;
  }

  const rows: [string, string][] = [
    ["Request", d.reason],
    ["Name", d.name],
    ["Phone / WhatsApp", d.phone],
    ["Email", d.email],
    ["Interested in", d.need || "Not given"],
  ];
  const html = `
    <h2 style="font-family:sans-serif">${d.reason}: ${escape(d.name)}</h2>
    <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">
      ${rows.map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#667"><b>${escape(k)}</b></td><td style="padding:4px 0">${escape(v)}</td></tr>`).join("")}
    </table>
    <p style="font-family:sans-serif;font-size:14px">Reply to this email to answer ${escape(d.name)} directly.</p>`;
  const plain = [d.reason, "", ...rows.map(([k, v]) => `${k}: ${v}`)].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.DEMO_FROM_EMAIL || "PayServe Demos <demos@payserve.co.ke>",
        to: [process.env.DEMO_TO_EMAIL || site.salesEmail],
        reply_to: d.email,
        subject: `${d.reason}: ${d.name}${d.need ? ` (${d.need})` : ""}`,
        html,
        text: plain,
      }),
    });
    if (!res.ok) {
      console.error("[demo request] Resend refused the email", res.status, await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.error("[demo request] could not reach Resend", err);
    return false;
  }
}

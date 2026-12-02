import { NextResponse } from "next/server";

// Support tickets from /support-resources/tickets/new. The ticket itself reaches the support team on
// WhatsApp (the form opens a prefilled chat); this keeps a backup copy in the server log.
// TODO: also deliver to a support inbox or helpdesk once one is chosen.
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ ok: false }, { status: 400 });
  const { issue, urgent, name, phone, company } = body as Record<string, unknown>;
  if (!issue || !name || !phone) return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 422 });
  console.log("[support ticket]", { issue, urgent: urgent === true, name, phone, company });
  return NextResponse.json({ ok: true });
}

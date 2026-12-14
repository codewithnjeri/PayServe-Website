import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

// Sign-in for the support desk. The team shares one password (SUPPORT_DESK_PASSWORD); each person
// also types their name, which is recorded when they mark a ticket solved.
// The session is a signed cookie, valid for 12 hours. Changing the password signs everyone out.

const COOKIE = "ps_support_desk";
const HOURS = 12;

const password = () => process.env.SUPPORT_DESK_PASSWORD ?? "";
export const supportDeskConfigured = () => password().length >= 8;

const sign = (payload: string) => createHmac("sha256", `support-desk:${password()}`).update(payload).digest("base64url");

const same = (a: string, b: string) => {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

export function checkPassword(attempt: string) {
  return supportDeskConfigured() && same(sign(attempt), sign(password()));
}

export async function startSession(name: string) {
  const exp = Date.now() + HOURS * 3600_000;
  const payload = Buffer.from(JSON.stringify({ name, exp })).toString("base64url");
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: HOURS * 3600,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

/** The signed-in support person's name, or null. */
export async function currentAgent(): Promise<string | null> {
  if (!supportDeskConfigured()) return null;
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return null;
  const [payload, sig] = raw.split(".");
  if (!payload || !sig || !same(sig, sign(payload))) return null;
  try {
    const { name, exp } = JSON.parse(Buffer.from(payload, "base64url").toString()) as { name: string; exp: number };
    return exp > Date.now() && name ? name : null;
  } catch {
    return null;
  }
}

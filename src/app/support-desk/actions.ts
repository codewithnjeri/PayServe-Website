"use server";

import { refresh } from "next/cache";
import { checkPassword, currentAgent, endSession, startSession } from "@/lib/support-auth";
import { setTicketStatus } from "@/lib/tickets-db";

export type SignInState = { error?: string };

export async function signIn(_prev: SignInState, form: FormData): Promise<SignInState> {
  const name = String(form.get("name") ?? "").trim().slice(0, 60);
  const password = String(form.get("password") ?? "");
  if (!name) return { error: "Type your name so the team knows who solved what." };
  if (!checkPassword(password)) {
    await new Promise((r) => setTimeout(r, 800)); // slow down password guessing
    return { error: "That password is not right." };
  }
  await startSession(name);
  refresh();
  return {};
}

export async function signOut() {
  await endSession();
  refresh();
}

export async function markTicket(form: FormData) {
  const agent = await currentAgent();
  if (!agent) throw new Error("Your support desk session has ended. Sign in again.");
  const id = Number(form.get("id"));
  const status = form.get("status") === "solved" ? "solved" : "open";
  if (!Number.isInteger(id) || id <= 0) return;
  await setTicketStatus(id, status, agent);
  refresh();
}

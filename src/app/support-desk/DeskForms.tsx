"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { LockKeyhole } from "lucide-react";
import { cx } from "@/components/ui";
import { signIn, type SignInState } from "./actions";

const input = "mt-2 min-h-12 w-full rounded-xl border border-[#c9cfdb] bg-white px-4 text-base font-normal text-ink outline-none transition focus:border-navy-800 focus:ring-4 focus:ring-navy-100";

export function SignInForm() {
  const [state, action, pending] = useActionState<SignInState, FormData>(signIn, {});
  return (
    <form action={action} className="mx-auto max-w-md rounded-3xl border border-line bg-white p-8 shadow-lift">
      <span className="grid size-11 place-items-center rounded-full bg-navy-100 text-navy-800"><LockKeyhole className="size-5" aria-hidden /></span>
      <h1 className="mt-4 text-3xl font-extrabold">Support desk</h1>
      <p className="mt-2 text-sm text-body">For the PayServe support team. Sign in to see tickets and mark them solved.</p>
      <label className="mt-6 block text-sm font-semibold">Your name<input required name="name" autoComplete="name" className={input} /></label>
      <label className="mt-4 block text-sm font-semibold">Team password<input required name="password" type="password" autoComplete="current-password" className={input} /></label>
      {state.error && <p role="alert" className="mt-4 rounded-xl bg-[#fdf2f2] px-4 py-3 text-sm font-semibold text-[#b42318]">{state.error}</p>}
      <button disabled={pending} className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-accent px-8 font-bold text-navy-950 hover:bg-accent-600 disabled:opacity-60">
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

export function StatusButton({ solved }: { solved: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      disabled={pending}
      className={cx(
        "inline-flex min-h-10 items-center rounded-full px-5 text-sm font-bold transition-colors disabled:opacity-60",
        solved ? "border-2 border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white" : "bg-success text-white hover:opacity-90",
      )}
    >
      {pending ? "Saving…" : solved ? "Reopen" : "Mark solved"}
    </button>
  );
}

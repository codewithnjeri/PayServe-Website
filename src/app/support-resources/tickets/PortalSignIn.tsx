import { ArrowRight, Building2, Home, Lock } from "lucide-react";
import { loginLinks } from "@/lib/site";

// Tickets are raised and viewed inside the PayServe portals, so each client only ever sees their own.
// TODO: point these at each portal's support page once the portals publish a deep link for it.
const icons = { resident: Home, manager: Building2 } as const;

export function PortalSignIn({ action }: { action: "raise" | "view" }) {
  return (
    <div className="rounded-3xl border border-line bg-white p-7 shadow-lift sm:p-10">
      <span className="grid size-12 place-items-center rounded-2xl bg-navy-50 text-navy-800"><Lock className="size-6" aria-hidden /></span>
      <h2 className="mt-5 text-2xl font-extrabold">
        {action === "raise" ? "Sign in to raise a ticket" : "Sign in to see your tickets"}
      </h2>
      <p className="mt-2 leading-relaxed text-body">
        {action === "raise"
          ? "Support tickets are raised from your PayServe account, so our team knows who you are and which property or business it is about."
          : "For your privacy, you only see the tickets you have raised, and only after you sign in to your PayServe account."}
      </p>

      <ul className="mt-7 grid gap-4 sm:grid-cols-2">
        {loginLinks.map((l) => {
          const Icon = icons[l.key];
          return (
            <li key={l.key}>
              <a
                href={l.href}
                className="group flex h-full flex-col rounded-2xl border-2 border-line p-5 transition-colors hover:border-navy-800 hover:bg-navy-50"
              >
                <Icon className="size-7 text-accent" aria-hidden />
                <span className="mt-4 font-display text-lg font-bold">{l.label}</span>
                <span className="mt-1 flex-1 text-sm text-body">{l.description}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800">
                  Sign in <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

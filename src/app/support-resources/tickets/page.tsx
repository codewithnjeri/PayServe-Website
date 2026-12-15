import type { Metadata } from "next";
import Link from "next/link";
import { HelpCircle, MessageCircle, Plus } from "lucide-react";
import { Container } from "@/components/ui";
import { site } from "@/lib/site";
import { PortalSignIn } from "./PortalSignIn";

export const metadata: Metadata = { title: "Your Support Tickets", description: "See the PayServe support tickets you have raised from this device, their status and their reference numbers, or raise a new ticket.", alternates: { canonical: "/support-resources/tickets" } };

export default function TicketsPage() {
  return (
    <>
      <section className="border-b border-line bg-white ">
        <Container className="py-14">
          <nav aria-label="Breadcrumb" className="text-sm text-body">Support <span className="mx-1.5">/</span> <span className="text-navy-700">Tickets</span></nav>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">Support tickets</h1>
          <p className="mt-3 max-w-2xl text-body">Anyone can raise a ticket with the PayServe support team. Homeowners, tenants and property managers can also raise and follow tickets in their PayServe app.</p>
        </Container>
      </section>
      <Container className="py-12">
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-6">
            <div className="rounded-3xl bg-navy-900 p-7 text-white sm:p-10">
              <h2 className="text-2xl font-extrabold">Raise a ticket</h2>
              <p className="mt-2 leading-relaxed text-white/80">Tell us what is wrong and it goes straight to our support team on WhatsApp. No account needed.</p>
              <Link href="/support-resources/tickets/new" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-7 font-bold text-navy-950 hover:bg-accent-600"><Plus className="size-5" aria-hidden /> Raise a ticket</Link>
            </div>
            <PortalSignIn action="view" />
          </div>
          <div className="self-start rounded-3xl border border-line p-7">
            <p className="font-bold">Try these first</p>
            <ul className="mt-4 space-y-3 font-semibold text-navy-800">
              {/* TODO: add a Knowledge base link here once the knowledge base exists (BookOpen icon). */}
              <li><Link href="/#faq" className="inline-flex items-center gap-2"><HelpCircle className="size-4" /> FAQs</Link></li>
              <li><a href={site.whatsapp} className="inline-flex items-center gap-2"><MessageCircle className="size-4" /> Start online chat</a></li>
            </ul>
          </div>
        </div>
      </Container>
    </>
  );
}

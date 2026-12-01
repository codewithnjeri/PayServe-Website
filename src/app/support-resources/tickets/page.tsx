import type { Metadata } from "next";
import Link from "next/link";
import { HelpCircle, MessageCircle, Plus } from "lucide-react";
import { Container } from "@/components/ui";
import { site } from "@/lib/site";
import { PortalSignIn } from "./PortalSignIn";

export const metadata: Metadata = { title: "Support tickets" };

export default function TicketsPage() {
  return (
    <>
      <section className="border-b border-line bg-white ">
        <Container className="py-14">
          <nav aria-label="Breadcrumb" className="text-sm text-body">Support <span className="mx-1.5">/</span> <span className="text-navy-700">Tickets</span></nav>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">Support tickets</h1>
          <p className="mt-3 text-body">Sign in to your PayServe account to see the tickets you have raised.</p>
        </Container>
      </section>
      <Container className="py-12">
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <PortalSignIn action="view" />
          <div className="self-start rounded-3xl border border-line p-7">
            <p className="font-bold">Try these first</p>
            <ul className="mt-4 space-y-3 font-semibold text-navy-800">
              {/* TODO: add a Knowledge base link here once the knowledge base exists (BookOpen icon). */}
              <li><Link href="/#faq" className="inline-flex items-center gap-2"><HelpCircle className="size-4" /> FAQs</Link></li>
              <li><a href={site.whatsapp} className="inline-flex items-center gap-2"><MessageCircle className="size-4" /> Start online chat</a></li>
              <li><Link href="/support-resources/tickets/new" className="inline-flex items-center gap-2"><Plus className="size-4" /> Raise a ticket</Link></li>
            </ul>
          </div>
        </div>
      </Container>
    </>
  );
}

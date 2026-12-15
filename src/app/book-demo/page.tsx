import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui";
import { WhatsAppIcon } from "@/components/app-icons";
import { DemoForm } from "./DemoForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Demo",
  description: "See PayServe with your own invoices. Three quick details and we will set up a demo around your business.",
  alternates: { canonical: "/book-demo" },
};

export default function BookDemoPage() {
  return (
    <section className="border-b border-line bg-white relative overflow-hidden">
      <Container className="relative grid gap-12 py-16 lg:grid-cols-[1fr_1.1fr] lg:py-24">
        <div className="text-ink">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-navy-700">Book a Demo</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] sm:text-5xl">See PayServe with your own invoices.</h1>
          <p className="mt-5 text-lg text-body">Three quick details and we will set up a demo around your business. No long forms.</p>
          <div className="mt-10 space-y-4">
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="flex gap-4 rounded-2xl border border-line bg-white p-5 hover:bg-navy-50">
              <WhatsAppIcon className="size-9 shrink-0" />
              <span><b className="block">Prefer to talk now?</b><span className="font-semibold text-navy-800 underline underline-offset-4">WhatsApp us</span></span>
            </a>
            {/* TODO: restore the "Want to look first? Watch a 2-minute tour" card (PlayCircle icon) once the tour video exists. */}
            {/* TODO: restore the referral box once PayServe confirms the reward amount and terms (re-import Gift from lucide-react).
            <div className="flex gap-4 rounded-2xl border border-dashed border-line p-5">
              <Gift className="size-6 shrink-0 text-accent" />
              <span>
                <b className="block">Refer a business, earn KES 10,000</b>
                <span className="text-body">Know a business that sends a lot of invoices? Introduce them, and earn KES 10,000 when they sign up. Paid once they complete their first month.</span>
              </span>
            </div>
            */}
          </div>
          <div className="mt-10 border-t border-line pt-6">
            <p className="text-sm text-body">Trusted by property companies billing {site.unitsBilled} units across East Africa</p>
            <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 font-display text-xl font-extrabold text-body">
              {[["Northlands", "northlands-heights"], ["Altura", "altura"], ["Sarit Centre", "sarit-center"]].map(([name, slug]) => (
                <Link key={slug} href={`/stories/${slug}`} className="underline-offset-4 transition-colors hover:text-navy-800 hover:underline">{name}</Link>
              ))}
            </div>
          </div>
        </div>
        <DemoForm />
      </Container>
    </section>
  );
}

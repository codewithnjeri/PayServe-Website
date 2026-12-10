import type { Metadata } from "next";
import Image from "next/image";
import { Button, Heading, Section } from "@/components/ui";
import { CtaBand, PageHero } from "@/components/sections";
import { ProjectsWithFilter } from "@/components/projects-filter";
import { ClientDirectory } from "@/components/client-directory";
import { clients } from "@/content/clients";

// Content follows the PayServe Client and Project Portfolio (December 2026).
export const metadata: Metadata = {
  title: "Our clients and projects: the developments we power",
  description: "Commercial buildings, residential estates, apartments and mixed-use developments that run on PayServe for property management, smart metering, access control and resident management.",
};

const collage = [
  { src: "/images/projects/altura.jpg", alt: "Altura Towers, Upper Hill" },
  { src: "/images/projects/volaire.jpg", alt: "Volaire Apartments, Westlands" },
  { src: "/images/projects/takow-eastleigh.jpg", alt: "A Takow Real Estate development, Eastleigh" },
  { src: "/images/projects/mwalimu-kisaju.jpg", alt: "Mwalimu Kisaju gated community, Kitengela" },
];

const highlights = [
  { value: "1,600", title: "Mwalimu Kisaju, Kitengela", text: "Smart water meters across an 840-unit gated community, with water billing, property management and service-charge billing." },
  { value: "500", title: "Altura Towers, Upper Hill", text: "Smart electricity meters at the residential tower, plus property management, smart water and four parking barriers." },
  { value: "385", title: "Takow Real Estate, Eastleigh", text: "Smart water meters and billing across five apartment projects: Gumas, Manzil, Amna, Jeizan and Mina Tower." },
  { value: "180 + 180", title: "Aura Riverside, Nairobi", text: "Smart water and electricity meters, with bookings, visitors, service charges and leases run alongside them." },
  { value: "354", title: "Volaire and Escada, Westlands", text: "Homes between two Westlands properties that run on PayServe property management software." },
  { value: "300+", title: "Lavington Five Roads Association", text: "Residential units in a gated community using PayServe visitor management and access control." },
];

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        crumb="Clients and projects"
        title={<>The developments <em className="font-serif italic text-accent-600">we power.</em></>}
        intro="Commercial buildings, residential estates, apartments and mixed-use developments that run on PayServe for property management, smart metering, access control and resident management."
        actions={<>
          <Button href="#directory" variant="accent" className="min-h-14 px-8 text-base">Find a client or project</Button>
          <Button href="/book-demo?for=real-estate" variant="outline" className="min-h-14 px-7 text-base">Book a Demo</Button>
        </>}
        stats={[{ value: String(clients.length), label: "named client and project references" }, { value: "1,600", label: "smart water meters at Mwalimu Kisaju alone" }]}
        visual={
          <div className="grid grid-cols-2 gap-3">
            {collage.map((c, i) => (
              <div key={c.src} className={i % 2 ? "relative mt-8 aspect-[4/5] overflow-hidden rounded-3xl shadow-lift" : "relative aspect-[4/5] overflow-hidden rounded-3xl shadow-lift"}>
                <Image src={c.src} alt={c.alt} fill loading="eager" sizes="(min-width: 1024px) 280px, 45vw" className="object-cover" />
              </div>
            ))}
          </div>
        }
      />

      <Section tone="surface">
        <Heading center eyebrow="Highlights" title="Every brief follows the building" intro="Some sites need water meters alone. Others bring power, the gate, amenities and the billing office onto the same platform." />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((h) => (
            <li key={h.title} className="rounded-3xl bg-navy-900 p-7 text-white shadow-card">
              <p className="font-serif text-5xl font-normal text-accent">{h.value}</p>
              <h2 className="mt-4 text-lg font-bold text-white">{h.title}</h2>
              <p className="mt-2 leading-relaxed text-white/80">{h.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Heading eyebrow="Projects" title="See the properties" />
        <div className="mt-8"><ProjectsWithFilter /></div>
      </Section>

      <Section id="directory" tone="surface">
        <Heading eyebrow={`${clients.length} named clients and projects`} title="Find a client or project" intro="Each entry names the property or organisation and the PayServe services recorded for it." />
        <div className="mt-10"><ClientDirectory /></div>
      </Section>

      <CtaBand
        demoHref="/book-demo?for=real-estate"
        title="Bring us your property brief."
        text="Ask for a walkthrough based on a property like yours. Start with the job you need your team to do."
      />
    </>
  );
}

// Everything the site search box can find. Built once at deploy time and served as /search-index.json,
// so the browser only downloads it when someone opens search.
import { solutions } from "@/content/solutions";
import { clients } from "@/content/clients";
import { articles, posts } from "@/content/posts";
import { propertyTypes } from "@/content/property-types";
import { roles } from "@/content/roles";
import { stories } from "@/content/stories";
import { faqs } from "@/lib/site";

export type SearchKind = "Page" | "Product" | "Property type" | "For you" | "Blog" | "Client story" | "Client" | "Question";
export type SearchEntry = { kind: SearchKind; title: string; text: string; href: string; keywords?: string };

// Main pages, with the words people search for that aren't in the title.
const pages: SearchEntry[] = [
  { kind: "Page", title: "Home", text: "Invoicing, reminders and collections, plus property management software and smart metering in Kenya.", href: "/" },
  { kind: "Product", title: "PayServe for Real Estate", text: "Property management software for Kenya: rent, service charge, levies, smart meters and gate access.", href: "/real-estate", keywords: "property management software landlord estate apartment" },
  { kind: "Product", title: "Rent Collection", text: "Rent, service charge and levies billed from each tenant's start date and collected by M-Pesa and bank.", href: "/real-estate/rent-collection", keywords: "rent service charge levy arrears tenant" },
  { kind: "Product", title: "Smart Meters", text: "Prepaid and postpaid smart water and power meters, read remotely and billed automatically.", href: "/smart-meters", keywords: "smart metering prepaid token" },
  { kind: "Product", title: "Smart Water Meters", text: "Prepaid or postpaid water meters for apartments and estates, read remotely, paid by M-Pesa.", href: "/smart-meters/water", keywords: "water meter prepaid water billing water loss" },
  { kind: "Product", title: "Smart Power Meters", text: "Single-phase and three-phase power meters, prepaid or postpaid, read remotely.", href: "/smart-meters/power", keywords: "electricity power meter kplc tokens sub-meter" },
  { kind: "Product", title: "Access Control", text: "Secure gate entry by QR code or one-time PIN, with every entry logged.", href: "/access-control", keywords: "gate security guard entry" },
  { kind: "Product", title: "Visitor Management", text: "Residents invite guests by QR code or PIN; guards verify them in seconds.", href: "/access-control/visitors", keywords: "visitors guests gate qr pin" },
  { kind: "Product", title: "Parking Management", text: "Number-plate cameras open the barrier for registered cars.", href: "/access-control/parking", keywords: "parking anpr number plate barrier car" },
  { kind: "Product", title: "Maintenance and Incidents", text: "Residents log repairs; your team assigns, tracks and closes them.", href: "/real-estate/maintenance", keywords: "repairs incidents work orders facility" },
  { kind: "Product", title: "Booking Management", text: "Residents book gyms, halls, meeting rooms and event spaces, billed automatically.", href: "/real-estate/bookings", keywords: "amenities booking gym hall" },
  { kind: "Product", title: "Expenses and Procurement", text: "Requests for supplies and repairs go through approval; every cost is recorded per property.", href: "/real-estate/expenses-and-procurement", keywords: "procurement purchase orders suppliers budget" },
  { kind: "Product", title: "Commercial Services (VAS)", text: "Housekeeping, laundry, cleaning and other resident services, booked and billed.", href: "/real-estate/commercial-services", keywords: "value added services vas" },
  { kind: "Product", title: "Handover Management", text: "Track each unit from sale to keys, and start billing from each owner's handover date.", href: "/real-estate/handover", keywords: "handover developer units keys snagging" },
  { kind: "Product", title: "Owner and Trust Accounting", text: "Owner statements showing collections, fees and deductions, a separate landlord ledger, and matched remittances.", href: "/real-estate/owner-accounting", keywords: "landlord owner statement remittance trust account management fee" },
  { kind: "Product", title: "Assets and Spare Parts", text: "An asset register with the service history of every pump, generator and lift, and spare parts linked to each job.", href: "/real-estate/assets", keywords: "asset register equipment generator pump lift spare parts stock inventory rfid barcode" },
  { kind: "Product", title: "Landlord and Resident Portal", text: "Residents pay, get receipts, see bills and usage, and log requests from one app.", href: "/real-estate/resident-portal", keywords: "app portal tenant resident landlord login" },
  { kind: "Product", title: "Invoicing", text: "Invoicing software for Kenyan businesses: eTIMS invoices, automatic reminders and M-Pesa collections.", href: "/invoicing", keywords: "invoicing software billing" },
  { kind: "Product", title: "Invoicing and Billing", text: "Recurring, scheduled or single invoices, sent on time through KRA eTIMS.", href: "/invoicing/billing", keywords: "etims kra invoice recurring" },
  { kind: "Product", title: "PayServe OnTime", text: "Automatic payment reminders by SMS, WhatsApp and email, with a Pay now link.", href: "/invoicing/ontime", keywords: "reminders late payers whatsapp sms dunning" },
  { kind: "Product", title: "PayServe Collect", text: "M-Pesa and bank payments matched to each invoice and receipted.", href: "/invoicing/collections", keywords: "mpesa paybill bank reconciliation collections" },
  { kind: "Product", title: "Reporting and Accounting Sync", text: "Invoices and payments post to QuickBooks, Sage, Xero, Zoho Books, Odoo and more.", href: "/invoicing/reporting", keywords: "reports accounting quickbooks sage xero zoho odoo" },
  { kind: "Page", title: "Industries", text: "Distribution, logistics, security services and professional services that send a lot of invoices.", href: "/invoicing/industries", keywords: "distribution wholesale logistics freight security b2b" },
  { kind: "Page", title: "Integrations", text: "M-Pesa, Kenya's major banks, and accounting and CRM systems.", href: "/integrations", keywords: "mpesa daraja equity kcb ncba coop absa quickbooks crm" },
  { kind: "Page", title: "Clients and Projects", text: "Every development and business PayServe works with.", href: "/projects", keywords: "clients projects portfolio" },
  { kind: "Page", title: "About PayServe", text: "Who we are, where to find us and how to reach the team.", href: "/about", keywords: "company team office contact address" },
  { kind: "Page", title: "Book a Demo", text: "Three quick details and we will set up a demo around your business.", href: "/book-demo", keywords: "demo pricing plans quote contact sales" },
  { kind: "Page", title: "Blog", text: "Guides to invoicing, getting paid on time and running property in East Africa.", href: "/blog", keywords: "articles guides news" },
  { kind: "Page", title: "Media Coverage", text: "News articles and company profiles about PayServe.", href: "/media-coverage", keywords: "press news media" },
  { kind: "Page", title: "Raise a support ticket", text: "Report a problem with screenshots. No account needed.", href: "/support-resources/tickets/new", keywords: "help support problem issue ticket" },
  { kind: "Page", title: "Support tickets", text: "Track a ticket you raised or sign in to your portal.", href: "/support-resources/tickets", keywords: "help support" },
  { kind: "Page", title: "Privacy policy", text: "How PayServe handles your data.", href: "/privacy", keywords: "data protection privacy" },
  { kind: "Page", title: "Terms of service", text: "The terms for using PayServe.", href: "/terms" },
];

export function buildSearchIndex(): SearchEntry[] {
  const cards = Object.values(posts);
  const excerpt = (slug: string) => cards.find((p) => p.slug === slug)?.excerpt ?? "";
  const storyBySlug = new Map(stories.map((s) => [s.slug, s]));

  return [
    ...pages,
    ...Object.entries(solutions).map(([href, s]): SearchEntry => ({ kind: "Product", href, title: s.title, text: s.description })),
    ...propertyTypes.map((t): SearchEntry => ({ kind: "Property type", title: t.title, text: t.summary || t.intro, href: `/real-estate/${t.slug}` })),
    ...roles.map((r): SearchEntry => ({ kind: "For you", title: `For ${r.label}`, text: r.intro, href: `/for/${r.slug}`, keywords: r.iAm })),
    ...articles.map((a): SearchEntry => ({ kind: "Blog", title: a.title, text: excerpt(a.slug) || a.cta.text, href: `/blog/${a.slug}`, keywords: a.category })),
    ...stories.map((s): SearchEntry => ({ kind: "Client story", title: s.org, text: s.detail || s.quote, href: `/stories/${s.slug}`, keywords: s.type })),
    // Clients whose name differs from their story's title (e.g. a developer behind a named project).
    ...clients
      .filter((c) => storyBySlug.get(c.story)?.org !== c.name)
      .map((c): SearchEntry => ({ kind: "Client", title: c.name, text: [c.services, c.place].filter(Boolean).join(", "), href: `/stories/${c.story}`, keywords: c.group })),
    ...Object.values(faqs).map((f): SearchEntry => ({ kind: "Question", title: f.q, text: f.a, href: "/#faq" })),
    ...roles.flatMap((r) => r.faqs.map((f): SearchEntry => ({ kind: "Question", title: f.q, text: f.a, href: `/for/${r.slug}` }))),
    ...articles.flatMap((a) => a.faqs.map((f): SearchEntry => ({ kind: "Question", title: f.q, text: f.a, href: `/blog/${a.slug}` }))),
  ];
}

/** The search title of a main page, e.g. "/real-estate/handover" → "Handover Management". */
export function pageTitle(href: string) {
  return pages.find((p) => p.href === href)?.title;
}

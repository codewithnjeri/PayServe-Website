import type { MetadataRoute } from "next";
import { articles } from "@/content/posts";
import { stories } from "@/content/stories";
import { propertyTypes } from "@/content/property-types";
import { roles } from "@/content/roles";

import { solutions } from "@/content/solutions";

const base = "https://payserve.co.ke";

// Every public page. Ticket and API routes are left out.
const pages = [
  "/", "/about", "/book-demo", "/projects", "/media-coverage", "/integrations", "/blog", "/privacy", "/terms",
  "/invoicing", "/invoicing/industries", "/invoicing/billing", "/invoicing/ontime", "/invoicing/collections", "/invoicing/reporting",
  "/real-estate", "/real-estate/rent-collection", "/real-estate/maintenance", "/real-estate/bookings",
  "/real-estate/expenses-and-procurement", "/real-estate/resident-portal", "/real-estate/handover", "/real-estate/owner-accounting", "/real-estate/assets", "/real-estate/commercial-services",
  "/smart-meters", "/smart-meters/water", "/smart-meters/power",
  "/access-control", "/access-control/visitors", "/access-control/parking",
  "/support-resources/tickets", "/support-resources/tickets/new",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const urls = [
    ...pages,
    ...Object.keys(solutions),
    ...propertyTypes.map((t) => `/real-estate/${t.slug}`),
    ...roles.map((r) => `/for/${r.slug}`),
    ...articles.map((a) => `/blog/${a.slug}`),
    ...stories.map((s) => `/stories/${s.slug}`),
  ];
  return [...new Set(urls)].map((path) => ({
    url: `${base}${path === "/" ? "" : path}`,
    priority: path === "/" ? 1 : path.split("/").length > 2 ? 0.6 : 0.8,
  }));
}

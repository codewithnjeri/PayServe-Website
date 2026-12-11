// Permanent (308) redirects from every address on the old WordPress site (payserve.co.ke)
// to its page on this site, so search rankings and saved links carry over.
// Source list: the old site's Yoast sitemaps (page, project, post, category and project-category), December 2026.
// These live in next.config, so they work on any host, not only Vercel.

const map: Record<string, string> = {
  // Main pages
  "/payserve-products": "/real-estate",
  "/solutions": "/real-estate",
  "/solutions/by-industry": "/invoicing/industries",
  "/real-estate-developers": "/real-estate",
  "/about-payserve": "/about",
  "/career": "/about", // TODO: point to a careers page once one exists
  "/contact-us": "/book-demo",
  "/support-resources": "/support-resources/tickets",
  "/support-resources/case-studies": "/projects",

  // Solutions by property type
  "/solutions/commercial-buildings": "/real-estate/commercial-buildings",
  "/solutions/retail-centres": "/real-estate/retail-centres",
  "/solutions/residential-buildings": "/real-estate/residential-buildings",
  "/solutions/gated-communities": "/real-estate/gated-communities",
  "/solutions/mixed-use-developments": "/real-estate/mixed-use-developments",
  "/solutions/utility-service-providers": "/real-estate/utility-service-providers",

  // Products
  "/payserve-products/lease-and-levy-management": "/real-estate/rent-collection",
  "/payserve-products/booking-management": "/real-estate/bookings",
  "/payserve-products/commercial-services-vas": "/real-estate/commercial-services",
  "/payserve-products/hand-over-management": "/real-estate/handover",
  "/payserve-products/landlord-resident-portal": "/real-estate/resident-portal",
  "/payserve-products/mobile-access": "/real-estate/resident-portal",
  "/payserve-products/smart-metering-utility-management": "/smart-meters",
  "/payserve-products/property-maintenance-and-incident-management": "/real-estate/maintenance",
  "/payserve-products/visitor-access-control-management": "/access-control",
  "/payserve-products/property-expense-and-procurement-management": "/real-estate/expenses-and-procurement",

  // Projects
  "/project": "/projects",
  "/project/mwalimu-kisaju": "/stories/mwalimu-kisaju",
  "/project/altura": "/stories/altura",
  "/project/jj-tower-nairobi": "/stories/jj-towers",
  "/project/escada-apartments": "/stories/escada-apartments",
  "/project/volaire-apartments": "/stories/volaire-apartments",
  "/project/lavington-five-roads-associationlfra": "/stories/lavington-five-roads-association",
  "/project/kitengela-plains": "/stories/kitengela-plains",
  "/project/amani-beach-front-apartments": "/stories/amani-beach-front-apartments",
  "/project/nauras-towers": "/stories/naurus-towers",
  "/project/takow-real-estate": "/projects",
  "/project/juja-b-heights": "/stories/juja-b-heights",
  "/project/enkaang-apartments": "/stories/enkaang-apartments",
  "/project/knights-bridge-apartments": "/stories/knights-bridge",
  "/project/north-offshore-toll-ruiru": "/stories/north-offshore",
  "/project/sarit-center": "/stories/sarit-center",
  "/project/yaya-center": "/stories/yaya-centre",
  "/project/mumwe-gardens-runda-estate": "/stories/mumwe-gardens",
  "/project/northland-heights": "/stories/northlands-heights",

  // Project categories
  "/project-category/commercial-buildings": "/real-estate/commercial-buildings",
  "/project-category/gated-communities": "/real-estate/gated-communities",
  "/project-category/mixed-use-developments": "/real-estate/mixed-use-developments",
  "/project-category/residential-buildings": "/real-estate/residential-buildings",
  "/project-category/utility-service-providers": "/real-estate/utility-service-providers",

  // Blog categories
  "/category/case-studies": "/projects",
  "/category/company-insights": "/blog",
  "/category/property-management-sofware": "/blog",
  "/category/smart-meters": "/blog",

  // Blog posts (old posts lived at the site root). Closest new page until each post is migrated.
  "/smart-water-meters-kenya-buying-checklist": "/blog/smart-water-meters-apartments-kenya",
  "/automate-utility-billing-with-saas-platforms-a-game-changer-for-property-managers": "/smart-meters",
  "/how-iot-smart-meters-are-revolutionizing-utility-billing-for-landlords": "/smart-meters",
  "/top-5-utility-management-software-solutions-for-property-managers-in-2025": "/smart-meters",
  "/visitor-access-control-apartments-kenya-checklist": "/access-control/visitors",
  "/altura-smart-power-meters-upper-hill-nairobi": "/stories/altura",
  "/northlands-1024-smart-water-meters": "/stories/northlands-heights",
  "/property-payment-reconciliation-kenya-checklist": "/invoicing/collections",
  "/payment-integrations-kenya-daraja-banks": "/integrations",
  "/property-maintenance-incident-management-apartments-kenya-checklist": "/real-estate/maintenance",
  "/property-management-software-implementation-kenya-checklist": "/real-estate",
  "/property-management-software-data-protection-kenya-checklist": "/real-estate",
  "/rent-service-charge-arrears-management-kenya-checklist": "/real-estate/rent-collection",
  "/property-expense-procurement-apartments-kenya-checklist": "/real-estate/expenses-and-procurement",
  "/property-handover-apartments-kenya-checklist": "/real-estate/handover",
};

export const legacyRedirects = [
  // Old addresses end in "/". Next.js first drops the slash (308), then applies these, so each old link takes two permanent hops.
  ...Object.entries(map).map(([source, destination]) => ({ source, destination, permanent: true })),
  // WordPress leftovers: paged category lists, feeds and sitemaps.
  { source: "/category/:name/page/:n", destination: "/blog", permanent: true },
  { source: "/feed", destination: "/blog", permanent: true },
  { source: "/:path*/feed", destination: "/blog", permanent: true },
  { source: "/sitemap_index.xml", destination: "/sitemap.xml", permanent: true },
  { source: "/:kind(post|page|project|category|project-category)-sitemap.xml", destination: "/sitemap.xml", permanent: true },
];

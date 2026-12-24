// Permanent redirects from every address on the old WordPress site (payserve.co.ke)
// to its page on this site, so search rankings and saved links carry over.
// Source list: the old site's Yoast sitemaps (page, project, post, category and project-category), December 2026.
// These live in next.config, so they work on any host, not only Vercel.

const map: Record<string, string> = {
  // Main pages
  "/payserve-products": "/real-estate",
  "/solutions": "/real-estate",
  "/solutions/by-industry": "/real-estate", // held the "solutions by role" sections
  "/real-estate-developers": "/for/developers",
  "/about-us": "/about",
  "/products": "/real-estate",
  "/about-payserve": "/about",
  "/career": "/about", // TODO: point to a careers page once one exists
  "/contact-us": "/book-demo",
  "/realestate": "/real-estate",
  "/invoicing/ontime": "/invoicing/collect", // PayServe OnTime was renamed PayServe Collect (December 2026)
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

  // Blog posts: the old site kept them at the site root; they now live under /blog with the same name.
  "/altura-smart-power-meters-upper-hill-nairobi": "/blog/altura-smart-power-meters-upper-hill-nairobi",
  "/automate-utility-billing-with-saas-platforms-a-game-changer-for-property-managers": "/blog/automate-utility-billing-with-saas-platforms-a-game-changer-for-property-managers",
  "/how-iot-smart-meters-are-revolutionizing-utility-billing-for-landlords": "/blog/how-iot-smart-meters-are-revolutionizing-utility-billing-for-landlords",
  "/northlands-1024-smart-water-meters": "/blog/northlands-1024-smart-water-meters",
  "/payment-integrations-kenya-daraja-banks": "/blog/payment-integrations-kenya-daraja-banks",
  "/property-expense-procurement-apartments-kenya-checklist": "/blog/property-expense-procurement-apartments-kenya-checklist",
  "/property-handover-apartments-kenya-checklist": "/blog/property-handover-apartments-kenya-checklist",
  "/property-maintenance-incident-management-apartments-kenya-checklist": "/blog/property-maintenance-incident-management-apartments-kenya-checklist",
  "/property-management-software-data-protection-kenya-checklist": "/blog/property-management-software-data-protection-kenya-checklist",
  "/property-management-software-implementation-kenya-checklist": "/blog/property-management-software-implementation-kenya-checklist",
  "/property-payment-reconciliation-kenya-checklist": "/blog/property-payment-reconciliation-kenya-checklist",
  "/rent-service-charge-arrears-management-kenya-checklist": "/blog/rent-service-charge-arrears-management-kenya-checklist",
  "/smart-water-meters-kenya-buying-checklist": "/blog/smart-water-meters-kenya-buying-checklist",
  "/top-5-utility-management-software-solutions-for-property-managers-in-2025": "/blog/top-5-utility-management-software-solutions-for-property-managers-in-2025",
  "/visitor-access-control-apartments-kenya-checklist": "/blog/visitor-access-control-apartments-kenya-checklist",
};

export const legacyRedirects = [
  // Old addresses end in "/". Next.js first drops the slash (308), then applies these, so each old link takes two permanent hops.
  ...Object.entries(map).map(([source, destination]) => ({ source, destination, statusCode: 301 })),
  // WordPress leftovers: paged category lists, feeds and sitemaps.
  { source: "/category/:name/page/:n", destination: "/blog", permanent: true },
  { source: "/feed", destination: "/blog", permanent: true },
  { source: "/:path*/feed", destination: "/blog", permanent: true },
  { source: "/sitemap_index.xml", destination: "/sitemap.xml", permanent: true },
  { source: "/:kind(post|page|project|category|project-category)-sitemap.xml", destination: "/sitemap.xml", permanent: true },
];

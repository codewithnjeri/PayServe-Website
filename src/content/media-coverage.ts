export type MediaMention = {
  publisher: string;
  title: string;
  href: string;
  summary: string;
  dateLabel?: string;
};

export const newsArticles: MediaMention[] = [
  {
    publisher: "Disrupt Africa",
    title: "How Kenya’s PayServe is building the operating layer for managed real estate",
    href: "https://disruptafrica.com/2026/11/04/how-kenyas-payserve-is-building-the-operating-layer-for-managed-real-estate/",
    dateLabel: "4 November 2026",
    summary: "Founder Steve Butler explains how Kenyan estates use PayServe to turn meter readings into bills and match M-Pesa and bank payments to residents’ accounts.",
  },
  {
    publisher: "Business Now",
    title: "PayServe launches a super app: redefining property management in Kenya",
    href: "https://businessnow.co.ke/payserve-launches-a-super-app-redefining-property-management-in-kenya/",
    dateLabel: "11 September 2025",
    summary: "Business Now covers the launch of PayServe’s Super App and how it brings tenant communication, payments and utility billing together for property managers.",
  },
];

export const companyProfiles: MediaMention[] = [
  {
    publisher: "The Pulse Kenya",
    title: "PayServe",
    href: "https://www.thepulse.africa/kenya/startups/payserve",
    dateLabel: "Updated 19 November 2026",
    summary: "The Pulse lists PayServe in its directory of Kenyan startups and profiles its founder and its work in property technology.",
  },
  {
    publisher: "Liners",
    title: "PayServe: Property Billing and Smart Metering in Kenya",
    href: "https://liners.com/payserve",
    summary: "Liners looks at the product from a property manager’s perspective, covering estate billing, meter requirements and payment integrations.",
  },
  {
    publisher: "StartupList Africa",
    title: "PayServe on StartupList Africa",
    href: "https://www.startuplist.africa/startups/payserve",
    summary: "Find PayServe in StartupList Africa’s directory of African technology companies.",
  },
];

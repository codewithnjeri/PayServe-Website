// Property types: the cards in "Built for every kind of property" on /real-estate and their pages at
// /real-estate/[slug]. The first six follow PayServe's published solution pages on payserve.co.ke.
// Hotels and hospitals have no published page yet: their copy only lists features PayServe already offers.
// TODO: PayServe to confirm the hotels and hospitals copy, and supply photos for both.

export type PropertyType = {
  slug: string;
  title: string;
  summary: string;
  headline: string;
  intro: string;
  photo?: string;
  photoAlt?: string;
  photoPos?: string;
  features: { title: string; text: string }[];
  /** Project tag to show related projects (matches tags in site.ts projects). */
  projectTag?: string;
  links: { label: string; href: string }[];
};

export const propertyTypes: PropertyType[] = [
  {
    slug: "residential-buildings",
    title: "Residential buildings",
    summary: "Rent, service charge and utilities in one bill.",
    headline: "Apartment management software for Kenyan landlords.",
    intro: "Bring apartment rent, service charges, water and electricity billing, maintenance requests and resident communication into one PayServe workflow. Landlords and property managers can review account balances and coordinate the work behind collections.",
    photo: "/images/projects/altura.jpg",
    photoAlt: "Altura, Upper Hill",
    features: [
      { title: "Automated rent collection", text: "Handle payments, set reminders and update records automatically, so there is less chasing and fewer late payments." },
      { title: "Smart utility billing", text: "No more manual meter readings. Track water and power use, prepaid or postpaid, and send tenants accurate bills." },
      { title: "Lease management", text: "Renewals, expiry dates and tenant details in one place, so you never miss a deadline." },
      { title: "Service charge tracking", text: "Calculate and collect service charges transparently, so tenants know what they are paying for." },
      { title: "Financial reports", text: "Track rent, utilities and service charges in one dashboard, without spreadsheets." },
      { title: "Prepaid utility options", text: "Tenants top up as they need, and you avoid unpaid utility bills." },
      { title: "Tenant communication", text: "Send announcements, reminders and updates to tenants straight from the platform." },
      { title: "Flexible billing cycles", text: "Set billing cycles for rent, utilities and service charges to suit your property." },
    ],
    projectTag: "Residential Buildings",
    links: [
      { label: "Rent and service charge billing", href: "/real-estate/rent-collection" },
      { label: "Smart meters", href: "/smart-meters" },
    ],
  },
  {
    slug: "gated-communities",
    title: "Gated communities",
    summary: "Billing, prepaid water and QR visitor access for the whole estate.",
    headline: "Gated community management software for Kenya.",
    intro: "Manage estate levies, smart water billing, visitor access and resident service requests with PayServe. Estate managers and homeowners' associations can connect account records with everyday community operations.",
    photo: "/images/solutions/gated-communities.jpg",
    photoAlt: "Northlands Heights gate with a QR visitor pass on a phone",
    photoPos: "object-[80%_center]",
    features: [
      { title: "Secure access management", text: "Control resident and visitor access with secure, simple entry at the gate." },
      { title: "Visitor pre-registration", text: "Residents register guests ahead of time, so they get in without delay." },
      { title: "Community fees", text: "Automated, transparent levy and fee collection for every home." },
      { title: "Shared amenities", text: "Book community facilities online and track how they are used." },
      { title: "Maintenance and incidents", text: "Report and resolve issues in shared spaces and common areas." },
      { title: "Community announcements", text: "Keep every resident informed with notices through the community portal." },
      { title: "Emergency alerts", text: "Reach residents quickly when something urgent happens." },
      { title: "Surveillance integration", text: "Connect your security cameras for a view of community safety." },
    ],
    projectTag: "Gated Communities",
    links: [
      { label: "Visitor management", href: "/access-control/visitors" },
      { label: "Northlands Heights story", href: "/stories/northlands-heights" },
    ],
  },
  {
    slug: "commercial-buildings",
    title: "Commercial buildings",
    summary: "Timely bills, reminders and meter controls that keep tenants paying.",
    headline: "Commercial property management software for Kenya.",
    intro: "Manage office and commercial property workflows with PayServe: tenant accounts, lease billing, utilities, maintenance and visitor access. Property teams can review charges and payments while running the daily services tenants rely on.",
    photo: "/images/projects/sarit-centre.jpg",
    photoAlt: "Sarit Center, Westlands",
    photoPos: "object-[70%_center]",
    features: [
      { title: "Lease management", text: "Lease alerts and renewals handled in one place." },
      { title: "Maintenance management", text: "Track every maintenance request from one central dashboard." },
      { title: "Visitor management", text: "Quick, secure visitor check-ins for corporate offices." },
      { title: "Utility tracking", text: "Accurate utility readings for transparent tenant billing." },
      { title: "Energy insights", text: "Usage data that helps tenants cut their energy costs." },
      { title: "Reporting", text: "Occupancy and financial reports in one click." },
      { title: "Tenant communication", text: "One place for corporate tenants and property managers to talk." },
      { title: "Keyless access control", text: "Secure, keyless entry for offices and common areas." },
    ],
    projectTag: "Commercial Buildings",
    links: [
      { label: "Access control", href: "/access-control" },
      { label: "Sarit Center story", href: "/stories/sarit-center" },
    ],
  },
  {
    slug: "retail-centres",
    title: "Retail centres",
    summary: "Rent, service charge and utilities for every shop, in one view.",
    headline: "Mall and retail property management software in Kenya.",
    intro: "Coordinate retail leases, service charge billing, tenant utility accounts and maintenance with PayServe. Mall operators and retail landlords can connect property accounts with the services needed to run their centres.",
    photo: "/images/solutions/retail-centres.jpg",
    photoAlt: "Shop interior with stocked shelves, fridges and a till counter",
    photoPos: "object-center",
    features: [
      { title: "Billing for every shop and kiosk", text: "Invoices for all retail spaces, in one place." },
      { title: "Pop-up store management", text: "Book and manage short-term retail spaces." },
      { title: "Utility billing by tenant type", text: "One utility billing setup that fits each kind of tenant." },
      { title: "Lease renewals", text: "Simple lease extensions that keep long-term tenants." },
      { title: "Maintenance for common areas", text: "Maintenance alerts that keep shared retail areas running." },
      { title: "Visitor tracking", text: "Visitor activity for better security and planning." },
      { title: "Parking management", text: "A better parking experience for shoppers and tenants." },
      { title: "Visitor flow insights", text: "Data on how visitors move through the centre." },
    ],
    projectTag: "Commercial Buildings",
    links: [
      { label: "Parking management", href: "/access-control/parking" },
      { label: "Smart meters", href: "/smart-meters" },
    ],
  },
  {
    slug: "mixed-use-developments",
    title: "Mixed-use developments",
    summary: "Residential and commercial billing on one platform.",
    headline: "Property management software for mixed-use developments.",
    intro: "Run residential, office and retail operations within one development. Keep tenant accounts, utility charges, service charges, maintenance and access connected, while respecting the billing rules for each space.",
    photo: "/images/solutions/mixed-use.jpg",
    photoAlt: "Model house and growth chart with city towers and homes behind",
    photoPos: "object-[center_40%]",
    features: [
      { title: "One bill across property types", text: "Consolidated billing for homes, offices and shops." },
      { title: "Insights by segment", text: "Reports for each part of the development." },
      { title: "Incident reporting everywhere", text: "One way to log and resolve issues across all spaces." },
      { title: "Lease management", text: "Lease tracking and renewals for every kind of tenant." },
      { title: "Visitor and tenant access", text: "Secure, convenient access for residents, tenants and visitors." },
      { title: "Planned maintenance", text: "Maintenance schedules that keep every facility running." },
      { title: "Occupancy and revenue analytics", text: "Track performance across the whole development." },
      { title: "Connected systems", text: "Residential, retail and office operations on one platform." },
    ],
    projectTag: "Mixed-use Developments",
    links: [
      { label: "Altura story", href: "/stories/altura" },
      { label: "Maintenance", href: "/real-estate#operations" },
    ],
  },
  {
    slug: "utility-service-providers",
    title: "Utility service providers",
    summary: "Accurate water and power billing from smart meter readings.",
    headline: "Water billing software for utility providers in Kenya.",
    intro: "Connect customer accounts, smart meter readings, utility charges and payment records with PayServe. Water and power providers can set up prepaid or postpaid billing, reporting and customer communication around their network.",
    photo: "/images/solutions/utility-providers.jpg",
    photoAlt: "Water running from a tap into a basin",
    photoPos: "object-[center_45%]",
    features: [
      { title: "Accurate consumption data", text: "Bill on real usage from smart meters, with fewer disputes and happier customers." },
      { title: "Prepaid or postpaid", text: "Choose the billing model that fits your network and customers." },
      { title: "Usage monitoring", text: "See consumption as it happens and plan resources around it." },
      { title: "Early fault detection", text: "Spot equipment issues from meter data before they cause outages." },
      { title: "Payment matching", text: "M-Pesa and bank payments matched to the right customer account." },
      { title: "Compliance reports", text: "Reports that make audits and regulator requests easier." },
    ],
    projectTag: "Utility Service Providers",
    links: [
      { label: "Smart meters", href: "/smart-meters" },
      { label: "Smart water meter guide", href: "/blog/smart-water-meters-apartments-kenya" },
    ],
  },
  {
    slug: "hotels-and-resorts",
    title: "Hotels & resorts",
    summary: "Smart water and power meters, visitor access, amenity bookings and maintenance across the property.",
    headline: "Property operations for hotels and resorts.",
    intro: "Bring smart water and power metering, guest and visitor access, amenity bookings and maintenance into one PayServe platform, scoped around your property.",
    features: [
      { title: "Smart water and power meters", text: "Track utility use across rooms, kitchens and common areas." },
      { title: "Visitor and guest access", text: "Pre-register visitors and keep a record of every entry." },
      { title: "Amenity bookings", text: "Book and manage shared facilities online." },
      { title: "Maintenance tracking", text: "Log repairs and track each one until it is closed." },
      { title: "Parking management", text: "Connect parking barriers to the same access rules." },
      { title: "Expenses and procurement", text: "Keep property spending and approvals under control." },
    ],
    links: [
      { label: "Smart meters", href: "/smart-meters" },
      { label: "Visitor management", href: "/access-control/visitors" },
    ],
  },
  {
    slug: "hospitals-and-medical-facilities",
    title: "Hospitals & medical facilities",
    summary: "Metered utilities, visitor access and maintenance tracking for every wing and building.",
    headline: "Property operations for hospitals and medical facilities.",
    intro: "Metered utilities, visitor access and maintenance tracking for every wing and building, on one PayServe platform scoped around your facility.",
    features: [
      { title: "Metered utilities", text: "Track water and power use by wing, building or tenant." },
      { title: "Visitor access", text: "Register visitors and keep a record of every entry." },
      { title: "Maintenance tracking", text: "Log repairs and track each one until it is closed." },
      { title: "Parking management", text: "Connect parking barriers to the same access rules." },
      { title: "Expenses and procurement", text: "Keep facility spending and approvals under control." },
      { title: "Reporting", text: "Utility, maintenance and access records for audits." },
    ],
    links: [
      { label: "Access control", href: "/access-control" },
      { label: "Smart meters", href: "/smart-meters" },
    ],
  },
];

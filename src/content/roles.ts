// "Solutions by role" pages at /for/<slug>. The old site had these as sections of /solutions/by-industry.

export type Role = {
  slug: string;
  label: string; // "Developers"
  iAm: string; // "I am a real estate developer"
  titleLead: string;
  titleEm: string;
  intro: string;
  photo: string;
  photoAlt: string;
  photoPos?: string;
  features: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  related: { title: string; text: string; href: string }[];
  faqs: { q: string; a: string }[];
  cta: { title: string; text: string };
};

export const roles: Role[] = [
  {
    slug: "developers",
    label: "Real Estate Developers",
    iAm: "I am a real estate developer",
    titleLead: "From construction to occupancy,",
    titleEm: "without billing gaps.",
    intro: "Hand over every unit cleanly, start service charge and meters from each owner's own handover date, and give the managing team a property that is ready to run from day one.",
    photo: "/images/solutions/who-it-is-for.jpg",
    photoAlt: "Keys and a signed agreement beside a model house, with new apartment blocks behind",
    features: [
      { title: "Handover management", text: "Track every unit from sale to inspection to keys, across the whole development." },
      { title: "Billing from each handover date", text: "Service charge and levies start from each owner's own handover date, with deposits and prepayments recorded from day one." },
      { title: "Smart meters from the start", text: "Water and power meters installed and linked to the right owner's account as each unit is handed over." },
      { title: "Costs and budgets", text: "Track property spending and approvals, so committees and owners see where the money went." },
      { title: "Occupancy at a glance", text: "See which units are handed over, occupied and billing, as the development fills up." },
      { title: "Gate and parking ready", text: "Visitor access control and number-plate parking that are running before the first residents arrive." },
    ],
    steps: [
      { title: "Set up the development", text: "We load every block and unit, with the meters and charges each one will carry." },
      { title: "Hand over", text: "Each unit's handover date is recorded as the owner takes the keys." },
      { title: "Bill from that date", text: "Service charge, levies and meters start for that owner, and nobody else." },
      { title: "Pass it on", text: "The managing agent takes over a property with clean accounts and full records." },
    ],
    related: [
      { title: "Handover Management", text: "Track the handover of every unit.", href: "/real-estate/handover" },
      { title: "Smart Water Meters", text: "Prepaid or postpaid, read remotely.", href: "/smart-meters/water" },
      { title: "Expenses and Procurement", text: "Property spending and approvals under control.", href: "/real-estate/expenses-and-procurement" },
    ],
    faqs: [
      { q: "Can each owner start paying service charge on a different date?", a: "Yes. Service charge and levies start from each owner's own handover date." },
      { q: "Can PayServe install meters while the building is going up?", a: "Yes. Plan the meters with us before handover, so each unit is billing from the day its owner moves in." },
      { q: "What happens when we hand the property to a managing agent?", a: "The agent takes over the same accounts, meters and records, so nothing has to be re-entered." },
    ],
    cta: { title: "Plan your handover with us.", text: "Tell us about your development and how many units are still to hand over, and we will show you the setup." },
  },
  {
    slug: "property-managers",
    label: "Property Managers",
    iAm: "I am a property manager",
    titleLead: "Run every property",
    titleEm: "from one screen.",
    intro: "Bill, collect, reconcile and report across your whole portfolio. Meters, the gate, maintenance and procurement run on the same platform, so you stop juggling spreadsheets and suppliers.",
    photo: "/images/solutions/invoice-run-tablet.jpg",
    photoAlt: "PayServe on a tablet, with every invoice issued in one run",
    features: [
      { title: "Billing and collections", text: "Rent, service charge, levies and utilities billed on time, with M-Pesa and bank payments matched to each unit." },
      { title: "Automatic reminders", text: "PayServe Collect follows up late payers by SMS, WhatsApp and email, so your team doesn't have to." },
      { title: "Reports owners trust", text: "Collections, arrears and statements per property, ready for owners, committees and your finance team." },
      { title: "Expenses and procurement", text: "Requests for supplies and repairs go through approval, and every cost is recorded against its property." },
      { title: "Maintenance with vendors", text: "Log, assign and track every repair, whether your own team or a contractor does the work." },
      { title: "Your accounting system", text: "Invoices and payments post to QuickBooks Online, Sage, Zoho Books, SAP and Odoo." },
    ],
    steps: [
      { title: "Bill", text: "Every unit is billed on the same day, across every property." },
      { title: "Collect", text: "Payments arrive by M-Pesa and bank and are matched to the unit." },
      { title: "Run the property", text: "Maintenance, bookings, the gate and spending, on the same platform." },
      { title: "Report", text: "Owners and committees get statements and reports without extra work." },
    ],
    related: [
      { title: "Rent Collection", text: "Rent, service charge and levies, billed and collected.", href: "/real-estate/rent-collection" },
      { title: "Maintenance and Incidents", text: "Every repair tracked to closure.", href: "/real-estate/maintenance" },
      { title: "Reporting and Accounting Sync", text: "Your books, always current.", href: "/invoicing/reporting" },
    ],
    faqs: [
      { q: "Can we manage several properties on one account?", a: "Yes. Every property sits on one platform, with its own accounts, reports and owners." },
      { q: "Do we have to enter all our tenants ourselves?", a: "No. We import your units, residents and opening balances for you, and train your team." },
      { q: "Will it work with our accounting system?", a: "Yes. Invoices, payments and expenses post to your accounting system automatically." },
    ],
    cta: { title: "See your portfolio on PayServe.", text: "Tell us how many properties and units you manage, and we will show you the setup." },
  },
  {
    slug: "homeowners",
    label: "Homeowners",
    iAm: "I am a home owner",
    titleLead: "See what your property",
    titleEm: "earns and costs.",
    intro: "Clear bills for shared utilities and levies, rent and arrears in real time from the owner portal, and maintenance requests that are followed through.",
    photo: "/images/solutions/resident-portal.jpg",
    photoAlt: "The PayServe owner and resident portal on a phone",
    features: [
      { title: "Clear shared costs", text: "Service charge, levies and shared utilities, each on its own line, so you can see what you are paying for." },
      { title: "Your unit's earnings", text: "If you let your unit, see rent collected, arrears and statements in real time from the owner portal." },
      { title: "Pay by M-Pesa", text: "Pay service charge and utilities by M-Pesa or bank, with an instant receipt." },
      { title: "Maintenance requests", text: "Report a problem from your phone and follow it until it is fixed." },
      { title: "Visitors at the gate", text: "Invite guests with a QR code or one-time PIN, and see who came in." },
      { title: "Estate updates", text: "Notices from the management team reach you by SMS, WhatsApp and email." },
    ],
    steps: [
      { title: "Sign in", text: "Open the owner portal from your phone or computer." },
      { title: "See your bills", text: "Every charge is listed, with the usage behind it." },
      { title: "Pay", text: "Pay by M-Pesa or bank and get your receipt straight away." },
      { title: "Ask for help", text: "Log a request or invite a visitor in a few taps." },
    ],
    related: [
      { title: "Landlord and Resident Portal", text: "Bills, payments and requests in one app.", href: "/real-estate/resident-portal" },
      { title: "Visitor Management", text: "Invite guests and see every visit.", href: "/access-control/visitors" },
      { title: "Smart Water Meters", text: "Pay only for the water you use.", href: "/smart-meters/water" },
    ],
    faqs: [
      { q: "Where do owners sign in?", a: "At landlord.payserve.co.ke, with the details your management team sends you." },
      { q: "Can I see rent from my tenant?", a: "Yes, if your managing agent collects rent through PayServe. You see what was paid, what is late and your statements." },
      { q: "Is my estate on PayServe?", a: "Ask your management team. If it isn't yet, they can book a demo with us." },
    ],
    cta: { title: "Want PayServe at your estate?", text: "Share this page with your management team or committee, or book a demo and we will talk them through it." },
  },
  {
    slug: "tenants",
    label: "Residents and Tenants",
    iAm: "I am a tenant",
    titleLead: "Pay rent in seconds,",
    titleEm: "see every charge.",
    intro: "Pay rent, service charge and utilities by M-Pesa, get instant receipts, report problems and approve visitors, all from your phone.",
    photo: "/images/solutions/mobile-access.jpg",
    photoAlt: "A resident checking bills on their phone",
    photoPos: "object-[center_35%]",
    features: [
      { title: "Pay by M-Pesa", text: "Rent, service charge, water and power, paid in one tap, with a receipt straight away." },
      { title: "Every charge explained", text: "See each bill line by line, with your water and power usage behind it." },
      { title: "Statements any time", text: "Download your statement without calling the office." },
      { title: "Report a problem", text: "Log a repair from your phone and see its status until it is fixed." },
      { title: "Approve visitors", text: "Send guests a QR code or one-time PIN so the gate knows they are expected." },
      { title: "Book amenities", text: "Book shared spaces, such as halls and courts, from the same app." },
    ],
    steps: [
      { title: "Get your bill", text: "Your bill arrives by SMS, WhatsApp or email, with a Pay now link." },
      { title: "Pay", text: "One tap opens an M-Pesa prompt on your phone." },
      { title: "Get your receipt", text: "Your payment is matched to your unit and the receipt comes straight back." },
      { title: "Get help", text: "Report problems, invite visitors and book amenities from the app." },
    ],
    related: [
      { title: "Landlord and Resident Portal", text: "Bills, payments and requests in one app.", href: "/real-estate/resident-portal" },
      { title: "Visitor Management", text: "Pre-register guests for the gate.", href: "/access-control/visitors" },
      { title: "Booking Management", text: "Book shared amenities from your phone.", href: "/real-estate/bookings" },
    ],
    faqs: [
      { q: "Where do residents sign in?", a: "At resident.payserve.co.ke, with the details your property team sends you." },
      { q: "Do I need a smartphone to pay?", a: "No. You can pay by M-Pesa from any phone." },
      { q: "My building isn't on PayServe. Can I still use it?", a: "PayServe is set up by your landlord or property manager. Share this page with them." },
    ],
    cta: { title: "Want PayServe in your building?", text: "Share this page with your landlord or property manager, or book a demo and we will talk them through it." },
  },
];

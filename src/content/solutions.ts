// Commercial buying questions that need more detail than the product catalogue.
type Solution = {
  title: string;
  description: string;
  photo: string;
  alt: string;
  questions: { q: string; a: string }[];
  links: [string, string][];
};

export const solutions = {
  "/prepaid-water-meters": {
    title: "Prepaid water meters in Kenya",
    description: "Let residents buy water credit by M-Pesa and track usage by unit. Compare meter sizes, valve options and gateway coverage before installation.",
    photo: "/images/meters/lora-water-meter.jpg", alt: "PayServe LoRa water meter",
    questions: [
      { q: "What should we check before requesting a quote?", a: "List the pipe diameter and location of each meter, including irrigation and shared taps. Confirm which points need a controllable valve and where the gateway can reach them." },
      { q: "How do we move residents onto prepaid water?", a: "Match the serial number and opening reading to each unit. Test a payment against that account, explain low-credit alerts to residents and agree how existing balances will be handled." },
    ],
    links: [["Compare water meter specifications", "/smart-meters/water"], ["Prepaid water at Northlands Heights", "/stories/northlands-heights"], ["Water meter buying checklist", "/blog/smart-water-meters-kenya-buying-checklist"]],
  },
  "/prepaid-electricity-meters": {
    title: "Prepaid electricity meters in Kenya",
    description: "Scope single-phase and three-phase prepaid electricity meters for apartments, shops and shared loads, with unit-level top-ups and remote readings.",
    photo: "/images/meters/three-phase-power-meter-payserve.jpg", alt: "Three-phase PayServe power meter",
    questions: [
      { q: "Can shops and apartments share one billing platform?", a: "Yes. Record the supply type at each distribution board so the installation team can specify single-phase or three-phase meters. Give lifts, pumps and corridor lighting separate accounts." },
      { q: "How do we verify that a top-up reaches the right unit?", a: "At commissioning, check the serial number against the unit register, record the opening kWh reading and test a purchase against the resident account before handover." },
    ],
    links: [["Compare power meter specifications", "/smart-meters/power"], ["Electricity metering at Altura", "/stories/altura"], ["Utility billing software", "/utility-billing-software"]],
  },
  "/utility-billing-software": {
    title: "Utility billing software in Kenya",
    description: "Turn water and electricity readings into unit-level charges. Trace each utility bill back to the meter, billing period, tariff and payment.",
    photo: "/images/solutions/invoice-run-tablet.jpg", alt: "Scheduled property invoices on the PayServe billing screen",
    questions: [
      { q: "How can a property manager investigate a disputed charge?", a: "Start with the opening and closing readings, the dates and the tariff used for that period. Check the meter assignment if the resident moved or the device was replaced." },
      { q: "How should we account for common-area consumption?", a: "Record shared supplies separately from resident meters. Compare the bulk reading with the sum of unit and common-area readings before investigating unexplained usage." },
    ],
    links: [["Prepaid water meters", "/prepaid-water-meters"], ["Prepaid electricity meters", "/prepaid-electricity-meters"], ["Utility billing implementation guide", "/blog/automate-utility-billing-with-saas-platforms-a-game-changer-for-property-managers"]],
  },
  "/service-charge-management": {
    title: "Service charge management software in Kenya",
    description: "Bill recurring estate levies from the right handover date. Give owners an account of charges, receipts and outstanding balances.",
    photo: "/images/solutions/lease-levy.jpg", alt: "Property lease and levy management",
    questions: [
      { q: "When should an owner start receiving service charge bills?", a: "Use the start date in the estate’s handover or management agreement. Record it against the unit so the first bill reflects that owner’s responsibility." },
      { q: "How does the committee review arrears?", a: "Review charges and matched receipts by unit for the same period. Separate unpaid levies from payments awaiting allocation before sending reminders." },
    ],
    links: [["Rent collection", "/real-estate/rent-collection"], ["Owner statements", "/real-estate/owner-accounting"], ["Rent and service charge arrears checklist", "/blog/rent-service-charge-arrears-management-kenya-checklist"]],
  },
  "/payment-reconciliation": {
    title: "Automated payment reconciliation in Kenya",
    description: "Match M-Pesa and bank receipts to invoices with PayServe Collect and review unmatched property payments before closing the books.",
    photo: "/images/solutions/step-collect.jpg", alt: "PayServe collections view showing payments and invoice matches",
    questions: [
      { q: "What if a tenant uses the wrong payment reference?", a: "Review the receipt reference, amount and payer details against open invoices. Confirm the intended account before allocating the payment or chasing the tenant." },
      { q: "What should finance check at month-end?", a: "Compare settlement totals with matched receipts, review partial and unidentified payments, and check the postings in your accounting system." },
    ],
    links: [["PayServe Collect", "/invoicing/collections"], ["Bank and accounting integrations", "/integrations"], ["Property reconciliation checklist", "/blog/property-payment-reconciliation-kenya-checklist"]],
  },
  "/revenue-assurance": {
    title: "Real estate revenue assurance",
    description: "Follow rent, service charge and utilities from the unit register to the invoice, payment and owner statement with PayServe Real Estate and PayServe Collect.",
    photo: "/images/solutions/owner-statement.jpg", alt: "Property owner statement showing billed and collected amounts",
    questions: [
      { q: "Where can revenue go missing in a managed estate?", a: "A handed-over unit may be missing from the billing run, a meter may be assigned to the wrong account, or a payment may have arrived without a usable reference. Check billing coverage as well as overdue balances." },
      { q: "How is the software priced?", a: "PayServe quotes by unit or monthly invoice volume. Provide your unit register, metering requirements and accounting system so the team can scope hardware, installation and integrations." },
      { q: "Is PayServe Credit available?", a: "PayServe Credit is upcoming. Current product enquiries cover property operations, billing and collections." },
    ],
    links: [["Utility billing software", "/utility-billing-software"], ["Service charge management", "/service-charge-management"], ["Payment reconciliation", "/payment-reconciliation"], ["Gated estate operations at Mwalimu Kisaju", "/stories/mwalimu-kisaju"], ["Property software enquiries for Uganda", "/uganda/property-management-software"]],
  },
  "/uganda/property-management-software": {
    title: "Property management software for Uganda enquiries",
    description: "Planning a property software rollout in Uganda? Discuss your estate’s billing, metering, local payment channels and support requirements with PayServe.",
    photo: "/images/solutions/built-for-real-estate.jpg", alt: "Apartment development",
    questions: [
      { q: "Can I request a proposal for a property in Uganda?", a: "Yes. Uganda is a planned expansion market. Share your location and rollout schedule so the team can confirm availability, installation coverage and support for your site." },
      { q: "What should we include in the brief?", a: "List your properties, unit count, billing currency, banks, mobile money providers and accounting software. Ask the team to confirm each local integration and the invoicing requirements before agreeing a rollout." },
    ],
    links: [["Explore PayServe Real Estate", "/real-estate"], ["See deployed projects in Kenya", "/projects"], ["Property software implementation checklist", "/blog/property-management-software-implementation-kenya-checklist"]],
  },
} satisfies Record<string, Solution>;

export type SolutionPath = keyof typeof solutions;

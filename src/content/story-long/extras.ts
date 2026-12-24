import type { Block } from "./index";

// Extra sections, appended to each story's blocks. Same rules as index.ts: the client facts come from
// the portfolio; everything else describes how the PayServe services in the client's scope work.

export const extras: Record<string, Block[]> = {
  "summerfield-investments": [
    {
      t: "qa",
      h: "Questions a 60-meter project answers",
      items: [
        ["Where should the meters go?", "Each meter measures one point, so the schedule decides which consumption can be told apart. Sixty meters means sixty separately measured points."],
        ["Who reads them?", "Nobody, by hand. Smart meters send their readings to PayServe remotely, on schedule."],
        ["What can the readings be used for?", "Billing each point for its own use, prepaid or postpaid, and checking total metered use against the water supplied."],
      ],
    },
    {
      t: "text",
      h: "An investment view of water",
      p: [
        "For an investment company, unmeasured water is unrecovered cost. When consumption is recorded point by point, the cost of water can be charged to whoever used it, and a gap between supply and metered use stands out as something to investigate rather than something absorbed quietly every month.",
      ],
    },
  ],

  "two-rivers-development": [
    {
      t: "text",
      h: "What an installed meter makes possible",
      p: [
        "An installed smart meter is more than hardware on a wall. Once it is registered to its point and its account, every reading it sends has a home. That is what lets consumption be billed to the right person without anyone re-entering numbers, and what lets a payment, when it arrives by M-Pesa or bank, find the account it belongs to.",
        "Three hundred meters means three hundred readings each cycle that arrive on their own. The work that used to go into collecting readings can go into following up the accounts that need attention.",
      ],
    },
    { t: "pull", text: "Three hundred readings each cycle, arriving on their own." },
  ],

  "takow-jeizan": [
    {
      t: "text",
      h: "Why the smallest schedule still gets billing",
      p: [
        "It would be easy to treat a 60-meter building as too small to need a billing system. Takow did not: each of its five Eastleigh projects pairs smart meters with water billing, Jeizan included. Residents at Jeizan are billed the same way as residents at Gumas, from their own meter's reading, and pay the same way, by M-Pesa or bank.",
        "Running the five buildings alike also means one set of habits for the team: the same readings, the same bills, the same way to check who has paid.",
      ],
    },
  ],

  "top-hill": [
    {
      t: "steps",
      h: "What 180 meters do every cycle",
      steps: [
        ["Measure", "Each meter records consumption at its own point."],
        ["Report", "Readings reach PayServe remotely, with no manual round."],
        ["Bill", "Each point can be billed for its own use, prepaid or postpaid."],
        ["Check", "Metered use is compared with supply, so a growing gap points to a leak."],
      ],
    },
    {
      t: "text",
      h: "Losses show up as a number",
      p: [
        "With 180 points measured, the total of what the meters record can be set against the water that came in. When the two drift apart, the difference is water lost to a leak or taken through an unmetered connection. Without metering, that loss is invisible and simply ends up in someone's bill.",
      ],
    },
  ],

  "takow-mina-tower": [
    {
      t: "qa",
      h: "Residents' questions in a tower",
      items: [
        ["Am I paying for the floors above me?", "No. Each unit has its own meter and is billed for its own consumption."],
        ["What about the pumps and common taps?", "Shared supplies can be metered separately, so their cost is visible instead of being spread invisibly."],
        ["How do I pay?", "By M-Pesa or bank from any phone. The payment is matched to your unit and a receipt comes back."],
      ],
    },
  ],

  "western-valley": [
    {
      t: "text",
      h: "Why measure at all",
      p: [
        "Without meters, water costs are usually divided: by unit, by size, by agreement. That is simple, but nobody's share reflects what they used, and nobody can tell whether water is being lost. Forty smart meters change both. Each metered point reports what passed through it, so charges can follow use and the total can be checked against supply.",
        "Readings arrive remotely, so the record builds up without anyone going point to point, and every month is measured rather than estimated.",
      ],
    },
  ],

  "takow-amna": [
    {
      t: "split",
      h: "Amna from both sides",
      a: { h: "For the household", p: ["A water bill from the home's own meter", "Payment by M-Pesa or bank from any phone", "A receipt for every payment"] },
      b: { h: "For Takow's team", p: ["72 readings without a meter round", "Bills issued from those readings", "Payments matched to each unit automatically"] },
    },
  ],

  "yaya-centre": [
    {
      t: "text",
      h: "Running the centre",
      p: [
        "Property management for a shopping centre covers the work behind the shopfronts: the tenancies, the charges each business carries, and the payments that come back. On PayServe, recurring charges are billed from each tenant's start date and payments by M-Pesa and bank are matched to the right account as they arrive, so the team can see who has paid and who is late.",
        "Pairing that with customer and loyalty management means Yaya's engagement looks both ways: outward to the shoppers, and inward to the centre that serves them.",
      ],
    },
  ],

  "vivianna-investments": [
    {
      t: "list",
      h: "What property management on PayServe covers",
      items: [
        ["Billing", "Rent, service charge and levies from each tenant's or owner's start date."],
        ["Collections", "M-Pesa and bank payments matched to the right unit as they arrive."],
        ["Arrears", "Payment status per unit, so follow-up starts early."],
        ["Owner reporting", "Statements, collections and arrears per property."],
      ],
    },
  ],

  "volaire-apartments": [
    {
      t: "text",
      h: "What residents see",
      p: [
        "In PayServe's resident portal, each charge appears on its own line, residents pay by M-Pesa with one tap and get an instant receipt, and they can download a statement without calling the office. Fewer calls about balances and receipts leaves the team overseeing 194 homes more time for the work that needs them.",
      ],
    },
  ],

  "shilloh-apartments": [
    {
      t: "qa",
      h: "Questions a building asks before metering",
      items: [
        ["Which points need a meter?", "Every point whose consumption should be told apart: each unit, and shared supplies if their cost should be visible."],
        ["Who reads the meters?", "Nobody needs to. Smart meters report to PayServe remotely, on schedule."],
        ["What comes after measuring?", "If the property chooses, billing each unit for its own use, prepaid or postpaid, with payments by M-Pesa matched to the unit."],
      ],
    },
  ],

  "knights-bridge": [
    {
      t: "steps",
      h: "From reading to receipt",
      steps: [
        ["Read", "Each home's meter reports its consumption remotely."],
        ["Bill", "The home is billed for what it used, or sold credit on prepaid."],
        ["Pay", "The resident pays by M-Pesa or bank."],
        ["Receipt", "The payment is matched to the home and the receipt goes out automatically."],
      ],
    },
  ],

  "mirah-heights": [
    {
      t: "text",
      h: "Prepaid or postpaid",
      p: [
        "Metered water can be billed two ways. On prepaid, users buy water credit in advance by M-Pesa and use it as they go. On postpaid, they receive a monthly bill for what they used. Many properties use both, depending on the unit. Either way, the charge comes from the reading at the meter.",
        "At 40 meters, Mirah Heights has the same choice as a site with hundreds. The size of the schedule changes how many readings arrive each cycle, not how the billing works.",
      ],
    },
  ],

  "jm-palms-residences": [
    {
      t: "text",
      h: "A Westlands neighbour",
      p: [
        "J & M Palms is one of several Westlands references in PayServe's portfolio, alongside Volaire and Escada, which use PayServe for property management, and Sarit Centre. At J & M Palms, the listed service is smart water metering: the measurement that every water charge depends on.",
      ],
    },
    { t: "pull", text: "Every water charge depends on one thing: the reading." },
  ],

  "huduma-realters": [
    {
      t: "list",
      h: "An operator's week on PayServe",
      items: [
        ["Bill", "Invoices go out on the same day every cycle."],
        ["Collect", "Tenants pay by M-Pesa or bank, and each payment is matched to its unit."],
        ["Follow up", "Payment status per unit shows who to contact before arrears build up."],
        ["Report", "Owners get statements and collections for their properties."],
      ],
    },
  ],

  "jj-towers": [
    {
      t: "text",
      h: "Why Parklands residents can check their bill",
      p: [
        "When water is billed from a meter, the bill can be checked. A resident at JJ Towers who wants to know why a charge is what it is can be pointed to the reading behind it, and PayServe's resident portal lists each charge with the usage behind it.",
        "Shared supplies can sit on their own meters too, so the cost of common water is clear rather than folded into everyone's bill.",
      ],
    },
  ],

  "swan-facilities-limited": [
    {
      t: "steps",
      h: "How the asset module works",
      steps: [
        ["Register", "Record each asset with its type, location and identifier."],
        ["Tag", "Label it so technicians open the right record on site."],
        ["Service", "Link scheduled services and repairs to the asset as work orders."],
        ["Restock", "Issue spare parts to the job and reorder when stock runs low."],
      ],
    },
  ],

  "takow-gumas": [
    {
      t: "text",
      h: "What residents at Gumas see",
      p: [
        "For a household at Gumas, the water bill comes from the home's own meter, not from a share of the building's supply. Payment is by M-Pesa or bank from any phone, and the receipt comes back once the payment is matched to the unit.",
      ],
    },
  ],

  "juja-b-heights": [
    {
      t: "split",
      h: "Two halves of the brief",
      a: { h: "The meters", p: ["150 smart water meters", "Consumption recorded per metered point", "Readings sent remotely"] },
      b: { h: "The billing", p: ["Charges based on each meter's consumption", "Prepaid or postpaid", "Payments matched to the right account"] },
    },
  ],

  "takow-manzil": [
    {
      t: "text",
      h: "Losses in a metered building",
      p: [
        "When every unit is metered, the building can compare the water it receives with the water its meters record. A growing gap points to a leak or an unmetered connection, which is much easier to act on as a number than as a vague sense that the water bill is too high.",
      ],
    },
  ],

  "megna-homes": [
    {
      t: "text",
      h: "From construction to occupancy",
      p: [
        "PayServe's tools for developers start at handover: each unit is tracked from sale to keys, and charges start from that owner's own handover date. Once the property is occupied, the same platform carries on with billing, collections and reports, so there is no second system to move to once the building is full.",
      ],
    },
  ],

  "dynavic-water-service-provider": [
    {
      t: "text",
      h: "Prepaid for a supplier",
      p: [
        "For a water supplier, prepaid billing changes when money arrives: customers buy water credit in advance by M-Pesa and use it as they go. Postpaid, a monthly bill for what was used, remains available where it suits better. Either way, the charge comes from the meter at the service point.",
      ],
    },
  ],

  costana: [
    {
      t: "text",
      h: "From a meter schedule to a bill",
      p: [
        "Costana's 59-meter schedule sets how many points are measured. From there, each meter's readings can feed water billing, prepaid or postpaid, with payments by M-Pesa or bank matched to the right account and a receipt sent automatically.",
      ],
    },
  ],

  "fairdeal-properties-kenya": [
    {
      t: "qa",
      h: "A developer's questions",
      items: [
        ["When does an owner start paying service charge?", "From their own handover date, not a single date for the whole development."],
        ["Can we see each unit's status?", "Yes: which units are handed over, occupied and billing, as the development fills up."],
        ["What about spending on the property?", "Requests for supplies and repairs go through approval, and each cost is recorded against its property."],
      ],
    },
  ],

  "escada-apartments": [
    {
      t: "text",
      h: "What residents see",
      p: [
        "PayServe's resident portal lists each charge on its own line, takes payment by M-Pesa with an instant receipt, and lets residents download a statement whenever they need one. Fewer calls about balances means the team looking after 160 homes spends its time where it is needed.",
      ],
    },
  ],

  "kitengela-plains": [
    {
      t: "text",
      h: "Losses and shared water",
      p: [
        "Metering every home also means the estate can compare the water it buys with the water it bills. If the two drift apart, there is a leak or an unmetered connection to find. In a gated community, that is often the difference between a fair water bill and one that quietly carries everyone's losses.",
      ],
    },
  ],

  "qwako-suites": [
    {
      t: "steps",
      h: "A month at Qwako Suites",
      steps: [
        ["Readings", "Water and power meters report each unit's use."],
        ["Charges", "Utilities, service charge and the lease land on the tenancy's account."],
        ["Payment", "The tenant pays by M-Pesa or bank."],
        ["Matching", "The payment is matched to the tenancy and receipted."],
      ],
    },
  ],

  "ophelia-heights": [
    {
      t: "text",
      h: "Why one brief",
      p: [
        "Visitors, amenity bookings, water, rent and service charge usually live in separate places: a gate book, a booking diary, a meter sheet and a billing spreadsheet. At Ophelia Heights they sit on one platform, so a resident's account and a resident's activity can be seen together.",
      ],
    },
  ],

  "amani-beach-front-apartments": [
    {
      t: "text",
      h: "What residents see",
      p: [
        "Residents see their water charge with the usage behind it, pay by M-Pesa or bank from any phone, and get a receipt straight away. When the charge comes from a reading, a question about the bill has a clear answer.",
      ],
    },
  ],

  "naurus-towers": [
    {
      t: "list",
      h: "How a visitor and a booking work",
      items: [
        ["Visitors", "A resident invites a guest, who receives a QR code or one-time PIN; the pass expires after the visit."],
        ["Bookings", "Residents book shared spaces from their phone; each space has one calendar, so there are no clashes."],
        ["Charges", "Any hire charge is added to the resident's account and collected with their other bills."],
        ["Records", "Every visit and booking is logged for the team."],
      ],
    },
  ],

  "north-offshore": [
    { t: "pull", text: "Two utilities, one account, each on its own line." },
  ],

  "cyka-holdings-limited": [
    {
      t: "qa",
      h: "What property management answers",
      items: [
        ["Who has paid this month?", "Payment status per unit updates as M-Pesa and bank payments arrive and are matched."],
        ["What is this property earning?", "Collections, arrears and statements per property, with owners able to see them in real time."],
        ["Does it reach our accounts?", "Invoices and payments can post to accounting systems including QuickBooks Online, Sage, Zoho Books, SAP and Odoo."],
      ],
    },
  ],

  "lavington-five-roads-association": [
    {
      t: "text",
      h: "One visit, every gate",
      p: [
        "In PayServe's visitor management, when a guest enters through one gate, the others know. They can leave by whichever gate suits them, and the guard there sees who they are and who they visited. Every visit is logged, giving the association a full record for reports and incidents.",
      ],
    },
  ],

  "la-vert-residences": [
    {
      t: "text",
      h: "What a resident sees",
      p: [
        "In PayServe's resident portal, rent, service charge and water each appear on their own line with the usage behind them. The same app is where a resident invites a guest or books a shared space, so the person paying the bill and the person welcoming a visitor use one place for both.",
      ],
    },
  ],

  "sarit-center": [
    {
      t: "text",
      h: "A different kind of reference",
      p: [
        "Most of PayServe's portfolio is about apartments and estates: meters, service charges and gates. Sarit Centre shows another side of the work. Here the client is a mall, and the brief is about the people who visit it.",
      ],
    },
  ],

  "mumwe-gardens": [
    {
      t: "text",
      h: "Prepaid or postpaid at the estate",
      p: [
        "Homes can buy water credit in advance by M-Pesa and use it as they go, or receive a monthly bill for what they used. Either way, the charge comes from the home's own meter, and the payment is matched to the home's account automatically.",
      ],
    },
  ],

  "adams-apartments": [
    { t: "pull", text: "Rent, utilities and service charge: three lines, one account." },
  ],

  "aura-riverside": [
    { t: "pull", text: "Two meters per duplex, and the estate run from the same platform." },
  ],

  "enkaang-apartments": [
    { t: "pull", text: "Sixty meters at the start, three hundred in the newer brief." },
  ],
};

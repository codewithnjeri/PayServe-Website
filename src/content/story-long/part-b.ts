import type { StoryLong } from "./index";

export const partB: Record<string, StoryLong> = {
  "enkaang-apartments": {
    layout: "ledger",
    headline: "From 60 meters to 300, and the gate on the same platform.",
    standfirst: "Enkaang Apartments, also listed as Enkang, is on Ngong Road in Nairobi. Water metering began with a recorded installation of 60 meters. The newer brief covers 300 smart water meters, visitor management and service charges.",
    facts: [["60", "Meters in the first installation"], ["300", "Smart water meters in the newer brief"], ["Ngong Road, Nairobi", "Location"], ["3", "Services: water, visitors, service charge"]],
    services: ["Smart water meters", "Water billing", "Visitor management", "Service charges"],
    blocks: [
      {
        t: "text",
        h: "A brief that grew",
        p: [
          "PayServe's earlier record for Enkaang lists 60 installed water meters. The newer scope lists 300. Both figures refer to the same Ngong Road property: the newer brief is five times the size of the first installation.",
          "Each smart meter measures its own point, and readings reach PayServe remotely. As the number of meters grows, the work of reading them does not, because nobody has to walk the building to collect them.",
        ],
      },
      { t: "facts", h: "The scale of the change", facts: [["60", "meters recorded first"], ["300", "meters in the newer scope"], ["5×", "the first installation"]] },
      {
        t: "split",
        h: "Billing office and gate, side by side",
        a: { h: "In the billing office", p: ["Water billed from each meter's reading", "Service charge billed on the same account", "M-Pesa and bank payments matched to the unit"] },
        b: { h: "At the gate", p: ["Residents invite guests from their phone", "Guests show a QR code or one-time PIN", "Every visit is logged for the management team"] },
      },
      {
        t: "text",
        h: "Why put both on one platform",
        p: [
          "The newer brief adds visitor management and service charges to the water metering. Keeping them together means the property team works from one record per unit, whether the question is about a bill or about who is expected at the gate.",
        ],
      },
    ],
  },

  "escada-apartments": {
    layout: "editorial",
    headline: "160 homes in Westlands, one management platform.",
    standfirst: "Escada's management team looks after a Westlands property with 160 homes. PayServe supplied the property management software for that residential operation.",
    facts: [["160", "Homes"], ["Westlands, Nairobi", "Location"], ["354", "Homes with neighbouring Volaire"]],
    services: ["Property management"],
    blocks: [
      {
        t: "text",
        h: "The scale behind the reference",
        p: [
          "A hundred and sixty homes means a hundred and sixty accounts to bill, collect and keep up to date, every cycle. PayServe's portfolio lists Escada's unit count to show the size of the residential operation the software supports.",
          "On PayServe, recurring charges are billed from each resident's start date, payments by M-Pesa and bank are matched to the right home as they arrive, and the team can see each home's payment status as it changes.",
        ],
      },
      { t: "pull", text: "160 homes, 160 accounts, one platform." },
      {
        t: "text",
        h: "Two Westlands neighbours",
        p: [
          "Escada appears in the portfolio next to Volaire Apartments, another Westlands property that chose PayServe for property management. Volaire has 194 homes, so the two references together account for 354 homes in the same part of Nairobi.",
        ],
      },
      {
        t: "list",
        h: "What the management team has to hand",
        items: [
          ["Billing", "Charges issued on the same day each cycle."],
          ["Collections", "Payments matched to each home automatically."],
          ["Payment status", "Who has paid and who is late, as payments arrive."],
          ["Reports", "Collections, arrears and statements for the property."],
        ],
      },
    ],
  },

  "fairdeal-properties-kenya": {
    layout: "dossier",
    headline: "Property management for a developer's own portfolio.",
    standfirst: "Fairdeal Properties Kenya is a developer. PayServe provides property management for Fairdeal as part of the developer's work overseeing its properties.",
    facts: [["Developer", "Client type"], ["Property management", "Scope"], ["Operator-level", "Service"]],
    services: ["Property management"],
    blocks: [
      {
        t: "text",
        h: "When the developer keeps managing",
        p: [
          "Some developers sell or let their buildings and step away. Others stay involved in overseeing the properties they built. Fairdeal is in the second group, and PayServe's role is the property management side of that work.",
          "For a developer, property management often starts at handover: units change hands on different dates, and billing for each owner or tenant needs to start from the right day.",
        ],
      },
      {
        t: "list",
        h: "Developer tools on PayServe",
        items: [
          ["Handover by unit", "Track each unit from sale to keys, and start charges from each owner's own handover date."],
          ["Billing and collections", "Service charge, levies and rent billed and matched to the right unit."],
          ["Costs and approvals", "Property spending and procurement recorded against each property."],
          ["Reports for owners", "Statements and collections per property."],
        ],
      },
      {
        t: "text",
        h: "Part of a wider group",
        p: [
          "Fairdeal is one of six operators in PayServe's portfolio that list PayServe for property management, with Megna Homes as the other developer in that group. For more on how PayServe supports developers, see the page for real estate developers.",
        ],
      },
    ],
  },

  "huduma-realters": {
    layout: "dialogue",
    headline: "Property management, from an operator's desk.",
    standfirst: "Huduma Realters uses PayServe for property management. It is one of six organisations featured in the portfolio for their work as property operators.",
    facts: [["Property management", "Scope"], ["Operator", "Client type"]],
    services: ["Property management"],
    blocks: [
      {
        t: "qa",
        h: "What an operator asks of its software",
        items: [
          ["Which properties owe money right now?", "PayServe shows payment status per unit as payments arrive, so the team sees who is late while there is still time to act."],
          ["Did this payment reach the right account?", "M-Pesa and bank payments are matched to the right unit automatically, and a receipt goes out."],
          ["Can the owner see how their property is doing?", "Owners can be given statements and collections per property, and PayServe's owner portal shows rent, service charge and arrears in real time."],
          ["Does it work with our accounts?", "Invoices and payments can post to accounting systems including QuickBooks Online, Sage, Zoho Books, SAP and Odoo."],
        ],
      },
      {
        t: "text",
        h: "One of six operators",
        p: [
          "The portfolio groups Huduma Realters with Swan Facilities, Fairdeal Properties Kenya, Megna Homes, Vivianna Investments and Cyka Holdings: teams that run properties, rather than single buildings. Each lists PayServe for property management.",
        ],
      },
    ],
  },

  "jm-palms-residences": {
    layout: "journey",
    headline: "PayServe's role starts with measuring water.",
    standfirst: "J & M Palms Residences is a residential development in Westlands, Nairobi. The project's listed utility service is smart water metering.",
    facts: [["Westlands, Nairobi", "Location"], ["Residential", "Development"], ["Smart water", "Metering"]],
    services: ["Smart water meters"],
    blocks: [
      {
        t: "steps",
        h: "What smart water metering does, step by step",
        intro: "Every water bill depends on a measurement. At J & M Palms, that measurement is PayServe's job.",
        steps: [
          ["A meter at each point", "Smart water meters record consumption where the water is used."],
          ["Readings without rounds", "Readings reach PayServe remotely, so no month is missed or estimated."],
          ["A record per unit", "Each reading belongs to a known metered point, not a share of the building total."],
          ["Ready for billing", "Readings can feed prepaid or postpaid water billing if the property chooses."],
        ],
      },
      {
        t: "text",
        h: "Why start with the meter",
        p: [
          "Everything else in water billing depends on the reading being right. With each point metered, shared supplies can have their own meters, and the water a building buys can be compared with the water its meters record, so a leak or an unmetered connection shows up as a gap.",
        ],
      },
    ],
  },

  "jj-towers": {
    layout: "ledger",
    headline: "84 meters, and the bill that follows each reading.",
    standfirst: "At JJ Towers in Parklands, 84 installed smart water meters provide the readings for water billing. The project couples measurement with the charge that follows.",
    facts: [["84", "Smart water meters installed"], ["Parklands, Nairobi", "Location"], ["Water", "Metered and billed"], ["2", "Parts: meters and billing"]],
    services: ["Smart water meters", "Water billing"],
    blocks: [
      {
        t: "text",
        h: "Measurement and charge, together",
        p: [
          "Some projects stop at the meter. At JJ Towers the brief covers both halves: 84 smart meters to measure consumption, and a billing system to turn each reading into a charge.",
          "That pairing is what removes estimated bills. When a resident asks why this month's water costs what it does, the answer is a reading from their own meter.",
        ],
      },
      { t: "facts", h: "Metering across Nairobi", facts: [["84", "JJ Towers, Parklands"], ["150", "Juja B Heights, Eastleigh"], ["300", "Two Rivers Development"]] },
      {
        t: "steps",
        h: "A billing cycle at JJ Towers",
        steps: [
          ["Read", "Each of the 84 meters sends its reading to PayServe."],
          ["Bill", "Each unit is billed for its own consumption, or sold credit on prepaid."],
          ["Pay", "Residents pay by M-Pesa or bank."],
          ["Match", "Payments are matched to the right unit, with a receipt."],
        ],
      },
    ],
  },

  "juja-b-heights": {
    layout: "dossier",
    headline: "150 meters in Eastleigh, each one billed.",
    standfirst: "At Juja B Heights in Eastleigh, the water brief covers 150 smart meters and the system used to bill for that water. The billing team can base each charge on the consumption recorded at each meter.",
    facts: [["150", "Smart water meters"], ["Eastleigh, Nairobi", "Location"], ["Water billing", "Included"]],
    services: ["Smart water meters", "Water billing"],
    blocks: [
      {
        t: "list",
        h: "What the brief covers",
        items: [
          ["150 smart water meters", "Consumption measured at each metered point."],
          ["Remote readings", "No door-to-door meter reading."],
          ["Water billing system", "Each charge based on the meter's recorded consumption."],
          ["Payments matched", "M-Pesa and bank payments land on the right account."],
        ],
      },
      {
        t: "text",
        h: "An Eastleigh neighbourhood of metered buildings",
        p: [
          "Juja B Heights is one of several Eastleigh references in PayServe's portfolio. Takow Real Estate's five developments in the area add up to 385 smart water meters, and Shilloh Apartments also chose smart water meters for its property.",
          "In a dense neighbourhood of apartment buildings, metering each unit is what makes a fair water bill possible: each household pays for what its meter recorded, not for an average.",
        ],
      },
      { t: "facts", h: "Eastleigh in numbers", facts: [["150", "Juja B Heights"], ["385", "Takow's five projects"], ["535", "Juja B Heights and Takow together"]] },
    ],
  },

  "kitengela-plains": {
    layout: "editorial",
    headline: "A smaller estate, the same full service.",
    standfirst: "Kitengela Plains is a gated community in Kitengela. It chose a water billing system sized for 48 smart meters.",
    facts: [["48", "Smart water meters"], ["Kitengela", "Location"], ["Gated community", "Type"]],
    services: ["Smart water meters", "Water billing"],
    blocks: [
      {
        t: "text",
        h: "Scale is not the point",
        p: [
          "Also in Kitengela, Mwalimu Kisaju's brief spans 1,600 smart water meters. Kitengela Plains needs 48. PayServe's portfolio shows the two side by side to make a simple point: the job is the same at both sizes. Every metered point is read remotely, every household is billed for what it used, and every payment is matched to the right account.",
          "For a smaller estate, that means the committee or management team gets the same accuracy as a large development without running a meter-reading round each month.",
        ],
      },
      { t: "pull", text: "48 meters or 1,600: read, bill, pay, match." },
      {
        t: "text",
        h: "What households see",
        p: [
          "Each household's water charge comes from its own meter. Residents can buy water credit in advance by M-Pesa or pay a monthly bill, depending on how the estate sets it up, and a receipt goes out with every payment.",
          "Shared supplies, such as common taps or irrigation, can sit on their own meters, so the cost of shared water is clear instead of being folded into everyone's bill.",
        ],
      },
    ],
  },

  "knights-bridge": {
    layout: "dialogue",
    headline: "How much water was used?",
    standfirst: "At Knights Bridge in Ruiru, the question behind every water bill is how much water was used. The residential development chose smart meters and PayServe water billing to connect the reading to the charge.",
    facts: [["Ruiru", "Location"], ["Residential", "Development"], ["Water", "Metered and billed"]],
    services: ["Smart water meters", "Water billing"],
    blocks: [
      {
        t: "qa",
        h: "Questions residents ask about water",
        items: [
          ["Why is my bill this amount?", "Because of your meter's reading. At Knights Bridge each home's charge is based on the consumption its smart meter recorded."],
          ["Was my meter actually read?", "Readings reach PayServe remotely, on schedule, so no month is estimated."],
          ["Am I paying for the neighbours' water?", "No. Each home is metered separately and billed for its own use."],
          ["How do I pay?", "By M-Pesa or bank from any phone. The payment is matched to your account and a receipt comes straight back."],
        ],
      },
      {
        t: "text",
        h: "One of three Ruiru references",
        p: [
          "Ruiru appears three times in PayServe's portfolio: Knights Bridge, Northlands Heights with its 1,024 meters, and North Offshore in Toll, which meters both water and electricity.",
        ],
      },
    ],
  },

  "la-vert-residences": {
    layout: "dossier",
    headline: "A reading, a rent payment and a visitor at the gate.",
    standfirst: "All three fall within the PayServe brief at La Vert Residences. The estate team handles rent and service charges alongside smart water metering, and uses visitor management and bookings to look after the people and shared spaces on the property.",
    facts: [["5", "Services on one platform"], ["Water", "Smart metered"], ["Rent", "Collected through PayServe"]],
    services: ["Smart water meters", "Rent collection", "Service charges", "Visitor management", "Bookings"],
    blocks: [
      {
        t: "list",
        h: "The five parts of the brief",
        items: [
          ["Smart water metering", "Each unit's water use measured and billed from its own meter."],
          ["Rent", "Billed from each tenant's start date, with payments matched to the unit."],
          ["Service charges", "Shared services billed on the same account as rent and water."],
          ["Visitor management", "Residents invite guests, who show a QR code or one-time PIN at the gate."],
          ["Bookings", "Residents book shared spaces from their phone, one calendar per space."],
        ],
      },
      {
        t: "split",
        h: "Looking after people and money",
        a: { h: "The people", p: ["Guests expected before they arrive", "Passes that expire after the visit", "Shared spaces booked without clashes"] },
        b: { h: "The money", p: ["Rent, service charge and water on one account", "Payments matched as they arrive", "A statement residents can download"] },
      },
      {
        t: "text",
        h: "Why it belongs together",
        p: [
          "PayServe's portfolio groups La Vert with Adams Apartments and Ophelia Heights under one question: what belongs on the unit account? At La Vert, the answer reaches beyond billing to the gate and the shared spaces, all handled by the same team on the same platform.",
        ],
      },
    ],
  },

  "lavington-five-roads-association": {
    layout: "journey",
    headline: "Who's expected at the gate?",
    standfirst: "PayServe supplied visitor management and access-control software to the Lavington Five Roads Association (LFRA), a gated community of more than 300 residential units in Lavington, Nairobi.",
    facts: [["300+", "Residential units"], ["Lavington, Nairobi", "Location"], ["QR", "Visitor passes"]],
    services: ["Visitor management", "Access control"],
    blocks: [
      {
        t: "steps",
        h: "A guest's arrival at Lavington Five Roads",
        intro: "At LFRA, a visitor check can start with the household expecting the guest, not with the guard.",
        steps: [
          ["The household invites", "A resident adds the guest in the app before the visit."],
          ["The guest gets a pass", "The guest receives a QR code or one-time PIN."],
          ["The gate verifies", "The guard scans or enters the code, and sees who the guest is visiting."],
          ["The household knows", "The resident can be notified when their guest arrives."],
          ["The visit is logged", "The pass expires after the visit, and the entry stays in the activity log."],
        ],
      },
      {
        t: "list",
        h: "What residents can do in the app",
        items: [
          ["Visitor and QR tools", "Invite guests and issue passes from the phone."],
          ["Family and vehicle records", "Keep the household's members and cars on file."],
          ["Staff records", "Keep the household's staff on record."],
          ["Activity logs", "See the record of entries for the household."],
        ],
      },
      {
        t: "text",
        h: "A shared starting point",
        p: [
          "Because the household and the gate team see the same records, a visitor check starts from information both sides already have. That is the core of the LFRA project: a common place to start whenever someone arrives at the gate.",
        ],
      },
    ],
  },
};

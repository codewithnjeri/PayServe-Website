import type { StoryLong } from "./index";

export const partC: Record<string, StoryLong> = {
  "megna-homes": {
    layout: "editorial",
    headline: "A developer whose brief extends to managing.",
    standfirst: "Megna Homes is a developer with a brief that extends to managing properties. It chose PayServe for that part of its work.",
    facts: [["Developer", "Client type"], ["Property management", "Scope"]],
    services: ["Property management"],
    blocks: [
      {
        t: "text",
        h: "After the build",
        p: [
          "Building homes and managing them are different jobs. Megna Homes does both, and PayServe supports the second: the recurring work of billing, collecting and keeping accounts for the properties Megna oversees.",
          "For a developer that stays on as manager, the transition from construction to occupancy is where billing mistakes are easiest to make. Units are handed over on different dates, and each owner's charges should start from their own handover date, not from a single date for the whole development.",
        ],
      },
      {
        t: "list",
        h: "What developers use on PayServe",
        items: [
          ["Handover management", "Track each unit from sale to inspection to keys."],
          ["Billing from each handover date", "Service charge and levies start from each owner's own date."],
          ["Collections", "M-Pesa and bank payments matched to the right unit."],
          ["Owner reporting", "Statements and collections per property."],
        ],
      },
      {
        t: "text",
        h: "Alongside Fairdeal",
        p: [
          "Megna Homes and Fairdeal Properties Kenya are the two developers in PayServe's portfolio of property management operators. Both list PayServe for property management as part of overseeing their own properties.",
        ],
      },
    ],
  },

  "mirah-heights": {
    layout: "dialogue",
    headline: "A 40-meter smart water brief.",
    standfirst: "Mirah Heights specified 40 smart water meters. It shares that scale with Western Valley, which has a separate 40-meter project in PayServe's portfolio.",
    facts: [["40", "Smart water meters"], ["1 of 6", "Specified water scopes"]],
    services: ["Smart water meters"],
    blocks: [
      {
        t: "qa",
        h: "Smart water metering for a smaller property",
        items: [
          ["Is 40 meters worth metering?", "The portfolio suggests so. Mirah Heights and Western Valley each specified 40, and the service works the same way as at sites with hundreds or thousands of meters."],
          ["What does each meter do?", "It measures consumption at one point and sends the reading to PayServe remotely, so nobody needs to read it by hand."],
          ["Can the readings be used for billing?", "Yes. Readings can feed prepaid billing, where users buy credit in advance by M-Pesa, or postpaid billing, a monthly bill for what was used."],
          ["What else does metering show?", "Comparing the water supplied with the water metered reveals leaks and unmetered connections."],
        ],
      },
      {
        t: "facts",
        h: "The six specified water scopes",
        facts: [["180", "Top Hill"], ["100", "Dynavic"], ["40 + 40", "Mirah Heights and Western Valley"]],
      },
    ],
  },

  "naurus-towers": {
    layout: "ledger",
    headline: "From utility metering to running the property.",
    standfirst: "Naurus Towers is a residential development in Nyali, Mombasa. An earlier project recorded 180 smart meters installed. Today the brief covers water and electricity metering, and the team manages bookings, visitors, service charges and leases through PayServe.",
    facts: [["180", "Smart meters in the earlier record"], ["Nyali, Mombasa", "Location"], ["2", "Utilities: water and power"], ["4", "Property services on the same platform"]],
    services: ["Smart water meters", "Smart power meters", "Bookings", "Visitor management", "Service charges", "Leases and levies"],
    blocks: [
      {
        t: "text",
        h: "Where the meter meets the lease",
        p: [
          "PayServe's portfolio groups Naurus Towers with Enkang and Qwako Suites under one idea: at these properties, utility metering sits alongside everyday decisions about tenants, service charges and who can enter the building.",
          "At Naurus the brief started with meters. The earlier client record lists 180 smart meters installed. The current scope adds the work of running the property: leases, service charges, amenity bookings and visitors.",
        ],
      },
      {
        t: "split",
        h: "Two halves of the brief",
        a: { h: "Utilities", p: ["Smart water metering", "Smart electricity metering", "Each reading billed to its own unit"] },
        b: { h: "The property", p: ["Leases and service charges", "Amenity bookings from the resident's phone", "Visitors with QR codes or one-time PINs"] },
      },
      {
        t: "text",
        h: "One of two Nyali references",
        p: [
          "Naurus Towers and Amani Beach Front Apartments are PayServe's two references in Nyali. Amani meters and bills water; Naurus combines both utilities with the day-to-day running of the towers.",
        ],
      },
    ],
  },

  "north-offshore": {
    layout: "dossier",
    headline: "Electricity as well as water.",
    standfirst: "At North Offshore in Toll, Ruiru, the team needs to account for electricity as well as water. Its PayServe project brings readings from both kinds of smart meter into utility billing.",
    facts: [["2", "Utilities metered"], ["Toll, Ruiru", "Location"], ["Billing", "Both utilities"]],
    services: ["Smart water meters", "Smart power meters", "Utility billing"],
    blocks: [
      {
        t: "list",
        h: "What the project covers",
        items: [
          ["Smart water meters", "Water use measured at each unit."],
          ["Smart electricity meters", "kWh measured at each unit, each meter on the right account."],
          ["Utility billing", "Both readings turned into charges, prepaid or postpaid."],
          ["Payments", "M-Pesa and bank payments matched to the unit."],
        ],
      },
      {
        t: "text",
        h: "Two meters, one account",
        p: [
          "In PayServe's metering portfolio, most sites track water alone. North Offshore is the reference that brings water and electricity into billing at the same property. Each unit's two readings land on the same account, so a resident sees both utilities, each on its own line with the usage behind it.",
          "For electricity, the rate per kWh and the billing period are set once, so every bill can be checked against its reading.",
        ],
      },
      {
        t: "steps",
        h: "A billing cycle with two utilities",
        steps: [
          ["Read both", "Water and power meters report each unit's use."],
          ["Bill both", "Each utility appears on its own line on the unit's account."],
          ["Pay once", "The resident pays by M-Pesa or bank from any phone."],
          ["Match", "The payment is matched to the unit and receipted."],
        ],
      },
    ],
  },

  "ophelia-heights": {
    layout: "journey",
    headline: "From the gate to the billing office.",
    standfirst: "At Ophelia Heights, the work of running the property follows a resident from the gate to the billing office. PayServe covers smart water metering, rent, service charges, visitor management and amenity bookings for the same property.",
    facts: [["5", "Services on one platform"], ["Water", "Smart metered"], ["Gate", "Visitor management"]],
    services: ["Smart water meters", "Rent collection", "Service charges", "Visitor management", "Bookings"],
    blocks: [
      {
        t: "steps",
        h: "A resident's month at Ophelia Heights",
        intro: "Follow one resident through the parts of the property PayServe touches.",
        steps: [
          ["A guest is coming", "The resident invites them from the phone; the guest gets a QR code or one-time PIN for the gate."],
          ["The guest arrives", "The gate verifies the pass and the visit is logged."],
          ["A shared space is needed", "The resident books an amenity slot. Each space has one calendar, so there are no clashes."],
          ["Water is measured", "The unit's smart meter records its consumption."],
          ["The bill arrives", "Rent, service charge and water appear on one account, each on its own line."],
          ["The resident pays", "By M-Pesa or bank; the payment is matched to the unit and receipted."],
        ],
      },
      {
        t: "text",
        h: "One property brief",
        p: [
          "PayServe's portfolio describes Ophelia Heights' scope as bringing the gate, amenities and billing office into the same property brief. The estate team does not need one system for visitors, another for bookings and a third for money.",
        ],
      },
    ],
  },

  "qwako-suites": {
    layout: "dialogue",
    headline: "Getting each meter reading to the right tenancy.",
    standfirst: "At Qwako Suites in Kitisuru, a meter reading needs to reach the right tenancy, for both water and electricity. PayServe's scope pairs the two metered utilities with leases and service charges, so finance can connect each utility charge to the tenancy responsible for it.",
    facts: [["2", "Utilities metered"], ["Kitisuru, Nairobi", "Location"], ["Leases", "On the same platform"]],
    services: ["Smart water meters", "Smart power meters", "Leases and levies", "Service charges"],
    blocks: [
      {
        t: "qa",
        h: "The questions finance answers",
        items: [
          ["Who is responsible for this water reading?", "The tenancy on that unit. At Qwako, meters and leases live on the same platform, so a reading is tied to the lease holding the unit."],
          ["What happens when a tenant moves out?", "Charges follow the lease. Billing runs from each tenant's start date, so a new tenancy starts its own account."],
          ["Are water and power billed separately?", "Each appears on its own line, with the usage behind it, on the tenancy's account."],
          ["And service charge?", "It sits on the same account as the utilities and the lease."],
        ],
      },
      {
        t: "text",
        h: "Where the meter meets the lease",
        p: [
          "PayServe's portfolio groups Qwako Suites with Naurus Towers and Enkang: properties where metering sits alongside everyday decisions about tenants and service charges. Qwako's version of that is precise: two utilities, measured per unit, connected to the right tenancy.",
        ],
      },
    ],
  },

  "shilloh-apartments": {
    layout: "editorial",
    headline: "Measuring what passes through each metered point.",
    standfirst: "Shilloh Apartments chose smart water meters for its Eastleigh property. The project focuses on measuring how much water passes through each metered point.",
    facts: [["Eastleigh, Nairobi", "Location"], ["Smart water", "Metering"]],
    services: ["Smart water meters"],
    blocks: [
      {
        t: "text",
        h: "Measurement first",
        p: [
          "Every water bill, every leak investigation and every argument about shared costs starts with the same question: how much water went where? Shilloh's project with PayServe is about answering it, point by point.",
          "Smart meters record consumption at each metered point and report it remotely, so readings arrive on schedule without anyone walking the building.",
        ],
      },
      { t: "pull", text: "How much water went where? Each metered point answers for itself." },
      {
        t: "text",
        h: "An Eastleigh reference",
        p: [
          "Shilloh is one of the Eastleigh projects in PayServe's portfolio, alongside Juja B Heights' 150 meters and the five Takow developments with 385 meters between them.",
          "With readings in place, a property can go further: billing each unit for its own use, prepaid or postpaid, and comparing the water bought in with the water metered to find losses.",
        ],
      },
    ],
  },

  "summerfield-investments": {
    layout: "dossier",
    headline: "Sixty points, measured.",
    standfirst: "Summerfield Investments specified 60 smart water meters for its project with PayServe. It is one of six client scopes in the portfolio with a defined smart water meter quantity.",
    facts: [["60", "Smart water meters"], ["1 of 6", "Specified water scopes"]],
    services: ["Smart water meters"],
    blocks: [
      {
        t: "facts",
        h: "Summerfield among the six",
        facts: [["180", "Top Hill"], ["100", "Dynavic"], ["60", "Summerfield Investments"]],
      },
      {
        t: "list",
        h: "What 60 smart meters provide",
        items: [
          ["60 measured points", "Consumption recorded where water is used."],
          ["Remote readings", "No manual meter rounds."],
          ["Billing-ready data", "Readings can support prepaid or postpaid charges."],
          ["Loss checks", "Metered use can be compared with supply."],
        ],
      },
      {
        t: "text",
        h: "The full set of scopes",
        p: [
          "The six specified scopes in PayServe's portfolio are Top Hill (180), Dynavic Water Service Provider (100), Summerfield Investments (60), Costana (59), Mirah Heights (40) and Western Valley (40). Summerfield's sits third.",
        ],
      },
    ],
  },

  "swan-facilities-limited": {
    layout: "ledger",
    headline: "Managing the accounts, the assets and the car park.",
    standfirst: "For Swan Facilities Limited, managing a property includes keeping track of its assets and parking as well as its accounts. Alongside property management, Swan's PayServe tools include asset and parking modules and statements of account.",
    facts: [["4", "PayServe modules"], ["Assets", "Register and history"], ["Parking", "Barrier access"], ["Statements", "Of account"]],
    services: ["Property management", "Assets", "Parking", "Statements of account"],
    blocks: [
      {
        t: "text",
        h: "Physical resources and balances",
        p: [
          "Swan's brief spans two kinds of responsibility: the physical things under the team's care, and the balances it reports. PayServe's portfolio documents more operating modules for Swan than for any other property management operator.",
        ],
      },
      {
        t: "list",
        h: "Swan's four modules",
        items: [
          ["Property management", "Billing and collections for the properties Swan manages."],
          ["Assets", "An asset register with each item's location, identifier and service history, with spare parts issued to jobs."],
          ["Parking", "Number-plate access for registered cars, and QR or PIN entry for expected visitors."],
          ["Statements of account", "Balances reported clearly for each account."],
        ],
      },
      {
        t: "text",
        h: "One of six operators",
        p: [
          "Swan sits alongside Fairdeal Properties Kenya, Megna Homes, Huduma Realters, Vivianna Investments and Cyka Holdings in the portfolio's group of property operators, the teams behind the properties.",
        ],
      },
    ],
  },
};

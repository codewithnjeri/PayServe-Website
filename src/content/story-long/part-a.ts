import type { StoryLong } from "./index";

export const partA: Record<string, StoryLong> = {
  altura: {
    layout: "editorial",
    headline: "Power for a tower, billed on time.",
    standfirst: "Altura is a residential tower in Upper Hill, Nairobi. PayServe's published deployment there centres on electricity: 500 smart power meters, each tied to its own unit and account. The client record also covers property management and smart water, and PayServe's parking team configured four barriers for the development.",
    facts: [["500", "Smart power meters"], ["4", "Parking barriers configured"], ["Upper Hill, Nairobi", "Location"]],
    services: ["Smart power meters", "Property management", "Smart water meters", "Parking"],
    blocks: [
      {
        t: "text",
        h: "Five hundred meters, one billing day",
        p: [
          "In a tower, electricity is the bill residents notice first. At Altura every unit has its own smart power meter, and each meter sits on a controlled register that ties it to one unit and one account. When the billing period closes, the reading becomes the bill for that unit, not a share of the building's total.",
          "Readings arrive remotely, so nobody walks the corridors with a clipboard and no month is estimated. The rate per kWh and the billing period are set once, which makes every bill easy to check against the reading behind it.",
        ],
      },
      { t: "pull", text: "The reading becomes the bill for that unit, not a share of the building's total." },
      {
        t: "steps",
        h: "From the meter to a matched payment",
        steps: [
          ["Read", "Each meter sends its unit's kWh reading to PayServe."],
          ["Bill", "PayServe issues the unit's bill, or sells it credit on prepaid."],
          ["Pay", "The resident pays by M-Pesa or bank, from any phone."],
          ["Match", "The payment is matched to the right unit automatically, and the receipt goes out."],
        ],
      },
      {
        t: "text",
        h: "Seeing who has paid while there is time to act",
        p: [
          "Altura's team describes the change in their own words at the top of this page: invoices that used to go out by hand now go out on time every month, and every unit's payment status shows as payments arrive. That is the point of matching payments automatically. The office no longer waits for a reconciliation to find out who is late.",
          "Common-area supplies such as lighting, lifts and pumps can be metered separately from the apartments, so shared costs are recovered fairly instead of disappearing into a building-wide bill.",
        ],
      },
      {
        t: "text",
        h: "More than the meters",
        p: [
          "PayServe's record for Altura also covers property management and smart water metering, so the building's other recurring charges can run on the same platform as electricity. At the car park, PayServe's parking team configured four barriers for the development. PayServe's parking module links barriers to gate access, so registered cars and pre-registered visitors are handled by the same access system.",
        ],
      },
    ],
  },

  "northlands-heights": {
    layout: "ledger",
    headline: "An estate where every water bill starts with a meter.",
    standfirst: "Northlands Heights in Ruiru is home to more than a thousand households. PayServe connects 1,024 smart water meters to resident accounts there, bills service charge from each homeowner's own handover date, and gives households an app for their utility account, invoices and guests.",
    facts: [["1,024", "Smart water meters"], ["1,000+", "Homes"], ["Prepaid", "Water billing"], ["Zoho", "Accounting sync"]],
    services: ["Smart water meters", "Water billing", "Service charges", "Resident app", "Accounting sync"],
    blocks: [
      {
        t: "text",
        h: "Water at estate scale",
        p: [
          "With more than a thousand homes, reading meters by hand would be a job in itself. At Northlands Heights each home has a smart water meter, and readings reach PayServe remotely. Water is on prepaid billing: households buy credit in advance by M-Pesa and use it as they go, and every drop is measured per unit, so each household pays for what it uses.",
          "Because consumption is measured unit by unit, the estate can also compare the bulk supply coming in with the total of what the meters record. A growing gap between the two points to a leak or an unmetered connection.",
        ],
      },
      {
        t: "facts",
        h: "What runs on PayServe",
        facts: [["1,024", "water meters on prepaid billing"], ["Each owner", "billed from their own handover date"], ["Every", "transaction posted to Zoho"]],
      },
      {
        t: "text",
        h: "Service charge from the day the keys change hands",
        p: [
          "A large estate is handed over in stages, so owners move in on different dates. PayServe bills each homeowner's service charge from their own handover date, not from a single date for the whole estate. Owners who took their keys later are not billed for months before they arrived, and owners who moved in early are billed from the start.",
          "Every transaction is posted to Zoho, so the finance team works from accounts that are already up to date.",
        ],
      },
      {
        t: "split",
        h: "Two sides of the same account",
        a: { h: "For the household", p: ["Utility account, invoices and guest tools in the resident app", "Water credit bought by M-Pesa", "A receipt for every payment"] },
        b: { h: "For the estate office", p: ["Readings from 1,024 meters without door-to-door rounds", "Service charge billed from each handover date", "Transactions already posted to Zoho"] },
      },
    ],
  },

  "sarit-center": {
    layout: "dialogue",
    headline: "The relationship between a mall and its shoppers.",
    standfirst: "Sarit Centre is a shopping centre in Westlands, Nairobi. PayServe's work there is customer and loyalty management software: the project centres on the relationship between the mall and the people who shop there.",
    facts: [["Westlands, Nairobi", "Location"], ["Shopping centre", "Type"], ["Customer and loyalty", "Scope"]],
    services: ["Customer and loyalty management"],
    blocks: [
      {
        t: "qa",
        h: "The project in four questions",
        items: [
          ["What does PayServe do at Sarit Centre?", "PayServe supplied customer and loyalty management software for the shopping centre. The portfolio records that scope for Sarit, and for Yaya Centre in Kilimani."],
          ["Why would a mall need it?", "A shopping centre's success depends on people choosing to come back. Software for customer and loyalty management gives the centre a structured way to manage its relationship with those shoppers, rather than leaving it to individual shops."],
          ["Is this the same software PayServe uses for apartments?", "It is a different kind of work. In residential projects PayServe usually meters, bills and collects. At Sarit the brief is about shoppers, not tenancies."],
          ["Which other malls are in the portfolio?", "Yaya Centre in Kilimani. Its project profile records customer and loyalty management too, plus property management software for running the centre."],
        ],
      },
      {
        t: "text",
        h: "One of two Nairobi malls",
        p: [
          "PayServe's client portfolio places Sarit Centre and Yaya Centre side by side as its shopping-centre references. Both briefs start from the same question, how the mall looks after the people who shop there, and Yaya's extends into the day-to-day running of the centre.",
        ],
      },
    ],
  },

  "mumwe-gardens": {
    layout: "journey",
    headline: "Runda water, measured home by home.",
    standfirst: "Mumwe Gardens is a gated community in Runda, Nairobi. The estate chose smart water metering and billing from PayServe, so each home's water bill comes from its own meter.",
    facts: [["Runda, Nairobi", "Location"], ["Gated community", "Type"], ["Water", "Metered and billed"]],
    services: ["Smart water meters", "Water billing"],
    blocks: [
      {
        t: "steps",
        h: "The journey of a water bill at Mumwe Gardens",
        intro: "Smart metering changes where a water bill comes from. Instead of a share of the estate's supply, each home is billed for what its own meter recorded.",
        steps: [
          ["The meter records use", "Each home's smart water meter measures consumption at that home."],
          ["The reading travels on its own", "Readings reach PayServe remotely, on schedule, so no month is missed or estimated."],
          ["The bill is calculated", "PayServe bills the home for what it used, or sells it credit if the home is on prepaid."],
          ["The resident pays", "Payment is made by M-Pesa or bank from any phone."],
          ["The payment finds its home", "PayServe matches the payment to the right account and sends the receipt."],
        ],
      },
      {
        t: "text",
        h: "Why it matters in a gated community",
        p: [
          "In an estate, shared costs are where disagreements start. When every home is metered, the bill each household receives is tied to a reading it can check, and common-area or irrigation water can sit on its own meters instead of being spread across everyone's bill.",
          "Metering every point also lets the estate compare the water coming in with the water billed. If the gap grows, it is a sign to look for a leak or an unmetered connection.",
        ],
      },
    ],
  },

  "mwalimu-kisaju": {
    layout: "ledger",
    headline: "1,600 water meters for an 840-unit community.",
    standfirst: "Mwalimu Kisaju is a gated community in Kitengela. Its water metering brief is one of the largest in PayServe's portfolio, and PayServe also supplied the property management software the estate uses to bill service charges.",
    facts: [["1,600", "Smart water meters"], ["840", "Units"], ["Kitengela", "Location"], ["2", "Systems: water billing and property management"]],
    services: ["Smart water meters", "Water billing", "Property management", "Service charges"],
    blocks: [
      {
        t: "text",
        h: "Water is only one line on the bill",
        p: [
          "At Mwalimu Kisaju, a household's bill brings together water and the estate's service charge. PayServe supplied both the water billing system and the property management software used to bill service charges, so the two sit side by side instead of in separate systems.",
          "The meter schedule covers 1,600 smart water meters across 840 units. Readings arrive remotely, so the estate does not need a team going door to door to read them, and each charge is based on the consumption recorded at the meter.",
        ],
      },
      {
        t: "facts",
        h: "Two Kitengela estates, two scales",
        facts: [["1,600", "meters at Mwalimu Kisaju"], ["48", "meters at Kitengela Plains"], ["Same", "metering and billing service"]],
      },
      {
        t: "text",
        h: "The same service at very different sizes",
        p: [
          "PayServe's portfolio shows Mwalimu Kisaju next to Kitengela Plains, a much smaller gated community nearby with 48 smart meters. The point of the comparison is that the service is the same: meter, read, bill and match the payment. Only the size of the meter schedule changes.",
        ],
      },
      {
        t: "steps",
        h: "How a month runs",
        steps: [
          ["Readings come in", "Smart meters report each unit's water use remotely."],
          ["Bills go out", "Water and service charge are billed to each household's account."],
          ["Residents pay", "By M-Pesa or bank, from any phone."],
          ["Payments are matched", "Each payment lands on the right unit, with a receipt."],
        ],
      },
    ],
  },

  "aura-riverside": {
    layout: "dossier",
    headline: "Water and power for every duplex, and the estate run alongside.",
    standfirst: "Aura Riverside is a duplex development in Riverside, Nairobi. Its project scope pairs 180 smart water meters with 180 smart electricity meters, and the estate team manages bookings, visitors, service charges and leases on the same platform.",
    facts: [["180", "Smart water meters"], ["180", "Smart electricity meters"], ["Riverside, Nairobi", "Location"], ["Duplexes", "Property type"]],
    services: ["Smart water meters", "Smart power meters", "Bookings", "Visitor management", "Service charges", "Leases and levies"],
    blocks: [
      {
        t: "text",
        h: "Two meters per home",
        p: [
          "The metering brief follows the building. At Aura Riverside each duplex is metered for both water and electricity, 180 of each, so both utility bills come from readings at that home rather than a split of the estate's totals.",
          "Each meter sits on a register that ties it to its unit and account. When a resident pays, by M-Pesa or bank, the payment is matched to the right account and a receipt goes out.",
        ],
      },
      {
        t: "list",
        h: "What the estate team runs on PayServe",
        items: [
          ["Leases and service charges", "Recurring charges billed from each resident's start date."],
          ["Amenity bookings", "Residents book shared spaces from their phone. Each space has one calendar, so there are no double bookings."],
          ["Visitors", "Residents invite guests, who get a QR code or one-time PIN for the gate."],
          ["Utilities", "Water and electricity billed from 180 + 180 smart meters."],
        ],
      },
      {
        t: "text",
        h: "One request, one place",
        p: [
          "When a resident wants to book an amenity or welcome a visitor, the team can handle that request on the same platform that holds the resident's account. Booking, gate and billing records sit together instead of in three different places.",
        ],
      },
    ],
  },

  "adams-apartments": {
    layout: "dialogue",
    headline: "\"What does my balance cover?\"",
    standfirst: "At Adams Apartments, a resident's balance can involve three different charges. The management team uses PayServe for rent collection, utilities and service charges, so it can answer that question line by line.",
    facts: [["3", "Kinds of charge on one account"], ["Rent", "Collected through PayServe"], ["Utilities", "Billed per unit"]],
    services: ["Rent collection", "Service charges", "Utility billing"],
    blocks: [
      {
        t: "qa",
        h: "The questions a balance raises",
        items: [
          ["Why is my balance higher this month?", "Because the account holds more than rent. At Adams, rent, utilities and service charges are billed through PayServe, each on its own line, so the team can show which part changed."],
          ["How much of it is rent?", "Rent is billed from each tenant's start date on the cycle the property chooses, and appears separately from everything else."],
          ["And the rest?", "Utilities are based on the unit's own use. Service charge covers the shared services the property provides. Both are separate lines on the same account."],
          ["How do I pay?", "By M-Pesa or bank from any phone. The payment is matched to the right unit automatically and a receipt goes out."],
          ["Can I see this myself?", "PayServe's resident portal lists each charge with the usage behind it, and residents can download a statement without asking the office."],
        ],
      },
      {
        t: "text",
        h: "Why one account matters",
        p: [
          "When rent, utilities and service charges live in different places, a simple question about a balance turns into a search. Keeping all three on one account per unit means the team answers from one record, and the resident sees the same breakdown the office sees.",
        ],
      },
    ],
  },

  "amani-beach-front-apartments": {
    layout: "journey",
    headline: "From a meter reading on the coast to a resident's bill.",
    standfirst: "Amani Beach Front Apartments is a residential community in Nyali, Mombasa. It paired smart water meters with PayServe water billing, so that measured consumption forms the basis of every resident's charge.",
    facts: [["Nyali, Mombasa", "Location"], ["Coastal", "Residential community"], ["Water", "Metered and billed"]],
    services: ["Smart water meters", "Water billing"],
    blocks: [
      {
        t: "steps",
        h: "One reading's journey",
        intro: "The water project at Amani covers the whole path from a reading to a bill. Here is that path, step by step.",
        steps: [
          ["Measured at the apartment", "A smart water meter records how much water each apartment uses."],
          ["Sent remotely", "Readings reach PayServe on schedule, with no door-to-door rounds."],
          ["Turned into a charge", "PayServe bills the apartment for the water it used, or sells it credit on prepaid."],
          ["Paid from a phone", "Residents pay by M-Pesa or bank."],
          ["Matched and receipted", "The payment is matched to the right apartment and the receipt goes out automatically."],
        ],
      },
      {
        t: "text",
        h: "A coastal reference",
        p: [
          "Amani is one of PayServe's references at the coast, alongside Naurus Towers, also in Nyali. The service is the same as in Nairobi: smart meters for the measurement, PayServe billing for the charge.",
          "With every apartment metered, shared supplies such as pools and gardens can sit on their own meters, and the community can compare the water it buys in with the water it bills.",
        ],
      },
    ],
  },

  costana: {
    layout: "dossier",
    headline: "A 59-meter smart water brief.",
    standfirst: "Costana specified 59 smart meters for measuring water use. It is one of six client scopes in PayServe's portfolio that set out an exact quantity of smart water meters.",
    facts: [["59", "Smart water meters"], ["1 of 6", "Specified water scopes"], ["Water", "Metering"]],
    services: ["Smart water meters"],
    blocks: [
      {
        t: "facts",
        h: "The six specified water scopes",
        facts: [["180", "Top Hill"], ["100", "Dynavic Water Service Provider"], ["60", "Summerfield Investments"]],
      },
      {
        t: "text",
        h: "Where Costana sits",
        p: [
          "PayServe's portfolio lists six client scopes by their smart water meter quantity: Top Hill with 180, Dynavic with 100, Summerfield Investments with 60, Costana with 59, and Mirah Heights and Western Valley with 40 each. Costana sits in the middle of that range.",
          "A defined meter count is the first decision in a metering project. It sets how many points are measured, and so which consumption can be billed to which account.",
        ],
      },
      {
        t: "list",
        h: "What a smart water meter does",
        items: [
          ["Measures each point", "Consumption is recorded at every metered point, not estimated from a building total."],
          ["Reports remotely", "Readings reach PayServe on schedule, with no manual rounds."],
          ["Supports prepaid or postpaid", "Users can buy credit in advance by M-Pesa, or pay a monthly bill for what they used."],
          ["Shows losses", "Comparing supply with metered use reveals leaks and unmetered connections."],
        ],
      },
    ],
  },

  "cyka-holdings-limited": {
    layout: "editorial",
    headline: "Property management as a company's daily work.",
    standfirst: "Cyka Holdings Limited engaged PayServe for property management services. It is one of six organisations in PayServe's portfolio that list PayServe for property management at the operator level, as a service to the company rather than a single building.",
    facts: [["Property management", "Scope"], ["Operator", "Client type"]],
    services: ["Property management"],
    blocks: [
      {
        t: "text",
        h: "The teams behind the properties",
        p: [
          "Most of PayServe's references are buildings: an estate, a tower, a block of apartments. Cyka Holdings is different. It belongs to the group of developers, managers and investment companies in the portfolio that use PayServe for property management as part of how they run their business.",
          "For a company like this, property management is a set of recurring jobs: billing tenants or owners on time, collecting payments and matching them to the right unit, following up arrears, and reporting to whoever owns the property.",
        ],
      },
      {
        t: "list",
        h: "What property management on PayServe covers",
        items: [
          ["Billing", "Rent, service charge and levies billed from each tenant's or owner's start date."],
          ["Collections", "M-Pesa and bank payments matched to the right unit as they arrive."],
          ["Follow-up", "Payment status per unit, so late payers are spotted while there is still time to act."],
          ["Reporting", "Collections, arrears and statements per property, with accounting integration."],
        ],
      },
      {
        t: "text",
        h: "In good company",
        p: [
          "The other operators in this part of the portfolio are Swan Facilities Limited, Fairdeal Properties Kenya, Megna Homes, Huduma Realters and Vivianna Investments.",
        ],
      },
    ],
  },

  "dynavic-water-service-provider": {
    layout: "journey",
    headline: "Metering as part of supplying water.",
    standfirst: "Dynavic is a water service provider. Its brief with PayServe calls for 100 smart water meters to measure consumption across its service points.",
    facts: [["100", "Smart water meters"], ["Water provider", "Client type"], ["Service points", "Where meters sit"]],
    services: ["Smart water meters"],
    blocks: [
      {
        t: "text",
        h: "A different kind of client",
        p: [
          "Most metering clients in the portfolio are residential buildings. Dynavic supplies water, so for Dynavic metering is not an add-on to running a property. It is part of the business itself: water delivered to a service point needs to be measured before it can be charged for.",
        ],
      },
      {
        t: "steps",
        h: "From the pipe to the customer's account",
        steps: [
          ["Supply", "Water reaches each of Dynavic's service points."],
          ["Measure", "A smart water meter records the consumption at that point."],
          ["Report", "Readings reach PayServe remotely, on schedule."],
          ["Charge", "Consumption can be billed to the customer's account, prepaid or postpaid."],
          ["Compare", "Total metered use can be checked against the water supplied, so losses show up."],
        ],
      },
      {
        t: "text",
        h: "Second-largest of the six scopes",
        p: [
          "With 100 meters, Dynavic's scope is the second-largest of the six specified water scopes in the portfolio, after Top Hill's 180. For how PayServe connects customer accounts, meter readings and payments for a utility, see the utility service providers page.",
        ],
      },
    ],
  },
};

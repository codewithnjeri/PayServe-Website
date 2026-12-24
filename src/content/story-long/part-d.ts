import type { StoryLong } from "./index";

// Takow Real Estate's five Eastleigh developments: Gumas 110, Manzil 73, Amna 72, Mina Tower 70, Jeizan 60 = 385.
const takow: [string, string][] = [["110", "Gumas"], ["73", "Manzil"], ["72", "Amna"], ["70", "Mina Tower"], ["60", "Jeizan"]];

export const partD: Record<string, StoryLong> = {
  "takow-amna": {
    layout: "journey",
    headline: "72 of Takow's 385 meters.",
    standfirst: "Amna is one of Takow Real Estate's five Eastleigh developments. Its brief pairs 72 smart water meters with a water billing system for the development.",
    facts: [["72", "Smart water meters"], ["385", "Across Takow's five projects"], ["Eastleigh, Nairobi", "Location"]],
    services: ["Smart water meters", "Water billing"],
    blocks: [
      {
        t: "steps",
        h: "How water is billed at Amna",
        steps: [
          ["Measure", "Each of Amna's 72 meters records consumption at its unit."],
          ["Report", "Readings reach PayServe remotely, on schedule."],
          ["Bill", "Each unit is billed for its own use, or sold credit on prepaid."],
          ["Pay", "Residents pay by M-Pesa or bank."],
          ["Match", "The payment lands on the right unit, with a receipt."],
        ],
      },
      { t: "facts", h: "Takow's Eastleigh portfolio", facts: takow.slice(0, 3) },
      {
        t: "text",
        h: "Five projects, one approach",
        p: [
          "Takow's published portfolio records a smart water metering and billing system for each of its five Eastleigh developments: Gumas (110 meters), Manzil (73), Amna (72), Mina Tower (70) and Jeizan (60). Amna sits in the middle of the group, one meter behind Manzil.",
        ],
      },
    ],
  },

  "takow-gumas": {
    layout: "ledger",
    headline: "The largest of Takow's five meter schedules.",
    standfirst: "With 110 smart water meters in its brief, Gumas has the largest meter allocation of Takow Real Estate's five Eastleigh developments: more than a quarter of the 385 meters across the portfolio.",
    facts: [["110", "Smart water meters"], ["29%", "Of Takow's 385 meters"], ["5", "Takow developments"], ["Eastleigh, Nairobi", "Location"]],
    services: ["Smart water meters", "Water billing"],
    blocks: [
      {
        t: "facts",
        h: "All five Takow developments",
        facts: [["110", "Gumas"], ["73 + 72", "Manzil and Amna"], ["70 + 60", "Mina Tower and Jeizan"]],
      },
      {
        t: "text",
        h: "Metering and billing, project by project",
        p: [
          "Each of the five Takow projects pairs smart metering with water billing. Gumas has the most metered points, so it has the most readings to turn into bills each cycle, which is exactly the work that remote readings take off the property team's hands.",
          "Every meter is read remotely, every unit is billed for its own consumption, and every M-Pesa or bank payment is matched to the right unit.",
        ],
      },
      {
        t: "steps",
        h: "A cycle at Gumas",
        steps: [
          ["110 readings", "Arrive without a meter-reading round."],
          ["110 bills", "Each based on its own meter's consumption."],
          ["Payments", "By M-Pesa or bank, from any phone."],
          ["Matched", "Each to its unit, with a receipt."],
        ],
      },
    ],
  },

  "takow-jeizan": {
    layout: "dialogue",
    headline: "The smallest schedule, the same system.",
    standfirst: "Jeizan has the smallest water meter schedule among Takow Real Estate's five Eastleigh projects. Its brief covers 60 smart meters and a system to bill for the water they measure.",
    facts: [["60", "Smart water meters"], ["385", "Across Takow's five projects"], ["Eastleigh, Nairobi", "Location"]],
    services: ["Smart water meters", "Water billing"],
    blocks: [
      {
        t: "qa",
        h: "Jeizan in four questions",
        items: [
          ["How many meters does Jeizan have?", "60 smart water meters, the smallest schedule of Takow's five Eastleigh developments."],
          ["Does a smaller project get less?", "No. Like the other four, Jeizan pairs its meters with a water billing system."],
          ["How are residents billed?", "Each unit is billed for the consumption its own meter recorded, prepaid or postpaid."],
          ["How do they pay?", "By M-Pesa or bank. Payments are matched to the right unit and receipted."],
        ],
      },
      { t: "facts", h: "Takow's five schedules", facts: takow.slice(2) },
    ],
  },

  "takow-manzil": {
    layout: "editorial",
    headline: "73 meters, and a place in a 385-meter portfolio.",
    standfirst: "Takow Real Estate's Manzil project pairs 73 smart water meters with water billing. The other projects in the Eastleigh portfolio have their own meter schedules, adding up to 385 across the five developments.",
    facts: [["73", "Smart water meters"], ["385", "Across Takow's five projects"], ["Eastleigh, Nairobi", "Location"]],
    services: ["Smart water meters", "Water billing"],
    blocks: [
      {
        t: "text",
        h: "Second of five",
        p: [
          "Manzil's 73 meters make it the second-largest of Takow's five Eastleigh schedules, after Gumas with 110 and just ahead of Amna with 72. Each development has its own schedule, and each pairs the meters with a water billing system.",
          "For a developer with several buildings in one neighbourhood, the value of running them the same way is consistency: the same meters, the same billing, and the same way for residents to pay.",
        ],
      },
      { t: "pull", text: "Five buildings, one neighbourhood, one way of billing water." },
      {
        t: "text",
        h: "What residents get",
        p: [
          "At Manzil, a household's water charge comes from its own meter. Readings arrive remotely, so no month is estimated. Residents pay by M-Pesa or bank from any phone, and the payment is matched to their unit automatically.",
        ],
      },
      { t: "facts", h: "Takow's Eastleigh developments", facts: takow.slice(0, 3) },
    ],
  },

  "takow-mina-tower": {
    layout: "dossier",
    headline: "A tower in Takow's Eastleigh portfolio.",
    standfirst: "Mina Tower's water billing brief covers 70 smart meters. The tower is one of five developments that make up Takow Real Estate's 385-meter Eastleigh portfolio.",
    facts: [["70", "Smart water meters"], ["1 of 5", "Takow developments"], ["385", "Meters across the portfolio"]],
    services: ["Smart water meters", "Water billing"],
    blocks: [
      {
        t: "list",
        h: "What the brief covers",
        items: [
          ["70 smart water meters", "One measured point per metered unit."],
          ["Remote readings", "Sent to PayServe on schedule."],
          ["Water billing", "Each unit billed for its own consumption."],
          ["Matched payments", "M-Pesa and bank payments land on the right account."],
        ],
      },
      { t: "facts", h: "Takow by meter count", facts: [["110", "Gumas"], ["70", "Mina Tower"], ["385", "All five"]] },
      {
        t: "text",
        h: "In a tower",
        p: [
          "In a tower block, units stack above one another and share risers and pumps. Metering each unit separately means each household's water bill reflects its own use, and shared supplies can be metered on their own so their cost is visible.",
        ],
      },
    ],
  },

  "top-hill": {
    layout: "ledger",
    headline: "The largest of six water scopes.",
    standfirst: "Top Hill's brief calls for 180 smart water meters. It is the largest of the six water meter schedules featured together in PayServe's portfolio.",
    facts: [["180", "Smart water meters"], ["#1", "Of six specified scopes"], ["479", "Meters across all six"], ["Water", "Metering"]],
    services: ["Smart water meters"],
    blocks: [
      {
        t: "facts",
        h: "The six specified scopes",
        facts: [["180", "Top Hill"], ["100 + 60", "Dynavic and Summerfield"], ["59 + 40 + 40", "Costana, Mirah Heights, Western Valley"]],
      },
      {
        t: "text",
        h: "180 measured points",
        p: [
          "Top Hill's 180 meters are more than the next two scopes, Dynavic and Summerfield Investments, combined. Each meter measures consumption at its own point and reports remotely, so the readings arrive without a team going point to point.",
          "With every point metered, Top Hill can bill each unit for what it used, on prepaid or postpaid, and compare the water supplied with the water metered to find leaks or unmetered connections.",
        ],
      },
    ],
  },

  "two-rivers-development": {
    layout: "journey",
    headline: "300 smart meters installed.",
    standfirst: "PayServe's project record for Two Rivers Development in Nairobi counts 300 installed smart meters.",
    facts: [["300", "Smart meters installed"], ["Nairobi", "Location"], ["Metering", "Scope"]],
    services: ["Smart metering"],
    blocks: [
      {
        t: "steps",
        h: "From installation to a bill",
        intro: "An installed smart meter is the start of a chain that ends with a matched payment.",
        steps: [
          ["Installed", "Each of the 300 meters is fitted and registered to its point and account."],
          ["Reading", "Meters report consumption remotely, on schedule."],
          ["Billing", "Readings become charges, prepaid or postpaid."],
          ["Paying", "By M-Pesa or bank from any phone."],
          ["Matching", "Each payment is matched to its account and receipted."],
        ],
      },
      {
        t: "text",
        h: "In the metering portfolio",
        p: [
          "Two Rivers appears in PayServe's metering portfolio alongside JJ Towers in Parklands, North Offshore in Ruiru, Knights Bridge, Mumwe Gardens and Amani Beach Front Apartments: six properties, each with its own metering brief.",
        ],
      },
    ],
  },

  "vivianna-investments": {
    layout: "dialogue",
    headline: "The property side of an investment business.",
    standfirst: "Vivianna Investments chose PayServe for the property management side of its investment business. It is one of six property operators in PayServe's portfolio.",
    facts: [["Property management", "Scope"], ["Investment company", "Client type"]],
    services: ["Property management"],
    blocks: [
      {
        t: "qa",
        h: "What an investment company needs from property management",
        items: [
          ["What is the property earning?", "PayServe reports collections, arrears and statements per property, and owners can see rent, service charge and arrears in real time."],
          ["Is every payment accounted for?", "M-Pesa and bank payments are matched to the right unit as they arrive."],
          ["Who is behind on payments?", "Payment status per unit shows who to follow up, before arrears build up."],
          ["Does it reach our books?", "Invoices and payments can post to accounting systems including QuickBooks Online, Sage, Zoho Books, SAP and Odoo."],
        ],
      },
      {
        t: "text",
        h: "The teams behind the properties",
        p: [
          "PayServe's portfolio presents Vivianna alongside Swan Facilities, Fairdeal Properties Kenya, Megna Homes, Huduma Realters and Cyka Holdings: developers, managers and investment companies that use PayServe at the operator level.",
        ],
      },
    ],
  },

  "volaire-apartments": {
    layout: "ledger",
    headline: "194 homes in Westlands.",
    standfirst: "Volaire Apartments has 194 homes to oversee in Westlands. PayServe supplied the property management platform for the development.",
    facts: [["194", "Homes"], ["354", "With neighbouring Escada"], ["Westlands, Nairobi", "Location"], ["Property management", "Platform"]],
    services: ["Property management"],
    blocks: [
      {
        t: "facts",
        h: "Two Westlands properties",
        facts: [["194", "Volaire Apartments"], ["160", "Escada Apartments"], ["354", "Homes between them"]],
      },
      {
        t: "text",
        h: "The larger of the two",
        p: [
          "PayServe's portfolio features Volaire and Escada together: two Westlands apartment properties that chose PayServe property management software. Volaire is the larger, with 194 homes.",
          "For the team overseeing it, that means 194 accounts to bill and keep current every cycle. On PayServe, charges go out on the same day, payments by M-Pesa and bank are matched to each home as they arrive, and the team sees who has paid and who is late.",
        ],
      },
      {
        t: "list",
        h: "What the platform covers",
        items: [
          ["Billing", "Rent, service charge and levies from each resident's start date."],
          ["Collections", "Payments matched to the right home automatically."],
          ["Residents", "A portal to see bills, pay and download statements."],
          ["Reporting", "Collections and arrears for the property."],
        ],
      },
    ],
  },

  "western-valley": {
    layout: "journey",
    headline: "Forty meters, from reading to record.",
    standfirst: "Western Valley specified 40 smart water meters. Its project is one of the smaller water metering briefs in PayServe's portfolio, alongside the 40 meters specified for Mirah Heights.",
    facts: [["40", "Smart water meters"], ["1 of 6", "Specified water scopes"]],
    services: ["Smart water meters"],
    blocks: [
      {
        t: "steps",
        h: "What happens at each of the 40 points",
        steps: [
          ["Water flows", "Consumption passes through a smart meter at each metered point."],
          ["The meter records it", "Usage is measured at that point, not estimated."],
          ["The reading is sent", "It reaches PayServe remotely, on schedule."],
          ["The record is ready", "Readings can support prepaid or postpaid billing, and loss checks against supply."],
        ],
      },
      {
        t: "text",
        h: "Small brief, complete picture",
        p: [
          "Forty meters is a small schedule next to Top Hill's 180, but the result is the same kind of record: measured consumption at every metered point, available without a manual round. Western Valley and Mirah Heights share the same scale in PayServe's portfolio.",
        ],
      },
    ],
  },

  "yaya-centre": {
    layout: "editorial",
    headline: "A shopper returning is part of the reason.",
    standfirst: "Yaya Centre is a shopping centre in Kilimani, Nairobi. PayServe supplied customer and loyalty management software, and property management software for running the centre.",
    facts: [["Kilimani, Nairobi", "Location"], ["2", "Systems: loyalty and property management"], ["Shopping centre", "Type"]],
    services: ["Customer and loyalty management", "Property management"],
    blocks: [
      {
        t: "text",
        h: "Two relationships",
        p: [
          "A mall has two sets of relationships to manage. One is with its shoppers: the people whose return visits keep the centre busy. The other is with the building itself and the businesses in it. Yaya's engagement with PayServe covers both.",
          "On the shopper side, PayServe supplied customer and loyalty management software. Yaya's published project profile also records property management software, for the team's work running the centre.",
        ],
      },
      { t: "pull", text: "The shoppers who come back, and the centre that keeps running." },
      {
        t: "text",
        h: "Alongside Sarit Centre",
        p: [
          "PayServe's portfolio places Yaya next to Sarit Centre in Westlands as its two shopping-centre references. Both briefs include customer and loyalty management; Yaya's extends to property management.",
        ],
      },
    ],
  },
};

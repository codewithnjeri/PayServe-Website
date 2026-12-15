// Search titles and descriptions. Google shows about 60 characters of a title and 155–160 of a description.

/** Whole sentences up to `max` characters; cuts at a word only when the first sentence is already too long. */
export function clip(text: string, max = 155): string {
  if (text.length <= max) return text;
  let out = "";
  for (const s of text.match(/[^.!?]+[.!?]+["”’]?\s*/g) ?? [text]) {
    if ((out + s).trim().length > max) break;
    out += s;
  }
  out = out.trim();
  if (out.length >= 70) return out;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "") + "…";
}

// Written by hand where trimming would cut a sentence in half, or the source text is too short.
const descriptions: Record<string, string> = {
  "/stories/costana": "Costana specified 59 smart meters to measure water use. See how PayServe meters, bills and collects for each unit, with residents paying by M-Pesa.",
  "/stories/dynavic-water-service-provider": "For Dynavic, metering is part of supplying water. Its brief with PayServe calls for 100 smart water meters to measure use across its service points.",
  "/stories/western-valley": "Western Valley specified 40 smart water meters, one of the smaller water metering briefs in the PayServe portfolio. See how the project is billed.",
  "/for/developers": "Hand over every unit cleanly, start service charge and meters from each owner's handover date, and give managers a property ready to run from day one.",
  "/for/property-managers": "Bill, collect, reconcile and report across your whole portfolio, with meters, the gate, maintenance and procurement on the same platform.",
  "/real-estate/mixed-use-developments": "Run residential, office and retail in one development, with tenant accounts, utility and service charges, maintenance and access kept connected.",
  "/blog/northlands-1024-smart-water-meters": "PayServe's Northlands deployment includes 1,024 smart water meters. The account mapping, billing and support behind metering at estate scale.",
  "/blog/altura-smart-power-meters-upper-hill-nairobi": "PayServe's deployment of 500 smart power meters at Altura in Upper Hill, Nairobi, and what it takes to meter a premium residential building.",
};

const titles: Record<string, string> = {
  "/blog/get-paid-on-time-kenya": "How to Get Paid on Time in Kenya: 7 Habits",
  "/blog/smart-water-meters-apartments-kenya": "Smart Water Meters for Apartments in Kenya",
  "/blog/reduce-non-revenue-water": "Non-Revenue Water: Lessons from Phnom Penh",
  "/blog/smart-power-meters-kenya": "Smart Power Meters for Buildings in Kenya",
};

/** Description for a page: the hand-written one if there is one, else the source text trimmed to fit. */
export const describe = (path: string, text: string) => descriptions[path] ?? clip(text);
/** Short search title for a page, if its on-page heading is too long for Google. */
export const shortTitle = (path: string, title: string) => titles[path] ?? title;

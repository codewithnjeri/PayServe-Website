// Long client stories, shown below the summary on /stories/[slug].
//
// Rules for this content (it is about real clients):
// - Every figure and every service comes from src/content/stories.ts, src/content/clients.ts or the
//   PayServe Client and Project Portfolio (December 2026). Nothing else is claimed about the client.
// - The rest explains how those PayServe services work, as described on the product pages.
// - No invented quotes, results or percentages. Add real ones here when a client gives them.

export type Block =
  | { t: "text"; h: string; p: string[] }
  | { t: "pull"; text: string }
  | { t: "facts"; h?: string; facts: [value: string, label: string][] }
  | { t: "steps"; h: string; intro?: string; steps: [title: string, text: string][] }
  | { t: "qa"; h: string; items: [q: string, a: string][] }
  | { t: "split"; h: string; a: { h: string; p: string[] }; b: { h: string; p: string[] } }
  | { t: "list"; h: string; intro?: string; items: [title: string, text: string][] };

export type StoryLong = {
  /** Page design: editorial article, ledger (big numbers), journey (timeline), dialogue (Q&A) or dossier (project file). */
  layout: "editorial" | "ledger" | "journey" | "dialogue" | "dossier";
  headline: string;
  standfirst: string;
  /** At-a-glance facts: [value, label]. */
  facts: [string, string][];
  /** Service names; known ones link to their product page (see story-long.tsx). */
  services: string[];
  blocks: Block[];
};

import { partA } from "./part-a";
import { partB } from "./part-b";
import { partC } from "./part-c";
import { partD } from "./part-d";

import { extras } from "./extras";

const all: Record<string, StoryLong> = { ...partA, ...partB, ...partC, ...partD };

// Extra sections go at the end; extra pull lines go after the first section, to break up the text.
export const storyLong: Record<string, StoryLong> = Object.fromEntries(
  Object.entries(all).map(([slug, story]) => {
    const add = extras[slug] ?? [];
    const pulls = add.filter((b) => b.t === "pull");
    const rest = add.filter((b) => b.t !== "pull");
    return [slug, { ...story, blocks: [story.blocks[0], ...pulls, ...story.blocks.slice(1), ...rest] }];
  }),
);

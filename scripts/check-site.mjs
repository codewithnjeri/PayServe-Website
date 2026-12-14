#!/usr/bin/env node
// Checks a running copy of the site: every sitemap page loads, made-up addresses return 404,
// every old payserve.co.ke address redirects to a working page, and the SEO basics are present.
//
//   node scripts/check-site.mjs https://payserve.co.ke
//   node scripts/check-site.mjs http://localhost:3000
//
// Exits with code 1 if anything fails. Needs Node 20+ (built-in fetch). Sends no form submissions.
import { readFileSync } from "node:fs";

const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
let failures = 0;
const fail = (msg) => { failures++; console.log(`  FAIL  ${msg}`); };
const ok = (msg) => console.log(`  ok    ${msg}`);

async function get(path, opts = {}) {
  return fetch(base + path, { redirect: "manual", headers: { "user-agent": "payserve-site-check" }, ...opts });
}

// Follows redirects by hand so a loop or a dead end is caught.
async function finalStatus(path) {
  let url = base + path;
  for (let hops = 0; hops < 5; hops++) {
    const r = await fetch(url, { redirect: "manual", headers: { "user-agent": "payserve-site-check" } });
    if (r.status < 300 || r.status >= 400) return { status: r.status, url, hops };
    url = new URL(r.headers.get("location"), url).toString();
  }
  return { status: "too many redirects", url, hops: 5 };
}

console.log(`Checking ${base}\n`);

// 1. Sitemap pages
console.log("Sitemap pages");
const sitemap = await (await get("/sitemap.xml")).text();
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
if (paths.length < 50) fail(`sitemap has only ${paths.length} pages`);
let bad = 0;
for (const p of paths) {
  const r = await get(p);
  if (r.status !== 200) { bad++; fail(`${p} → ${r.status}`); }
}
if (!bad) ok(`all ${paths.length} pages return 200`);

// 2. Made-up addresses must be real 404s (not "soft 404s")
console.log("\nUnknown addresses");
for (const p of ["/blog/no-such-post", "/stories/no-such-story", "/real-estate/no-such-type", "/for/no-such-role", "/no-such-page"]) {
  const r = await get(p);
  r.status === 404 ? ok(`${p} → 404`) : fail(`${p} → ${r.status} (expected 404)`);
}

// 3. Old payserve.co.ke addresses (from redirects.ts) end on a working page
console.log("\nOld addresses");
const redirectsSrc = readFileSync(new URL("../redirects.ts", import.meta.url), "utf8");
const old = [...redirectsSrc.matchAll(/^\s*"(\/[^"]+)":/gm)].map((m) => `${m[1]}/`);
old.push("/feed/", "/category/news/page/2/", "/sitemap_index.xml", "/post-sitemap.xml");
bad = 0;
for (const p of old) {
  const r = await finalStatus(p);
  if (r.status !== 200) { bad++; fail(`${p} → ${r.status} at ${r.url}`); }
}
if (!bad) ok(`all ${old.length} old addresses reach a working page`);

// 4. SEO basics on the home page
console.log("\nSearch and sharing");
const home = await (await get("/")).text();
const title = home.match(/<title>([^<]*)<\/title>/)?.[1];
title?.includes("Property Management Software") ? ok(`title: ${title}`) : fail(`home title is "${title}"`);
const og = home.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
if (!og) fail("no og:image on the home page");
else {
  ok(`og:image ${og}`);
  if (!og.startsWith(base) && !base.includes("localhost")) console.log(`  note  preview images point to ${new URL(og).origin}; they work once that domain serves this site`);
  const img = await fetch(og.replace(new URL(og).origin, base));
  img.ok && img.headers.get("content-type")?.includes("image") ? ok("preview image loads") : fail(`preview image → ${img.status}`);
}
const blocks = [...home.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
let types = [];
for (const b of blocks) {
  try { const d = JSON.parse(b[1]); types.push(...[d].flat().map((x) => x["@type"])); } catch { fail("a JSON-LD block does not parse"); }
}
types.includes("ProfessionalService") ? ok(`structured data: ${[...new Set(types)].join(", ")}`) : fail("no organization structured data on the home page");
const robots = await (await get("/robots.txt")).text();
/Sitemap:\s*https:\/\/payserve\.co\.ke\/sitemap\.xml/i.test(robots) ? ok("robots.txt points to the sitemap") : fail("robots.txt has no sitemap line");
const idx = await get("/search-index.json");
idx.ok ? ok(`site search index: ${(await idx.json()).length} entries`) : fail(`search index → ${idx.status}`);

console.log(failures ? `\n${failures} problem(s) found.` : "\nEverything passed.");
process.exit(failures ? 1 : 0);

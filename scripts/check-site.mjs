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
    if (![301, 308].includes(r.status)) return { status: r.status, url, hops };
    url = new URL(r.headers.get("location"), url).toString();
  }
  return { status: "too many redirects", url, hops: 5 };
}

console.log(`Checking ${base}\n`);

// 1. Sitemap pages
console.log("Sitemap pages");
const sitemap = await (await get("/sitemap.xml")).text();
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const production = "https://payserve.co.ke";
const preview = new URL(base).hostname !== "payserve.co.ke";
if ([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].some((m) => new URL(m[1]).origin !== production)) fail("sitemap contains non-production origins");
if (paths.length < 50) fail(`sitemap has only ${paths.length} pages`);
const titles = new Set();
let bad = 0;
for (const p of paths) {
  const r = await get(p);
  if (r.status !== 200) { bad++; fail(`${p} → ${r.status}`); continue; }
  const html = await r.text();
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  if (!title || titles.has(title)) fail(`${p} has a missing or duplicate title`);
  titles.add(title);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!canonical || new URL(canonical).href !== new URL(p, production).href) fail(`${p} canonical: ${canonical}`);
  if ((html.match(/<h1[ >]/g) ?? []).length !== 1) fail(`${p} needs one rendered H1`);
  if (!html.includes('<meta name="description"')) fail(`${p} missing description`);
  if (preview !== /noindex/i.test(r.headers.get("x-robots-tag") ?? "")) fail(`${p} has the wrong indexing header for this host`);
}
if (!bad) ok(`all ${paths.length} pages return 200`);

// 2. Made-up addresses must be real 404s (not "soft 404s")
console.log("\nUnknown addresses");
for (const p of ["/blog/no-such-post", "/stories/no-such-story", "/real-estate/no-such-type", "/for/no-such-role", "/no-such-page"]) {
  const r = await get(p);
  if (r.status === 404) ok(`${p} → 404`);
  else fail(`${p} → ${r.status} (expected 404)`);
}

// 3. Old payserve.co.ke addresses (from redirects.ts) end on a working page
console.log("\nOld addresses");
const inventory = readFileSync(new URL("../docs/legacy-urls.csv", import.meta.url), "utf8").trim().split("\n").slice(1);
const redirectMap = readFileSync(new URL("../redirects.ts", import.meta.url), "utf8");
const extraRoutes = [...redirectMap.matchAll(/^\s*"(\/[^"]+)": "([^"]+)"/gm)].map(([, path, target]) => `${path}/,${target}`);
extraRoutes.push("/feed/,/blog", "/category/news/page/2/,/blog", "/sitemap_index.xml,/sitemap.xml", "/post-sitemap.xml,/sitemap.xml");
for (const line of new Set([...inventory, ...extraRoutes])) {
  const [source, destination] = line.split(",");
  const r = await finalStatus(source);
  if (r.status !== 200 || r.url !== new URL(destination, base).href) fail(`${source} → ${r.status} at ${r.url}, expected ${destination}`);
}
console.log(`  Checked ${inventory.length} legacy sitemap URLs against their intended destinations`);

// 4. SEO basics on the home page
console.log("\nSearch and sharing");
const home = await (await get("/")).text();
const title = home.match(/<title>([^<]*)<\/title>/)?.[1];
if (title?.includes("Property Management Software")) ok(`title: ${title}`);
else fail(`home title is "${title}"`);
const og = home.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
if (!og) fail("no og:image on the home page");
else {
  ok(`og:image ${og}`);
  if (!og.startsWith(base) && !base.includes("localhost")) console.log(`  note  preview images point to ${new URL(og).origin}; they work once that domain serves this site`);
  const img = await fetch(og.replace(new URL(og).origin, base));
  if (img.ok && img.headers.get("content-type")?.includes("image")) ok("preview image loads");
  else fail(`preview image → ${img.status}`);
}
const blocks = [...home.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
let types = [];
for (const b of blocks) {
  try { const d = JSON.parse(b[1]); types.push(...[d].flat().map((x) => x["@type"])); } catch { fail("a JSON-LD block does not parse"); }
}
if (types.includes("ProfessionalService")) ok(`structured data: ${[...new Set(types)].join(", ")}`);
else fail("no organization structured data on the home page");
const robots = await (await get("/robots.txt")).text();
if (/Sitemap:\s*https:\/\/payserve\.co\.ke\/sitemap\.xml/i.test(robots)) ok("robots.txt points to the sitemap");
else fail("robots.txt has no sitemap line");
const idx = await get("/search-index.json");
if (idx.ok) ok(`site search index: ${(await idx.json()).length} entries`);
else fail(`search index → ${idx.status}`);

console.log(failures ? `\n${failures} problem(s) found.` : "\nEverything passed.");
process.exit(failures ? 1 : 0);

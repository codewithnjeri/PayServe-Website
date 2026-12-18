import { readdirSync } from "node:fs";
import type { NextConfig } from "next";
import { legacyRedirects } from "./redirects";

// Fixed pages that sit next to a [slug] page (e.g. /real-estate/maintenance next to /real-estate/[type]).
// src/proxy.ts reads this list so it never sends a 404 for them.
// Read when the server starts: after adding a folder, restart `next dev` or it will 404 there.
const staticChildRoutes = Object.fromEntries(
  ["blog", "stories", "for", "real-estate"].map((dir) => [
    dir,
    readdirSync(`src/app/${dir}`, { withFileTypes: true })
      .filter((e) => e.isDirectory() && !/^[[(_@]/.test(e.name))
      .map((e) => e.name),
  ]),
);

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  env: { STATIC_CHILD_ROUTES: JSON.stringify(staticChildRoutes) },
  async headers() {
    return [{ source: "/:path*", missing: [{ type: "host", value: "payserve\\.co\\.ke" }], headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }] }];
  },
  // Old payserve.co.ke addresses → new pages (see redirects.ts).
  async redirects() {
    return legacyRedirects;
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

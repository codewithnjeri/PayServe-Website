import type { NextConfig } from "next";
import { legacyRedirects } from "./redirects";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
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

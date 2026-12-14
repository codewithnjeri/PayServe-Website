import { buildSearchIndex } from "@/lib/search-index";

// Prerendered at build time (no request data is read), then served as a static file.
export async function GET() {
  return Response.json(buildSearchIndex());
}

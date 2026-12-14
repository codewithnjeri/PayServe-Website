import { ogContentType, ogImage, ogSize } from "@/lib/og";

// Used by every page that has no preview image of its own.
export const alt = "PayServe: property management software and smart metering for Kenya";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ title: "Property management software and smart metering for Kenya" });
}

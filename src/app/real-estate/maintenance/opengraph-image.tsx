import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Maintenance and Incidents";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Real Estate", title: "Maintenance and Incidents" });
}

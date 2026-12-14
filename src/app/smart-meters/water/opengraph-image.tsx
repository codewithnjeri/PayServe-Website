import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Smart Water Meters";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Smart Meters", title: "Smart Water Meters" });
}

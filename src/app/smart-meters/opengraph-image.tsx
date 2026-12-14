import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Smart Meters";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "PayServe", title: "Smart Meters" });
}

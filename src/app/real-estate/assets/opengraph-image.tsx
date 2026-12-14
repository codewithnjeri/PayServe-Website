import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Assets and Spare Parts";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Real Estate", title: "Assets and Spare Parts" });
}

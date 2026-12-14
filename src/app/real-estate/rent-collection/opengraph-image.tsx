import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Rent Collection";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Real Estate", title: "Rent Collection" });
}

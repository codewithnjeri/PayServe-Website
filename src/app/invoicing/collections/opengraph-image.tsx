import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Payments and Collections";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Invoicing", title: "Payments and Collections" });
}

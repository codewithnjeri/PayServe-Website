import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Expenses and Procurement";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Real Estate", title: "Expenses and Procurement" });
}

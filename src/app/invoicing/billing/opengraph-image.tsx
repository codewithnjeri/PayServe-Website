import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Invoicing and Billing";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Invoicing", title: "Invoicing and Billing" });
}

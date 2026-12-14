import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Owner and Trust Accounting";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Real Estate", title: "Owner and Trust Accounting" });
}

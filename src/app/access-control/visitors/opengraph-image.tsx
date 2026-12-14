import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Visitor Management";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Access Control", title: "Visitor Management" });
}

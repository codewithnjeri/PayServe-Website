import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Parking Management";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Access Control", title: "Parking Management" });
}

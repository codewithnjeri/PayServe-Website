import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Book a Demo";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "PayServe", title: "Book a Demo" });
}

import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "PayServe for Real Estate";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "PayServe", title: "PayServe for Real Estate" });
}

import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Media Coverage";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "PayServe", title: "Media Coverage" });
}

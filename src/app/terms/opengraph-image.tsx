import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Terms of service";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "PayServe", title: "Terms of service" });
}

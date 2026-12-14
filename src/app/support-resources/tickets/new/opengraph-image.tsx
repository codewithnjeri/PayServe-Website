import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Raise a support ticket";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "PayServe", title: "Raise a support ticket" });
}

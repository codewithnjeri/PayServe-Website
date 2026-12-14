import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Clients and Projects";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "PayServe", title: "Clients and Projects" });
}

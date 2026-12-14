import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Landlord and Resident Portal";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Real Estate", title: "Landlord and Resident Portal" });
}

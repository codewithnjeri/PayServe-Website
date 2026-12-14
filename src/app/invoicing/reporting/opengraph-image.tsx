import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Reporting and Accounting Sync";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Invoicing", title: "Reporting and Accounting Sync" });
}

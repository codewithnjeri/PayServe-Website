// Link-preview images (WhatsApp, LinkedIn, X, Facebook): navy card with the PayServe logo and the page title.
// Each route's opengraph-image.tsx calls ogImage(); Next.js builds the PNG once at deploy time.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const logo = readFile(join(process.cwd(), "public/payserve-logo-light.png")).then((b) => `data:image/png;base64,${b.toString("base64")}`);

export async function ogImage({ title, eyebrow }: { title: string; eyebrow?: string }) {
  const size = title.length > 70 ? 54 : title.length > 40 ? 64 : 76;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", background: "linear-gradient(135deg, #001858 0%, #000a2b 100%)", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain <img> only */}
          <img src={await logo} width={281} height={76} alt="" />
          <div style={{ display: "flex", width: 120, height: 10, borderRadius: 5, background: "#f09820" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {eyebrow && <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: "#f09820" }}>{eyebrow}</div>}
          <div style={{ marginTop: 18, fontSize: size, fontWeight: 700, lineHeight: 1.12, maxWidth: 1000 }}>{title}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "rgba(255,255,255,0.75)" }}>payserve.co.ke · Property management software and smart metering, Kenya</div>
      </div>
    ),
    ogSize,
  );
}

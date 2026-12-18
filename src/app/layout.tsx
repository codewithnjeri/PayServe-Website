import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { ChatButton, Footer } from "@/components/layout/Footer";
import { OfferBar } from "@/components/interactive";
import { offer } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { organization, website } from "@/lib/structured-data";
import { Analytics } from "@/components/analytics";

export const metadata: Metadata = {
  title: {
    // Matches the old site's title, which Google already ranks for.
    default: "Property Management Software & Smart Metering Kenya | PayServe",
    template: "%s · PayServe",
  },
  description:
    "PayServe connects property billing, smart water and electricity meters, payment collections and revenue assurance for managed real estate in Kenya.",
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION, other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : {} },
  metadataBase: new URL("https://payserve.co.ke"),
  // Link previews: each page also has its own opengraph-image (title on a navy PayServe card).
  openGraph: { siteName: "PayServe", locale: "en_KE", type: "website" },
  twitter: { card: "summary_large_image", site: "@PayServeKE" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="light" className="h-full" suppressHydrationWarning>
      <head>
        {/* Applies the saved theme before first paint, so dark mode never flashes white. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||t==="navy"||t==="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <JsonLd data={[organization, website]} />
        <Analytics />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
          Skip to content
        </a>
        {offer.enabled && <OfferBar headline={offer.headline} detail={offer.detail} endsAt={offer.endsAt} href="/book-demo" />}
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <ChatButton />
      </body>
    </html>
  );
}

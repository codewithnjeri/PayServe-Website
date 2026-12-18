"use client";

import Script from "next/script";
import { useEffect } from "react";
import { track } from "@/lib/track";

// Visitor analytics, off until one of these is set where the site is hosted:
//   NEXT_PUBLIC_PLAUSIBLE_DOMAIN  e.g. "payserve.co.ke"  (Plausible: no cookies, so no consent banner needed)
//   NEXT_PUBLIC_GA_ID             e.g. "G-XXXXXXXXXX"    (Google Analytics 4: sets cookies)
// Both count page views, including moves between pages without a reload.
// Events sent: Demo requested, Search, WhatsApp click, Phone click, Email click.
const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
const gaId = process.env.NEXT_PUBLIC_GA_ID;

export function Analytics() {
  // Clicks on WhatsApp, phone and email links anywhere on the site.
  useEffect(() => {
    if (!plausibleDomain && !gaId) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const page = window.location.pathname;
      if (href.startsWith("https://wa.me/254733902550")) track("WhatsApp click", { page });
      else if (href.startsWith("tel:")) track("Phone click", { page });
      else if (href.startsWith("mailto:")) track("Email click", { page });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (plausibleDomain) {
    return <Script src="https://plausible.io/js/script.js" data-domain={plausibleDomain} strategy="afterInteractive" />;
  }
  if (gaId) {
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`} strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config',${JSON.stringify(gaId)});`}
        </Script>
      </>
    );
  }
  return null;
}

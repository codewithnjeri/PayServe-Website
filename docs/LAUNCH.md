# Launch checklist: moving payserve.co.ke to the new site

Work through this in order on launch day. The automated checks are in `scripts/check-site.mjs`.

## Before launch day

- [ ] **Hosting.** The new host must run the site as a Node.js server (`npm run build` then `npm start`, or Vercel).
      A static export will not work: the WordPress redirects, real 404s (`src/proxy.ts`), demo emails and support tickets all need a server.
- [ ] **Environment variables** on the new host (same names as on Vercel):
  - [ ] `RESEND_API_KEY`: emails demo requests to sales@ and tickets to support@
  - [ ] `DEMO_FROM_EMAIL` and `TICKETS_FROM_EMAIL` (optional): senders on payserve.co.ke, which must be verified in Resend
  - [ ] `DATABASE_URL`: saves support tickets for the support desk
  - [ ] `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` **or** `NEXT_PUBLIC_GA_ID`: visitor analytics (see below). Set before building: `NEXT_PUBLIC_` values are baked in at build time.
- [ ] **Privacy policy.** `/privacy` is still a placeholder. Replace it with PayServe's policy before launch: the site collects names, phone numbers and emails (demo and ticket forms) and, with analytics on, visit data.
- [ ] **Run the checks against the new host's own address** (before the domain moves):
      `npm run check-site -- https://<new-host-address>`
      Everything should pass. Preview images will show a note: they point to payserve.co.ke and only work once the domain moves.
- [ ] **Lower the DNS TTL** for payserve.co.ke to 300 seconds a day ahead, so the switch spreads quickly.

## On launch day

- [ ] Point payserve.co.ke (and www) at the new host. Make sure `www.payserve.co.ke` redirects to `payserve.co.ke`.
- [ ] HTTPS certificate issued for both names.
- [ ] `npm run check-site -- https://payserve.co.ke` passes.
- [ ] Send a real demo request from `/book-demo` and confirm it arrives at sales@payserve.co.ke.
- [ ] Raise a test ticket at `/support-resources/tickets/new` and confirm it reaches support@ and the support desk.
- [ ] Share a page link in WhatsApp and check the preview card appears.

## Google Search Console (same day)

- [ ] Open Search Console and Bing Webmaster Tools for payserve.co.ke (the old site's property, if it exists, keeps its history).
- [ ] Sitemaps → submit `https://payserve.co.ke/sitemap.xml`.
- [ ] URL Inspection → request indexing for the home page, `/real-estate`, `/smart-meters`, `/invoicing` and `/blog`.
- [ ] Test a few pages in the Rich Results Test (https://search.google.com/test/rich-results): FAQ, breadcrumbs, organization.

## The week after

- [ ] Search Console → Pages: watch for "Not found (404)" from old addresses we missed. Add any to `redirects.ts`.
- [ ] Search Console → Performance: rankings for "property management software Kenya" and "smart metering Kenya" should hold.
- [ ] Analytics: demo requests and WhatsApp clicks are coming through.

## Analytics: choosing a provider

The site supports either; set one variable and rebuild.

| | Plausible | Google Analytics 4 |
|---|---|---|
| Variable | `NEXT_PUBLIC_PLAUSIBLE_DOMAIN=payserve.co.ke` | `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX` |
| Cost | Paid (from about $9 a month) | Free |
| Cookies | None, so no consent banner | Yes: under Kenya's Data Protection Act, add a consent banner |
| Events sent | Sales contact started, generate_lead, Search and contact clicks | sales_contact_started, generate_lead, search and contact clicks |

In Plausible, add each event name under Goals so it shows on the dashboard.

## Migration evidence and remaining launch gates

The 18 December 2026 snapshot in [legacy-urls.csv](legacy-urls.csv) maps all 71 unique paths in the five [WordPress sitemaps](https://payserve.co.ke/sitemap_index.xml). It includes 15 articles and the blog index. Before cutover, refresh the snapshot and supplement it with landing pages from Search Console, Bing, analytics and backlink reports. Search Console account data and rankings have yet to be verified.

Run `npm run check-site -- https://<deployment>` against the candidate and again on the production domain after cutover. It checks the sitemap pages, canonicals, host indexing header, H1s, titles, legacy destinations, 404s and sharing image. The apex domain permits indexing. Other hosts serve a noindex header and allow crawlers to read it. Keep the www-to-apex redirect in the host configuration.

Set `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` before building if using HTML tag verification, or retain the existing verified DNS records. Submit the apex sitemap in both webmaster tools when cutover checks pass.

| Commercial intent | Canonical destination |
| --- | --- |
| Property management software, Kenya | /real-estate |
| Smart metering, water meters, electricity meters | /smart-meters, /smart-meters/water, /smart-meters/power |
| Prepaid water and electricity | /prepaid-water-meters, /prepaid-electricity-meters |
| Utility billing and service charge | /utility-billing-software, /service-charge-management |
| Estate management | /real-estate/gated-communities |
| Visitors and vehicle number plate recognition | /access-control/visitors, /access-control/parking |
| Facility maintenance | /real-estate/maintenance |
| Payment reconciliation and rent collection | /payment-reconciliation, /real-estate/rent-collection |
| Uganda property software enquiries | /uganda/property-management-software |
| Revenue assurance and bank integrations | /revenue-assurance, /integrations |

- Run mobile and desktop Lighthouse on the homepage, one meter page and the demo form. Record performance, accessibility, SEO, LCP and CLS. Check field LCP, INP and CLS at the 75th percentile when traffic data is available.
- Inspect Organization/LocalBusiness, WebSite, software, meter Product, Service, case study Article, BlogPosting, breadcrumb and FAQ markup on representative deployed URLs. Compare visible content with the schema. Use the Schema Markup Validator for vocabulary and Rich Results Test for supported Google features.
- Confirm inbox delivery and analytics in a controlled demo, quotation and sales enquiry. The form sends `generate_lead` after the email provider accepts a request. `sales_contact_started` measures form submission, including WhatsApp handoff. Mark the former as a GA4 key event and report it by acquisition channel. Confirm sales qualification and closed business against CRM outcomes.
- Obtain approved project briefs and photos for Tilisi and Laser Properties before adding stories. Verify regional availability before expanding Uganda claims. Current copy invites enquiries and identifies Credit as upcoming.
- Record pre-launch clicks, impressions, queries, landing pages and leads. Review the same pages and queries weekly for the first month alongside 404s and redirect errors.

# Launch checklist: moving payserve.co.ke to the new site

Work through this in order on launch day. The automated checks are in `scripts/check-site.mjs`.

## Before launch day

- [ ] **Hosting.** The new host must run the site as a Node.js server (`npm run build` then `npm start`, or Vercel).
      A static export will not work: the 72 old-address redirects, real 404s (`src/proxy.ts`), demo emails and support tickets all need a server.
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

- [ ] Open Search Console for payserve.co.ke (the old site's property, if it exists, keeps its history).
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
| Events sent | Demo requested, Search, WhatsApp click, Phone click, Email click | Same, as demo_requested, search, whatsapp_click, … |

In Plausible, add each event name under Goals so it shows on the dashboard.

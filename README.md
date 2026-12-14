# PayServe website

The marketing website for [PayServe](https://payserve.co.ke): invoicing, reminders and collections for any business, plus smart meters, access control and property operations for real estate in Kenya.

- **Live preview:** https://payservewebsite.vercel.app
- **Code:** https://github.com/codewithnjeri/PayServe-Website (Bitbucket `payservedevs/payserve_website` is also set up as a remote)

## Tech stack

| | |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack, Cache Components), React 19, TypeScript |
| Styling | Tailwind CSS v4. Colours, fonts and themes are defined in `src/app/globals.css` |
| Fonts | Noto Sans for body text and Noto Serif for headings, self-hosted with `@fontsource` |
| Icons | `lucide-react`. Brand logos are PNGs in `public/logos` |
| Hosting | Vercel, deployed automatically from GitHub |

The site has three colour themes (light, blue and dark), switched with the sun icon in the header and remembered in the browser.

## Getting started

You need Node.js 20.9 or later and npm.

```bash
npm install
npm run dev          # http://localhost:3000, reloads as you edit
```

Other commands:

```bash
npm run lint         # check the code
npm run build        # production build (run this before you push)
npm start            # serve the last build at http://localhost:3000
```

`npm start` serves the last build only, so run `npm run build` after any change.

## Deploying

Vercel watches the GitHub repository:

- **Push or merge to `main`:** the live site updates automatically in about two minutes.
- **Push any other branch:** Vercel builds a private preview link to check before merging.

Usual workflow: create a branch, make the change, run `npm run lint` and `npm run build`, then merge into `main`.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/invoicing` | Invoicing, PayServe OnTime reminders, collections and reporting |
| `/invoicing/industries` | Industries PayServe invoices for (distribution, logistics, security, professional services) |
| `/integrations` | Banks, M-Pesa, accounting and CRM integrations |
| `/real-estate` | PayServe for Real Estate: billing, operations, property types, projects and case study |
| `/real-estate/[type]` | One page per property type, e.g. `/real-estate/gated-communities` (8 types) |
| `/smart-meters` | Smart water and power meters, with the meter models |
| `/access-control` | Gate access control |
| `/access-control/visitors` | Visitor management |
| `/access-control/parking` | Parking management |
| `/stories/[slug]` | Client stories: Altura, Northlands Heights, Sarit Center, Mumwe Gardens |
| `/blog`, `/blog/[slug]` | Blog index and articles |
| `/book-demo` | Book a Demo (`?for=real-estate` pre-selects the property option) |
| `/support-resources/tickets` | Support: raise a ticket or sign in to a portal |
| `/support-resources/tickets/new` | Raise a ticket form (no account needed) |
| `/about`, `/privacy`, `/terms` | Company and legal pages |
| `/api/demo`, `/api/tickets` | Receive demo requests and tickets (they are logged on the server for now) |

## Where to edit things

| To change | Edit |
| --- | --- |
| Menus, footer, contact details, social links, login portals, banks, integrations, projects, FAQs | `src/lib/site.ts` |
| Client stories | `src/content/stories.ts` |
| Property types (the `/real-estate/[type]` pages) | `src/content/property-types.ts` |
| Blog articles and blog cards | `src/content/articles.ts` and `src/content/posts.ts` |
| Header, mega menus and Login menu | `src/components/layout/Header.tsx` |
| Footer and the WhatsApp chat button | `src/components/layout/Footer.tsx` |
| Shared building blocks (buttons, sections, cards, carousels, mock-ups) | `src/components/ui.tsx`, `sections.tsx`, `visuals.tsx` |
| Colours, fonts and themes | `src/app/globals.css` |
| Photos | `public/images` (`projects`, `solutions`, `meters`, `hero`, `blog`) |

A few switches in `src/lib/site.ts`:

- **`offer`:** the special offer bar. It's currently off (`enabled: false`). Set it to `true` and update the headline and `endsAt` date to run a promotion.
- **`loginLinks`:** the Resident, Landlord and Property Manager portals in the Login menu. Their colours are in `src/components/login-tones.ts`.
- **`social`:** the LinkedIn, Facebook, X and Instagram links in the footer.

## How forms work

- **Book a Demo** and **Raise a ticket** open WhatsApp with the details already filled in, addressed to PayServe's number. The visitor just presses send.
- Each form also sends a copy to `/api/demo` or `/api/tickets`, which only logs it on the server for now.

## Before launch

Content to confirm or supply:

- **Northlands meter count:** this site says 1,074 smart water meters, but payserve.co.ke says 1,024. It appears in five places.
- **Contact email:** this site uses `info@payserve.co.ke`, while payserve.co.ke uses `sales@payserve.co.ke`.
- **Hotels & Resorts and Hospitals & Medical Facilities:** the wording needs PayServe to confirm it, and each page needs a photo (`src/content/property-types.ts`).
- **Parking Management:** PayServe's confirmed parking features (`src/app/access-control/parking/page.tsx`).
- **Support page:** the urgent support line and business hours (`site.urgentLine`).
- **Book a Demo:** the referral reward amount and terms, which are hidden for now.
- **Tour video:** a 2-minute product tour video for the home, invoicing and Book a Demo pages.
- **About, Privacy and Terms:** the company story, and the full privacy policy and terms of service.
- **Knowledge base and white papers:** the menu links are hidden until those pages exist.
- **Photos:** a few cards still show a navy placeholder labelled "Photo: …". Send a photo and set its `src` or `photo` to replace it.

Systems still to connect:

- **Demo requests:** send them to the sales inbox or CRM (`src/app/api/demo/route.ts`).
- **Support tickets:** store them in a queue the support team can manage (new, read and solved). The plan is a Neon Postgres database on Vercel, with a password-protected `/support-team` page.
- **Moving to payserve.co.ke:** when this site replaces the current one, forward the old addresses (`/payserve-products/...`, `/solutions/...`, `/project/...` and blog posts) to the new pages, and add a sitemap, `robots.txt` and a social sharing image, so search rankings carry over.

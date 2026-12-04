# AAA Shutter Repair — sample marketing site

Next.js (App Router) sample site for **AAA Shutter Repair**. It is built to rank for repair-intent local searches and to convert Google Ads clicks to phone calls and estimate requests.

This is a **sample**. It is **not yet pointed at the live domain**. The live Duda site remains at [https://www.aaashutterrepair.com/](https://www.aaashutterrepair.com/) until someone deploys this project and updates DNS. Canonical tags already use the `https://www.aaashutterrepair.com` origin so they are ready when the domain is switched.

Do not treat this as a clone of the current Duda layout. Copy is repair-first. Official NAP is **14120 Ventura Blvd C502, Sherman Oaks, CA 91423**, phone **818-392-8584**, email **info@aaashutterrepair.com**. Do not use older listing pins (Wyandotte, other Ventura Blvd variants). There is no fake Google Business Profile embed and no fabricated review stars.

## Local run

```bash
npm install
cp .env.example .env.local   # optional; defaults already match the Ads account
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

`npm run build` must succeed before you deploy.

Node 20+ is expected (the Cloud Agent image used Node 22).

## What this site is for

| Goal | How the site supports it |
| --- | --- |
| Local SEO | Unique indexable routes, one H1 per page, unique title + meta description, `https` canonicals, `sitemap.xml`, `robots.txt`, internal links home → services → cities → quote, breadcrumbs |
| Paid search | Real paths as final URLs (no hashes). Sticky mobile Call + Text bar. Call now / Text us / Get a free estimate CTAs. `generate_lead` on quote submit. `tel:` and `sms:` clicks tracked |
| Trust | Live red chevron logo, real shop photos in the hero and gallery, large tap targets, sticky mobile call bar |

## Pages, keywords, and recommended Ads final URLs

Use these **https** paths as Google Ads final URLs. Do not point campaigns at hash URLs or `http`.

| Campaign / keyword theme | Final URL | H1 |
| --- | --- | --- |
| Branded + “shutter repair near me” / LA head terms | `/` | Shutter repair in Los Angeles |
| Shutter repair, shutter repair near me, wood shutter repair | `/shutter-repair` | Shutter repair |
| Plantation shutter repair, plantation shutters, tilt rods / louvers | `/plantation-shutter-repair` | Plantation shutter repair |
| Blind repair, shade repair | `/blind-and-shade-repair` | Blind and shade repair |
| Motorized shade repair, Somfy shade repair | `/motorized-shade-repair` | Motorized shade repair |
| Van Nuys geo | `/shutter-repair-van-nuys` | Shutter repair in Van Nuys |
| Sherman Oaks geo | `/shutter-repair-sherman-oaks` | Shutter repair in Sherman Oaks |
| Los Angeles geo | `/shutter-repair-los-angeles` | Shutter repair in Los Angeles |
| Pasadena geo | `/shutter-repair-pasadena` | Shutter repair in Pasadena |
| Santa Monica geo | `/shutter-repair-santa-monica` | Shutter repair in Santa Monica |
| Santa Clarita / Valencia geo | `/shutter-repair-santa-clarita` | Shutter repair in Santa Clarita |
| Lead form / sitelink | `/get-a-quote` | Get a free estimate |

Supporting URLs (usually sitelinks or organic only): `/about`, `/partners`, `/reviews`, `/gallery`, `/privacy`. Unknown paths render the branded 404. `/404` exists as a real route for leftover inbound links.

Sitelink ideas: Get a free estimate, Shutter repair, Plantation shutter repair, Blind and shade repair, Motorized / Somfy repair, plus the city that matches the campaign geo. Partner Search can use `/partners` (brands and systems we repair, including Somfy shade repair, with a not-a-dealer note). `/motorized-shade-repair` stays the deep Somfy repair lander. `/plantation-shutter-repair` is its own lander (it no longer redirects to `/shutter-repair`).

Callout extensions and the sticky Call button should use `tel:+18183928584` (display **818-392-8584**). Text buttons use `sms:+18183928584` (same number). Call and Text are the primary CTAs; the quote form is secondary.

## Conversions (Google Ads)

The site loads gtag for **`AW-11547263826`** (remarketing / config; do not remove) unless you override `NEXT_PUBLIC_AW_ID`. After that config it also runs `gtag('config', 'AW-16874362178')` so the quote-form conversion ID is ready.

| Event | When it fires | Ads / GA4 mapping |
| --- | --- | --- |
| `generate_lead` | After Kickserv accepts the quote (customer + estimate job) | GA4-friendly event with `{ currency: 'USD' }` only. Do **not** put `send_to` on this event. |
| `conversion` | Same successful quote submit, fired separately | Google Ads PRIMARY **Quote form submit** (`send_to: AW-16874362178/mjU2CM-2qu8cEMKqqe4-`, count One, value $0). Override with `NEXT_PUBLIC_AW_LEAD_SEND_TO`, or split `NEXT_PUBLIC_AW_LEAD_ID` + `NEXT_PUBLIC_AW_LEAD_LABEL`. |
| `phone_call_click` | Any `tel:` link (header, sticky bar, quote sidebar, CTAs) | Google Ads PRIMARY **Click to call (website)** (`send_to: AW-16874362178/QwBXCJmkn_ocEMKqqe4-`, count One, value $0). Override with `NEXT_PUBLIC_AW_PHONE_SEND_TO`, or `NEXT_PUBLIC_AW_PHONE_LABEL` as a full send_to or label suffix. |
| `text_click` | Any `sms:` link (header, sticky bar, quote sidebar, CTAs) | Google Ads PRIMARY **Click to text (website)** (`send_to: AW-16874362178/Egg1CJykn_ocEMKqqe4-`, count One, value $0). Override with `NEXT_PUBLIC_AW_TEXT_SEND_TO`, or `NEXT_PUBLIC_AW_TEXT_LABEL` as a full send_to or label suffix. |

Do not invent other conversion labels. Phone and text must send to **AW-16874362178** (same conversion account as the form), not the remarketing tag `AW-11547263826`.

The quote form `POST`s to `/api/quote`. The route find-or-creates a Kickserv customer (website source `641638`) on account `c56cad`, then creates a SERVICE ESTIMATE job (`job_type_id` `745511`, `estimate=true`). After Kickserv succeeds, the route fire-and-forgets a POST to the soft-intake webhook (`SOFT_INTAKE_WEBHOOK_URL`) so Quo can SMS for missing fields (address, window). Soft-intake failures are logged only — the customer still sees success. Ads conversion events fire only after Kickserv succeeds. If Kickserv fails, the form shows an error (with optional mailto backup) and does **not** claim success. Copy on the page says follow-up is by **text** to schedule. The quote form does **not** collect a street address.

## Form leads, click log and Kickserv attribution

- `/api/quote` writes a `form` row to the click log after Kickserv accepts the form. It now also carries `kickserv_job` (the job number staff see, for example 315) and `kickserv_job_id` (Kickserv internal id). These two fields are set only on the server. The public `/api/click-log` POST cannot set them.
- The click-log CSV export has three extra columns at the end: `first_seen_ts`, `kickserv_job`, `kickserv_job_id`. Existing columns and order are unchanged.
- The job number comes from the job create response. If Kickserv does not return it there, the route reads the job once. If that also fails, `kickserv_job` is blank and the internal id is used.
- When the form matches an existing Kickserv customer, the Attribution block is appended to that customer's notes (append only, skipped if every line is already there, best effort, never fails the form). New customers and every job still get the block as before.
- A box-side script turns form rows with a click id into an Ads offline import file with no personal data. See `runtime/v2/form_lead_export.py` on the box (not in this repo).

## Analytics and ownership

`components/Analytics.tsx` loads Google Ads **`AW-11547263826`**, configs quote-form conversion account **`AW-16874362178`**, and GA4 **`G-Z405VVNDE8`** (property `AAA Shutter Repair`, stream on `https://www.aaashutterrepair.com`). Override with `NEXT_PUBLIC_AW_ID` / `NEXT_PUBLIC_AW_LEAD_ID` / `NEXT_PUBLIC_GA_MEASUREMENT_ID` if those IDs change.

Search Console ownership on the Next site (leave Duda alone):

- HTML meta: `google-site-verification=BXqZURwP605mm2TKu4z7y5BMi8rVgYvKq5RB9cJywV8` (same token as the live DNS TXT)
- HTML meta: `google-site-verification=tBt86v_ONfyMJKCFZ1kPPC5UVPk99LSHJOI34NZAPPs` (info@ Search Console URL-prefix property)
- HTML file: `/google53928a8ada018672.html`
- DNS TXT on Tailor Brands / GoDaddy — do not delete it. That is the Domain-property path and survives the host change.

After DNS points at Vercel, hit **Verify** in Search Console, then finish the Ryze GSC picker. Quote-form, click-to-call, and click-to-text Ads conversions are wired to `AW-16874362178` (`NEXT_PUBLIC_AW_LEAD_SEND_TO` / `NEXT_PUBLIC_AW_PHONE_SEND_TO` / `NEXT_PUBLIC_AW_TEXT_SEND_TO`).

## SEO implementation notes

- `HomeAndConstructionBusiness` JSON-LD on every page (`telephone`, `url`, `address` with `streetAddress` / `addressLocality` / `addressRegion` / `postalCode` / `addressCountry`, `areaServed`, `serviceType`). No `aggregateRating`.
- `Service` JSON-LD on home, service, and city pages. `FAQPage` where there is a FAQ. `BreadcrumbList` on inner pages.
- Canonicals are absolute `https` URLs from `NEXT_PUBLIC_SITE_URL`.
- `app/sitemap.ts` → `/sitemap.xml`. `app/robots.ts` → `/robots.txt`.
- One H1 per page. Images use `next/image` and descriptive alts. The homepage hero is a shop photo and stays separate from the gallery set. `/gallery`, the homepage job strip, and the body photos on service, city, and about pages use real AAA Shutter Repair job photos (shutters, blinds, and shades). No stock-photo disclaimers on those shots.

## Shop photos

`/public/images/gallery/` holds real AAA Shutter Repair job photos (plantation shutters, blinds, and shades). Captions must say they are real job photos. Do not add generated people frames, stock stand-ins, or “not a client project” / “illustrative only” captions on these shots.

## Design and accessibility

- Mobile-first, sticky **Call now / Text us** bar under the `md` breakpoint.
- Primary CTAs: **Call now** / **Text us**. Secondary: **Get a free estimate**.
- Contrast-first palette mapped from the live Duda site (`#414345` body text, `#bb2029` / `#e51723` brand red, `#f2f2f2` cream, Raleway + Montserrat). Official AAA logo from the live CDN is saved at `/public/aaa-shutter-repair-logo.svg` (fill `#bb2029`). 44–48px tap targets, visible `:focus-visible` rings, labeled form fields, skip link.

## Deploy on Vercel

1. Push this repo (or this branch) to GitHub.
2. In [Vercel](https://vercel.com), **Add New Project** and import the repository. Framework preset: Next.js. Build command: `npm run build`. Output: default `.next`.
3. Environment variables (Production):
   - `NEXT_PUBLIC_SITE_URL=https://www.aaashutterrepair.com` (or the Vercel URL until DNS is ready)
   - `NEXT_PUBLIC_AW_ID=AW-11547263826`
   - `NEXT_PUBLIC_AW_LEAD_SEND_TO=AW-16874362178/mjU2CM-2qu8cEMKqqe4-`
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-Z405VVNDE8` (defaults in code if unset)
   - Optional: `NEXT_PUBLIC_AW_PHONE_SEND_TO` (defaults to `AW-16874362178/QwBXCJmkn_ocEMKqqe4-`)
   - Optional: `NEXT_PUBLIC_AW_TEXT_SEND_TO` (defaults to `AW-16874362178/Egg1CJykn_ocEMKqqe4-`)
   - `KICKSERV_API_TOKEN` (server-only; required for `/api/quote`. Basic auth uses the token as both username and password)
   - Optional: `KICKSERV_ACCOUNT=c56cad` (defaults to `c56cad` if unset)
   - `SOFT_INTAKE_WEBHOOK_URL` (server-only; Cursor automation webhook that wakes soft-intake after a Kickserv quote)
   - `SOFT_INTAKE_WEBHOOK_AUTH` (server-only; full `Bearer …` value from the automation's "Generate auth header")
4. Deploy. Confirm `/sitemap.xml` and `/robots.txt`.
5. When you are ready to replace the live Duda site, point the `aaashutterrepair.com` DNS to Vercel and keep the https canonicals. Until then, this remains a sample.

If you deploy to a Vercel preview URL first, set `NEXT_PUBLIC_SITE_URL` to that preview origin **or** leave production canonicals aimed at the real domain and expect Search Console to see the domain only after cutover.

## Stack

- Next.js App Router, TypeScript, Tailwind CSS v4
- Static generation per city/service page
- Google Ads gtag via `next/script`

## Contact used on the site (do not invent the rest)

- Name: AAA Shutter Repair
- Phone: 818-392-8584
- Email: info@aaashutterrepair.com
- Address: 14120 Ventura Blvd C502, Sherman Oaks, CA 91423
- Area: San Fernando Valley / greater Los Angeles

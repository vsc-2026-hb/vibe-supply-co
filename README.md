# Vibe Smoke & Supply Co.

Vite/React launch site for Vibe Smoke & Supply Co., ready for Vercel.

The public site includes a dedicated customer support page at `/support` with the canonical business address, phone, and email.

## Hemp information

These pages exist only to give the package QR codes somewhere to land. The
owner does not want them findable from the main site, so there is **no index
page and no inbound link anywhere on the storefront**: `/hemp` redirects to the
homepage, unknown `/hemp/…` and `/coa/…` slugs render the homepage, and the
former "Looking for lab results?" link on `/support` was removed. Each product
is reachable only by its exact URL: `/coa/<slug>` embeds the PDF (the QR
target) and links to `/hemp/<slug>`, which holds the product details.
Every record is one entry in `src/hempProducts.jsx` (name, slugs, report facts,
the imported PDF and QR). Add a product by adding an entry there plus its PDF
and QR under `docs/hemp/`; the Vercel rewrites already match any `/hemp/:slug`
and `/coa/:slug`.

Current records: Apple Fritter Hybrid (`apple-fritter-hybrid`, COA 122),
Pineapple Express (`pineapple-express`, sample 396357) and Halle Berry
(`halle-berry`, sample 280075). The two US CBD reports came without label
artwork, so their pages carry report facts only; the "From the supplied label"
storage/warnings sections render only for products with a `label` entry.
Their QR codes were generated with the `qrcode` CLI and encode the production
`/coa/<slug>` URL. These are informational pages with no ordering or
promotional product claims. They are intentionally unlisted: no header/footer
links, absent from `sitemap.xml`, and served with `noindex` (Vercel
`X-Robots-Tag` header plus a client-set robots meta). The only intended access
is the package QR code (→ `/coa/<slug>`). Vercel rewrites support direct visits.
Do not add the paths to `robots.txt`; a `Disallow` line would advertise them.

Sources: `docs/hemp/COA-122/IMG_0715.jpeg` and `IMG_0716.jpeg` (label photos),
the original COA PDF, and `QR/apple-fritter-coa-qr.png`. The photos guide the
sunset color palette; their screen surrounds and conflicting compliance claims
are not reproduced. The detail page explains the discrepancy between the label's
below-0.3% total THC statement and the report's 24.718% total THC. The QR PNG
arrived misnamed `eslint.config.js` and was renamed to `apple-fritter-coa-qr.png`.

## Certificate of Analysis

`/coa/<slug>` embeds the product's certificate and offers a direct Open PDF link.
Vite imports the original PDFs from `docs/hemp/COA-122/` into the build, keeping
one source copy of each. The route has a Vercel rewrite for direct visits.

## Local development

```bash
pnpm install
pnpm dev
```

The regular Vite server renders the site, but the Resend signup endpoint runs as a Vercel function. Use `vercel dev` when testing the signup flow locally.

## Resend and Vercel

The store-updates form saves a Resend contact and emails a notice to the store. The collaboration
form emails the request to the store. The Environment Variables decide which Resend account is used.

To connect a Resend account:

1. Create the account with `vibesupplypg@gmail.com`, or verify a Vibe-owned domain in it.
2. Create a **full-access** API key. A sending-only key cannot save contacts, so signup would fail.
3. Set the variables below on the Vercel project, replacing or deleting any older values.
4. Redeploy, then submit both forms once and confirm the notices arrive.

- `RESEND_API_KEY` — the key (required)
- `RESEND_NOTIFY_EMAIL` — where notices go; defaults to `vibesupplypg@gmail.com`
- `RESEND_FROM_EMAIL` — an address on a verified domain. If unset, mail is sent from
  `onboarding@resend.dev`, which delivers **only to the Resend account owner's email**.
- `RESEND_TOPIC_ID` — optional topic for tracking opt-ins. It must belong to the same account as
  the key, or signup fails.

The API key must stay server-side and must never use a `VITE_` prefix. Verify a Vibe-owned domain
before sending confirmations or broadcasts to subscribers.

## Store directions and footer

The top store-details card is the `#visit` destination. Its compact **Use my location** and
**Get directions** controls use `StoreDirections` in `src/StoreLocatorMap.jsx` and the canonical
address/Place ID in `src/storeLocation.js`. Location is requested only after a click; permission
failure leaves the ordinary directions link available. `src/geolocate.js` adds the visitor's
origin to that link and reports straight-line distance (or driving distance if Maps is available).
The old map/fallback panel is no longer rendered, and Google's map bundle is not loaded by the
homepage. The unused map component remains in source.

Every `MAPS_URL` on the site (visit block, footer, support page) now reads from `src/storeLocation.js`
and carries the Place ID, so Google opens the Business Profile card rather than a plain search.

Live opening status appears below the calendar banner. After it scrolls above the screen,
a compact right-side tab appears just below the sticky banner 350ms after scrolling stops and
slides away as scrolling resumes. It shows only the short opening/closing headline, with the full
message retained in the top status strip and available to screen readers.
Both displays share the same status and refresh each minute and on window focus, using Punta Gorda's
timezone. The tab links back to the top store-details card; reduced-motion settings remove the slide.

The shared footer begins with a contrasting aqua **In the loop** signup band. On mobile the email
field and Subscribe button stay on one compact row. The existing subscription endpoint, honeypot,
loading, error and confirmation behavior are retained. The after-hours phone line is in the footer;
the former standalone hours/after-hours box has been removed.

## Shop announcements

The homepage's **Little Finds** section and Dumpling advent-calendar banner live in
`src/ShopUpdates.jsx`, with styles in `src/shop-updates.css`. The images in
`public/products/` are unchanged web copies of `IMG_2994.jpeg`, `IMG_2995.jpeg`,
and `IMG_2996.jpeg` from `docs/marketing/images/`; the supplied originals remain intact.
The NeeDoh Nice Cream Cone's $6.99 price comes from the display label in IMG_2996.
The two product cards are upright, with large uncropped photos above their copy. At widths up to
600px they form a swipeable, scroll-snapping row with previous/next buttons and keyboard arrow
support. Wider screens show both cards side by side, capped at a combined width of 46rem.

The calendar is marked **Coming soon**, with no invented arrival date or price.
It is a persistent banner below the header and above the main hero headline.
**Meet the little finds** links to the Dumplings and NeeDoh's section. The former
popup and its session-storage/timer behavior have been removed.

The header is half its former height at each breakpoint. Its transparent logo
has no frame and is centered on the boundary between the header and hero, with
half of the logo extending below the header. The footer logo is unchanged.

The hero includes the address, clickable phone and email, and weekly hours from
the shared address and hours sources. Desktop uses the navy starburst; phones
use a compact contact card below a two-line headline.

At widths up to 820px, the layout uses smaller headings, tighter spacing,
compact product cards, and shorter images. The fixed bottom navigation provides
Home, Finds, Visit, and Call with 44px-plus touch targets and active section
feedback. It also appears on Support and Collaborate, linking back to the home
sections. Safe-area padding and bottom page clearance keep content above the
bar. Desktop retains the larger composition and hides the bottom navigation.

The announcement strip above the header rotates every six seconds between
**October Specials • Different Deals Everyday** and the current weekday's deal.
The arrow advances to the other message without navigating or calling the store.
The strip stays fixed to the top throughout the homepage, at 32px tall on mobile
and 48px on desktop. A matching spacer and section-link offsets keep it from
covering the header or anchor destinations.
The day is selected using Punta Gorda's `America/New_York` date, regardless of
the visitor's timezone.
It checks on minute boundaries and when the tab regains focus or visibility,
so an open page updates when the local day changes. It does not rely on cookies.
The rotation is active now and uses the exact text from Amber's weekday mockups:

- GUMMY MONDAY ~ $2.50 OFF TREEHOUSE GUMMIES
- TUCK IT TUESDAY - BOGO ROLL
- WRAP IT WEDNESDAY • BUY 3 GET 5
- COLLAB THURSDAY - SEE DETAILS
- FIRE EM’ UP FRIDAY
- SPOOKTACULAR SATURDAY
- SUNDAY • VIBE DAY ~ $2 OFF VIBE MERCH

Amber clarified that Monday refers to gummy candy, Tuesday to bread, and Wednesday
to buying three Dumplings for a $5 discount. The public banners intentionally
retain the exact teaser wording instead of adding those details. The top strip
hides automatically after October; no extra Friday/Saturday offer is inferred.
Rotation continues automatically after arrow clicks, during hover/focus, and
while Thursday's **SEE DETAILS** panel is open. There are no play/pause controls.
The details remain open for reading until dismissed with Escape or the arrow.
Reduced-motion preferences disable the sliding animation.

The flyer in `IMG_2993.jpeg` specifies **$2 off Vibe merchandise on Sundays in
October, excluding lighters**. The tumbler section retains those terms and lists
October 4, 11, 18, and 25, 2026. It hides the offer after October ends in
America/New_York (checked every minute). No everyday discount has been assumed.

## Checks

```bash
pnpm run lint
pnpm run build
```

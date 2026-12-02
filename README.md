# Andrews Phone Accessories

Build a premium, mobile-first single-page website for "Andrews Phone Accessories", a phone accessories shop in Eldoret, Kenya. Use the attached logo (black circle, gold line-art of headphones, phone and USB cable).

STYLE

- Near-black backdrop with a blue cast, deep royal blue for primary actions, metallic gold for
  headings, prices, badges and card borders. White/warm body text.

- Clean and bold: gold gradient headlines, rounded cards with soft gold borders, smooth fade-ins,
  subtle glows on buttons. WhatsApp actions use the WhatsApp green so chats read instantly.

- Sticky top bar with the logo, store title, a cart icon with a live item count and an
  "Order on WhatsApp" button.

- Real product photography (Unsplash) lives in `public/images/products/` — one card photo plus a
  small thumb per item. Swap the paths in `src/data/products.ts` to change any picture.

SECTIONS (one page, in order)

1. Hero: headline "Quality Phone Accessories in Eldoret", subline with the Shop No. 48 address,
   "Browse Products" + "Chat on WhatsApp" buttons and trust points (Genuine Quality, Affordable
   Prices, Quick Town Delivery).

2. Products: 8 cards with photo, category chip, name, price in Ksh and "+ Add to Order" that turns
   into a +/− quantity selector. Filter tabs: All, Covers & Protection, Chargers & Cables, Audio,
   Power Banks & Holders.

3. WhatsApp cart: slide-out panel with mini photos, quantities, per-item totals, running total in
   Ksh, customer name + Eldoret delivery area fields, and a big "Send Order on WhatsApp" button
   that opens wa.me/254733425404 with a pre-filled message.

4. Moving trust marquee: a scrolling gold strip of store highlights (pauses on hover).

5. Why shop with us: four benefit cards (wide range, fair prices, easy WhatsApp ordering,
   friendly local shop).

6. Visit us: "Eldoret Town, Shop No. 48", opening hours, a live "Open Today / Closed Today" badge
   computed in Africa/Nairobi time, Get Directions + Ask on WhatsApp buttons and a map graphic.

7. FAQs: five short question/answer cards covering ordering, delivery, location and advice.

8. Footer: logo, WhatsApp/call 0733425404, hours, and "Website by Najeeb Digital Hub".

Motion & polish: hero background photo with slow Ken Burns zoom and gold shimmer headline,
scroll-reveal sections, gold scroll-progress bar, header elevation on scroll, card shine sweep,
pulsing WhatsApp float — all disabled under `prefers-reduced-motion`.

EXTRA

- Floating WhatsApp button, smooth load animation, fast and light.

- SEO title "Andrews Phone Accessories | Eldoret", short description, local business structured data with the address and hours.

- Keep products in one data file so they're easy to edit.

- One page, no login or backend. Prices in KES.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/1287445b-359d-49e8-a6e4-122c06866329).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

<div align="center">

# Shelke's Biryani & Tandoor

**Online menu and ordering for Shelke's Biryani & Tandoor, Kiwale, Dehu Road, Pune**

Customers scan a QR code, browse 120 dishes, pick Half or Full, and order for dine-in, takeaway or delivery.
The kitchen sees every order live on a password-protected dashboard.

[![CI](https://github.com/krishnashahane/restaurant-2/actions/workflows/ci.yml/badge.svg)](https://github.com/krishnashahane/restaurant-2/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React 19](https://img.shields.io/badge/React-19-149eca?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fkrishnashahane%2Frestaurant-2&env=DATABASE_URL,ADMIN_PASSWORD_HASH,SESSION_SECRET&envDescription=See%20.env.example&envLink=https%3A%2F%2Fgithub.com%2Fkrishnashahane%2Frestaurant-2%2Fblob%2Fmain%2F.env.example)

<img src="docs/desktop.jpg" alt="Menu page on desktop: dark tandoor-red hero with the restaurant name, then the Biryani section with dish cards" width="820">

<img src="docs/mobile-menu.jpg" alt="Menu on a phone" width="250">&nbsp;&nbsp;
<img src="docs/mobile-cart.jpg" alt="Cart on a phone showing Chicken Tandoori Half and Full as separate lines" width="250">

</div>

---

## Contents

- [The restaurant](#the-restaurant)
- [Features](#features)
- [Menu at a glance](#menu-at-a-glance)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Deploying](#deploying)
- [QR code for tables](#qr-code-for-tables)
- [Editing the menu](#editing-the-menu)
- [Admin password](#admin-password)
- [Project structure](#project-structure)
- [Security](#security)
- [License](#license)

---

## The restaurant

| | |
|---|---|
| **Address** | Shruti Pride, Mumbai Bangalore Bypass Highway, Near Sneh Residency, Kiwale, Dehu Road, Pune |
| **Phone** | +91 99608 80400 |
| **Hours** | 11:00 AM – 11:00 PM, every day |
| **Cuisines** | Biryani · North Indian · Mughlai · Kebab · Chinese · Seafood |

---

## Features

### For customers
- **120 dishes in 14 categories.** Each dish has its price and an FSSAI-style veg / non-veg / egg mark.
- **Half / Full portions** for biryani, tandoori and handi. Each size is a separate cart line with its own price.
- **Search** by dish or category, **Veg** and **Non-veg** filters, and a sticky category bar that follows your scroll.
- **Cart** saved in the browser, so an accidental refresh doesn't lose it.
- Order for **Dine-in** (table number), **Takeaway** or **Delivery** (address), with optional cooking notes.
- **Live order tracking** at `/order/<id>`: Received → Being prepared → Ready → Completed.
- Shows **Open now / Closed** from IST hours, plus one-tap **Call** and **Directions**.
- Pay at the counter or on delivery. No online payment and no customer accounts.

### For the restaurant (`/admin`)
- Every order shows the customer's name, a tap-to-call phone number, table or address, items with Half/Full, notes and the total.
- **Auto-refreshes every 8 seconds** and plays a chime when a new order arrives. The tab title shows the count of new orders.
- One-tap status flow: **New → Preparing → Ready → Completed**, with **Cancel** and **Reopen**.
- Today's orders, revenue and top-selling dishes.
- Search by name, phone, order code or dish. View the last 24 h, 7, 30 or 90 days.
- **QR code generator** for the site's live URL, downloadable as PNG and SVG.

---

## Menu at a glance

| Category | Dishes | Price range |
|---|---:|---|
| Biryani | 13 | ₹110 – ₹410 |
| Veg Soups | 2 | ₹110 – ₹120 |
| Non-Veg Soups | 2 | ₹120 |
| Veg Starters | 14 | ₹190 – ₹340 |
| Non-Veg Starters | 15 | ₹190 – ₹520 |
| Veg Main Course | 23 | ₹120 – ₹330 |
| Non-Veg Main Course | 17 | ₹110 – ₹1,080 |
| Breads | 10 | ₹20 – ₹120 |
| Rice | 8 | ₹110 – ₹180 |
| Fried Rice | 7 | ₹180 – ₹280 |
| Noodles | 3 | ₹180 – ₹210 |
| Snacks | 2 | ₹80 – ₹110 |
| Accompaniments | 3 | ₹30 – ₹60 |
| Cold Beverages | 1 | ₹50 |

73 veg · 44 non-veg · 3 egg. Nine dishes come in Half and Full sizes.

---

## Tech stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router), React 19, TypeScript (strict) |
| Styling | Tailwind CSS 4, self-hosted Google fonts (Fraunces + Inter) |
| Database | [Neon](https://neon.tech) serverless Postgres |
| Validation | [Zod](https://zod.dev) |
| Hosting | [Vercel](https://vercel.com) (region `sin1`, Singapore, closest to Pune) |
| CI | GitHub Actions: audit, lint, typecheck, build. Dependabot for updates. |

---

## Getting started

**Prerequisites:** Node.js 20.9 or newer (22 LTS recommended) and a free [Neon](https://neon.tech) Postgres database.

```bash
git clone https://github.com/krishnashahane/restaurant-2.git
cd restaurant-2
npm install
cp .env.example .env.local
```

Fill in `.env.local`:

| Variable | Required | How to get it |
|---|:---:|---|
| `DATABASE_URL` | ✅ | Neon dashboard → *Connection string*. Tables are created automatically on the first request. |
| `ADMIN_PASSWORD_HASH` | ✅ | `npm run hash-password` (prompts for the password and prints the hash) |
| `SESSION_SECRET` | ✅ | `node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"` |
| `NEXT_PUBLIC_SITE_URL` | | Your public URL. Used for SEO metadata, robots.txt and the sitemap. Detected automatically on Vercel. |
| `TRUST_PROXY` | | Set to `1` only when self-hosting behind a reverse proxy that overwrites `X-Forwarded-For` |

Then:

```bash
npm run dev        # http://localhost:3000   (admin: http://localhost:3000/admin)
```

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build (works without env vars) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | Generate route types, then `tsc --noEmit` |
| `npm run hash-password` | Create an `ADMIN_PASSWORD_HASH` value |

---

## Deploying

### Vercel (recommended)

1. Click **Deploy with Vercel** at the top of this page, or import the repo at [vercel.com/new](https://vercel.com/new).
2. Add `DATABASE_URL`, `ADMIN_PASSWORD_HASH` and `SESSION_SECRET` as environment variables.
3. Deploy. The site's URL is picked up automatically for metadata and the sitemap.

With the Vercel CLI:

```bash
vercel link
vercel env add DATABASE_URL production
vercel env add ADMIN_PASSWORD_HASH production
vercel env add SESSION_SECRET production
vercel deploy --prod
```

### Self-hosting

```bash
npm ci && npm run build
NODE_ENV=production PORT=3000 npm start
```

Serve it over **HTTPS**, because the admin cookie is `Secure`. If you run it behind nginx or Caddy, set `TRUST_PROXY=1` so rate limits see real client IPs.

---

## QR code for tables

Open **`/admin` → QR code**. The QR code is generated for whatever URL you opened the dashboard on, so it always points at the live site. Download the **PNG** for WhatsApp or Instagram and the **SVG** for print shops.

Print it at least **3 × 3 cm** and keep the white border.

---

## Editing the menu

The whole menu lives in [`src/data/menu.json`](src/data/menu.json). Edit it, commit, and redeploy.

```jsonc
{
  "id": "chicken-tandoori",          // unique, URL-safe; used in carts and orders
  "category": "Non-Veg Starters",    // must match an entry in "categories"
  "name": "Chicken Tandoori",
  "price": 270,                      // lowest price (₹, whole rupees)
  "description": "",
  "image": "/menu/chicken-tandoori.webp", // or null for a text tile
  "diet": "non-veg",                 // "veg" | "non-veg" | "egg"
  "variants": [                      // optional: Half / Full etc.
    { "id": "half", "name": "Half", "price": 270 },
    { "id": "full", "name": "Full", "price": 520 }
  ]
}
```

- **Prices are enforced on the server.** Changing `menu.json` changes what customers are charged. Nothing on the client can override it.
- **Categories** appear in the order of the `categories` array.
- **Restaurant details** are in the `info` block: name, address, phone numbers, `hours` text, and `openHour`/`closeHour` (IST, 24 h) for the Open/Closed badge.
- **Photos** go in `public/menu/` as square WebP files of about 640 × 640 px.

---

## Admin password

```bash
npm run hash-password                              # copy the printed hash
vercel env rm  ADMIN_PASSWORD_HASH production
vercel env add ADMIN_PASSWORD_HASH production      # paste it
vercel deploy --prod
```

Changing the password **signs out every existing admin session** automatically.

---

## Project structure

```
src/
├── app/
│   ├── page.tsx                 # Menu + ordering
│   ├── order/[id]/page.tsx      # Live order tracking
│   ├── admin/page.tsx           # Login or dashboard
│   ├── api/orders/              # POST create order · GET order status
│   ├── api/admin/               # login · logout · list orders · update status
│   ├── layout.tsx               # Fonts, SEO metadata
│   ├── robots.ts · sitemap.ts
│   └── globals.css              # Theme tokens, veg / non-veg / egg marks
├── components/
│   ├── Menu.tsx                 # Menu, filters, cart sheet, checkout
│   ├── OrderStatus.tsx          # Customer tracking page
│   ├── AdminDashboard.tsx       # Orders board, stats, QR generator
│   └── AdminLogin.tsx
├── data/menu.json               # ← the menu
├── lib/
│   ├── menu.ts · menu-utils.ts  # Menu types, variant pricing
│   ├── schemas.ts               # Zod order validation
│   ├── auth.ts                  # scrypt + signed session cookies
│   ├── db.ts                    # Neon client, schema, rate limiting
│   ├── http.ts                  # Origin check, body cap, client IP, error wrapper
│   └── site.ts                  # Public site URL
└── proxy.ts                     # Content-Security-Policy with per-request nonce
public/menu/                     # Dish photos (WebP)
scripts/hash-password.mjs
```

---

## Security

The admin login uses a scrypt hash and signed `__Host-` cookies. The app also has strict CSRF origin checks, rate limiting stored in Postgres, a nonce-based CSP, prices computed on the server (variants included) and parameterised SQL only. `npm audit` reports 0 vulnerabilities.

Details and operational advice are in [`SECURITY.md`](SECURITY.md). Please report vulnerabilities privately, as described there.

---

## License

Code is released under the [MIT License](LICENSE).

The restaurant's name, menu, prices and dish photos belong to Shelke's Biryani & Tandoor. They were taken from the restaurant's public Zomato listing and are **not** covered by the MIT license. If you reuse this project for another restaurant, replace `src/data/menu.json` and `public/menu/` with your own content.

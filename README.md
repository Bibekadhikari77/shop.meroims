# MeroIMS Shop

Online storefront for MeroIMS POS and office hardware: monitors, barcode scanners, cameras, printers, speakers and sticker printers. It sells the same products, at the same prices, as the [MeroIMS shop](https://app.meroims.com/shop/meroims-shop).

Built with Next.js (App Router), React and TypeScript. Styling is plain global CSS, with no UI framework.

## Features

- **Category browsing.** The home page shows one card per category. Each card opens a category page with sorting and an in-stock filter.
- **Product pages** with photos, prices excluding VAT, SKUs, related products and quantity selection.
- **Bag.** A slide-out cart that is saved in the browser (`localStorage`).
- **Checkout** with contact, delivery and payment steps (cash on delivery or bank transfer). Totals include 13% VAT, and the form checks the Nepali mobile number.
- **Flash Sale.** The Flash Sale section, countdown and header links appear automatically once any product is given a sale price.
- **Search** by product name, SKU or category.
- **Responsive layouts** for three screen sizes: desktop (≥1200px), tablet (810–1199px) and mobile (<810px).

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Project structure

```
app/                 Routes: home, category/[slug], product/[slug], search, flash-sale, checkout
components/          UI components (header, footer, product card, category grid, hero, …)
components/cart/     Cart context and slide-out bag
lib/catalog.ts       Store details, categories, products and price helpers
public/products/     Product photos
app/globals.css      Design tokens and all styles
```

## Managing the catalog

All store content lives in [`lib/catalog.ts`](lib/catalog.ts):

- **Store details:** contact phone, email, address, social links and payment methods are in `store`.
- **Categories:** add an entry to `categories`. The home grid shows five per row and wraps automatically.
- **Products:** add an entry to `products` and put its photo in `public/products/`.
- **Flash Sale:** on a product, set the old price as `compareAt`, the sale price as `price`, and `flash: { sold, total }`.

```ts
{ slug: "thermal-receipt-printer-80mm", price: 8500, compareAt: 9500, flash: { sold: 12, total: 40 }, … }
```

## Design

- **Colours:** Deep Pine `#0f3b34` (primary) and Signal Orange `#f0542a` (accent, used for sales), on a neutral `#f3f4f1` surface.
- **Fonts:** Inter for text and Gloria Hallelujah for handwritten accent words.
- **Where to change them:** colour and spacing tokens are at the top of `app/globals.css`.

## Roadmap

- Send checkout orders to the MeroIMS backend. Orders are only confirmed on screen for now.
- Load products from the MeroIMS API instead of the static catalog.
- Connect the newsletter form, and add the customer-care pages (order tracking, warranty, returns).

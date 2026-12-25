# MeroIMS Shop

Online storefront for MeroIMS POS and office hardware: monitors, barcode scanners, cameras, printers, speakers and sticker printers. It sells the same products, at the same prices, as the [MeroIMS shop](https://app.meroims.com/shop/meroims-shop).

Built with Next.js (App Router), React and TypeScript. Styling is plain global CSS, with no UI framework.

## Features

- **Category browsing.** The home page prints the categories on a receipt and shows one card for each, followed by every product with a category filter. Every category opens a category page with sorting and an in-stock filter.
- **Product pages** with photos, prices excluding VAT, SKUs, related products and quantity selection.
- **Cart.** A slide-out cart that is saved in the browser (`localStorage`).
- **Checkout** with contact, delivery and payment steps (cash on delivery). Totals include 13% VAT, and the form checks the Nepali mobile number.
- **Flash Sale.** The Flash Sale section, countdown and header links appear automatically once any product is given a sale price.
- **Search** by product name, SKU or category.
- **Responsive layouts** for three screen sizes: desktop (>1100px), tablet (701–1100px) and mobile (≤700px).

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
components/          UI components (header, footer, product card, receipt hero, …)
components/cart/     Cart context and slide-out cart
lib/catalog.ts       Store details, categories, products and price helpers
public/products/     Product photos
app/globals.css      Design tokens and all styles
```

## Managing the catalog

All store content lives in [`lib/catalog.ts`](lib/catalog.ts):

- **Store details:** contact phone, email, address, social links and payment methods are in `store`.
- **Categories:** add an entry to `categories`. The home grid gives each current category its own tile size; set one for a new category under `.bento__cell--<slug>` in `app/globals.css`.
- **Products:** add an entry to `products` and put its photo in `public/products/`.
- **Flash Sale:** on a product, set the old price as `compareAt`, the sale price as `price`, and `flash: { sold, total }`.

```ts
{ slug: "thermal-receipt-printer-80mm", price: 8500, compareAt: 9500, flash: { sold: 12, total: 40 }, … }
```

## Design

- **Colours:** green `#0a7353` for actions, mint `#e8f5ef` surfaces, and marigold `#ffc145` for the cart count, step numbers and tags, on white.
- **Font:** Poppins, including its Devanagari subset for the रु sign.
- **Where to change them:** colour and spacing tokens are at the top of `app/globals.css`.

## Roadmap

- Send checkout orders to the MeroIMS backend. Orders are only confirmed on screen for now.
- Load products from the MeroIMS API instead of the static catalog.
- Add the customer-care pages (order tracking, warranty, returns).

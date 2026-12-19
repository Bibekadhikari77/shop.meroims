// Store content and catalog.
// Products, prices, SKUs and images were imported from the live meroIMS shop
// (https://app.meroims.com/shop/meroims-shop) on 2026-12-19. Images live in /public/products.

export const store = {
  name: "MeroIMS",
  displayName: "MeroIMS Shop",
  tagline: "POS & office hardware",
  currencyPrefix: "रु",
  vatRate: 0.13,
  sourceUrl: "https://app.meroims.com/shop/meroims-shop",
  about:
    "POS monitors, printers, barcode scanners and cameras for your shop — genuine products with live stock, delivered to your door.",
  contact: {
    address: "Kathmandu, Nepal",
    phone: "9864503139",
    email: "", // add an email to show it in the footer
    hours: "", // e.g. "Sun – Fri, 10:00 – 18:00"
  },
  // Add real profile URLs to show social icons in the footer, e.g. { name: "Facebook", href: "https://facebook.com/..." }
  social: [] as { name: "Facebook" | "Instagram" | "TikTok" | "YouTube"; href: string }[],
  payments: ["Cash on delivery", "Bank transfer"],
};

export const announcements = [
  "Same-day dispatch on orders before 2 pm",
  "Pay on delivery — cash or bank transfer",
  "Genuine products, straight from our own shelves",
  "Call or message 9864503139 any day of the week",
];

export type Category = {
  slug: string;
  name: string;
  short: string;
  blurb: string;
};

export const categories: Category[] = [
  { slug: "monitors", name: "Monitor", short: "Monitor", blurb: "Dual-screen POS monitors and full-HD desktop displays." },
  { slug: "barcode-scanners", name: "Barcode Scanner", short: "Barcode Scanner", blurb: "Handheld and hands-free scanners for faster checkout." },
  { slug: "cameras", name: "Camera", short: "Camera", blurb: "Indoor dome and outdoor weatherproof bullet cameras." },
  { slug: "printers", name: "Printer", short: "Printer", blurb: "Thermal receipt printers and barcode label printers." },
  { slug: "speakers", name: "Speaker", short: "Speaker", blurb: "Desktop and multimedia speakers for shops and offices." },
  { slug: "sticker-printers", name: "Sticker Printer", short: "Sticker Printer", blurb: "Sticker and label makers for tags, packaging and signage." },
];

export type Product = {
  id: string; // product id in meroIMS
  sku: string;
  slug: string;
  name: string;
  category: string;
  price: number; // before VAT
  compareAt?: number; // set to show a discount
  inStock: boolean;
  images: string[];
  fit?: "cover"; // photo fills the tile instead of sitting on the surface
  description?: string;
  badge?: string;
  /** Put a product in the Flash Sale: set compareAt (old price) + price (sale price) + flash. */
  flash?: { sold: number; total: number };
};

export const products: Product[] = [
  { id: "6806bd97-6b4f-4491-a614-25797d58981f", sku: "ITM10141", slug: "barcode-label-printer", name: "Barcode Label Printer", category: "printers", price: 19500, inStock: true, images: ["/products/barcode-label-printer.webp"] },
  { id: "37dfde58-f00e-40ac-b4da-2aaca2ebe093", sku: "ITM10139", slug: "barcode-scanner", name: "Barcode Scanner", category: "barcode-scanners", price: 5200, inStock: true, images: ["/products/barcode-scanner.jpg"], fit: "cover" },
  { id: "47ad683b-4821-4d01-b618-3703388cbb37", sku: "ITM-6N4A1B", slug: "desktop-multimedia-sound-speaker", name: "Desktop Multimedia Sound Speaker", category: "speakers", price: 3200, inStock: true, images: ["/products/desktop-multimedia-sound-speaker.webp"] },
  { id: "235c5476-fd38-4c9b-8157-c39d8a31743c", sku: "ITM10136", slug: "double-screen-pos-monitor", name: "Double Screen POS Monitor", category: "monitors", price: 38000, inStock: true, images: ["/products/double-screen-pos-monitor.webp"] },
  { id: "d9271582-5557-4bf3-ba8f-0ceb2e651925", sku: "ITM-6MSYJ2", slug: "dual-screen-touch-pos-monitor", name: "Dual Screen Touch POS Monitor", category: "monitors", price: 38000, inStock: true, images: ["/products/dual-screen-touch-pos-monitor.webp"] },
  { id: "2a86db0a-3c1d-4280-a954-f9a7e8caf411", sku: "ITM-6MXJO1", slug: "fhd-led-desktop-monitor-24-inch", name: "FHD LED Desktop Monitor (24-inch)", category: "monitors", price: 16500, inStock: true, images: ["/products/fhd-led-desktop-monitor-24-inch.webp"] },
  { id: "ee554ae2-a5a1-4266-ba49-308534b81901", sku: "ITM10137", slug: "hd-cc-camera", name: "HD CC Camera", category: "cameras", price: 4800, inStock: true, images: ["/products/hd-cc-camera.webp"] },
  { id: "ed0f690e-ea42-4717-94bb-3a7660bd1550", sku: "ITM-6N9L4U", slug: "handheld-portable-smart-sticker-label-maker", name: "Handheld Portable Smart Sticker Label Maker", category: "sticker-printers", price: 6800, inStock: true, images: ["/products/handheld-portable-smart-sticker-label-maker.webp"] },
  { id: "35195092-b534-4d2c-8af1-2cb955919aa7", sku: "ITM-6NGCQW", slug: "omnidirectional-desktop-hands-free-barcode-scanner", name: "Omnidirectional Desktop Hands-Free Barcode Scanner", category: "barcode-scanners", price: 8500, inStock: true, images: ["/products/omnidirectional-desktop-hands-free-barcode-scanner.webp"] },
  { id: "6735a829-4a23-47b5-a877-053ee9b58c53", sku: "ITM-6N0CKW", slug: "outdoor-weatherproof-bullet-cc-camera", name: "Outdoor Weatherproof Bullet CC Camera", category: "cameras", price: 3800, inStock: true, images: ["/products/outdoor-weatherproof-bullet-cc-camera.webp"] },
  { id: "d121e2c4-529c-405e-b1bb-76e677542553", sku: "ITM10138", slug: "sound-speaker", name: "Sound Speaker", category: "speakers", price: 3200, inStock: true, images: ["/products/sound-speaker.webp"] },
  { id: "8a850c61-4a16-4912-8872-8d3ae277bf3d", sku: "ITM10140", slug: "sticker-printer", name: "Sticker Printer", category: "sticker-printers", price: 12500, inStock: true, images: ["/products/sticker-printer.webp"] },
  { id: "b0de666f-2f68-44fc-a3b2-5ff52f455000", sku: "ITM10135", slug: "thermal-receipt-printer-80mm", name: "Thermal Receipt Printer 80mm", category: "printers", price: 9500, inStock: true, images: ["/products/thermal-receipt-printer-80mm.webp"] },
];

export const perks = [
  { title: "Fast delivery", text: "Same-day dispatch on orders before 2 pm.", icon: "truck" },
  { title: "Pay on delivery", text: "Cash or bank transfer when your order arrives.", icon: "cash" },
  { title: "Genuine products", text: "Straight from our own shelves.", icon: "shield" },
  { title: "Here to help", text: "Call or message us any day of the week.", icon: "phone" },
] as const;

// ---------- helpers ----------

export const formatPrice = (n: number) =>
  `${store.currencyPrefix} ${n.toLocaleString("en-IN", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

export const discountPercent = (p: Product) =>
  p.compareAt && p.compareAt > p.price ? Math.round((1 - p.price / p.compareAt) * 100) : 0;

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsIn = (slug: string) => products.filter((p) => p.category === slug);
export const flashSaleProducts = () => products.filter((p) => p.flash && p.compareAt);
export const hasFlashSale = () => flashSaleProducts().length > 0;

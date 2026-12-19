import Link from "next/link";
import ProductImage from "./ProductImage";
import { categories, getProduct, hasFlashSale, products } from "@/lib/catalog";

export default function Hero() {
  const tiles = ["dual-screen-touch-pos-monitor", "thermal-receipt-printer-80mm", "hd-cc-camera"]
    .map((s) => getProduct(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="hero">
      <div className="hero__inner">
        <div className="hero__content">
          <p className="eyebrow eyebrow--light">New season</p>
          <h1 className="hero__title">
            Everything you need, <span className="hand">delivered </span>to your door
          </h1>
          <p className="hero__copy">
            Shop the full range with live stock and pay on delivery.
          </p>
          <div className="hero__ctas">
            <Link href={hasFlashSale() ? "/flash-sale" : "/search"} className="pill pill--solid">
              {hasFlashSale() ? "Shop Flash Sale" : "Shop now"}
            </Link>
            <Link href="#categories" className="pill">
              All categories
            </Link>
          </div>
          <ul className="hero__stats">
            <li>
              <strong>Same-day</strong>
              <span>dispatch before 2 pm</span>
            </li>
            <li>
              <strong>Pay later</strong>
              <span>cash or bank transfer</span>
            </li>
            <li>
              <strong>{products.length}</strong>
              <span>items · {categories.length} categories</span>
            </li>
          </ul>
        </div>

        <div className="hero__art" aria-hidden="true">
          {tiles.map((p, i) => (
            <Link key={p.slug} href={`/product/${p.slug}`} tabIndex={-1} className={`hero__tile hero__tile--${"abc"[i]}`}>
              <ProductImage product={p} sizes="(max-width: 1199px) 50vw, 30vw" priority />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

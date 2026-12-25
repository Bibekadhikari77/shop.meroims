import Link from "next/link";
import ProductImage from "./ProductImage";
import { categories, formatPrice, getProduct, products, productsIn, store } from "@/lib/catalog";

// The store's index, printed as a receipt: every line is a category link with its lowest price.
export default function ReceiptHero() {
  const lead = getProduct("double-screen-pos-monitor");

  return (
    <section className="hero wrap">
      <div className="hero__panel">
        <div className="hero__copy">
          <h1>Everything your counter runs on</h1>
          <p>
            Screens, printers, scanners and cameras for shops and offices. In stock in Kathmandu, and you pay when it
            arrives.
          </p>
          <div className="hero__actions">
            <Link href="/search" className="btn">
              Shop all products
            </Link>
            <Link href="#categories" className="btn btn--soft">
              Shop by category
            </Link>
          </div>
        </div>

        {lead && (
          <Link href={`/product/${lead.slug}`} className="hero__photo">
            <span className="hero__photo-img">
              <ProductImage product={lead} sizes="(max-width: 700px) 90vw, 400px" preload />
            </span>
            <span className="hero__photo-name">{lead.name}</span>
            <span className="hero__photo-price">{formatPrice(lead.price)}</span>
          </Link>
        )}

        <div className="printer">
          <div className="printer__slot" aria-hidden="true" />
          <div className="printer__feed">
            <nav className="receipt" aria-label="Shop by category">
              <p className="receipt__store">{store.displayName}</p>
              <p className="receipt__meta">{store.contact.address}</p>
              <ul>
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/category/${c.slug}`}>
                      <span>{c.name}</span>
                      <span>from {formatPrice(Math.min(...productsIn(c.slug).map((p) => p.price)))}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="receipt__sum">
                <span>Products in store</span>
                <strong>{products.length}</strong>
              </p>
              <div className="receipt__bars" aria-hidden="true" />
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}

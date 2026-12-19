import Link from "next/link";
import ProductImage from "./ProductImage";
import { categories, formatPrice, productsIn } from "@/lib/catalog";

// Home page: one card per main category, each showing a single featured product.
// The full product list lives on /category/[slug].
export default function CategoryGrid() {
  return (
    <section className="section" id="categories">
      <div className="section__head">
        <div>
          <p className="eyebrow">Categories</p>
          <h2 className="section__title">
            Shop by <span className="hand">category</span>
          </h2>
          <p className="section__sub">Everything in stock, sorted so you can find it quickly.</p>
        </div>
        <Link href="/search" className="section__all">
          All products →
        </Link>
      </div>

      <div className="catgrid">
        {categories.map((c) => {
          const items = productsIn(c.slug);
          const featured = items.find((p) => p.fit !== "cover") ?? items[0];
          if (!featured) return null;
          const from = Math.min(...items.map((p) => p.price));
          return (
            <Link key={c.slug} href={`/category/${c.slug}`} className="catcard">
              <div className="catcard__art">
                <ProductImage product={featured} sizes="(max-width: 809px) 45vw, (max-width: 1199px) 30vw, 16vw" />
                <span className="catcard__count">
                  {items.length} {items.length === 1 ? "item" : "items"}
                </span>
              </div>
              <div className="catcard__foot">
                <div className="catcard__featured">
                  <h3 className="catcard__title">{c.name}</h3>
                  <span className="catcard__price">
                    {items.length > 1 ? "From " : ""}
                    {formatPrice(from)}
                  </span>
                </div>
                <span className="catcard__cta" aria-hidden="true">
                  →
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

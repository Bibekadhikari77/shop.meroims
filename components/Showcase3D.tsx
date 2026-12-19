import Link from "next/link";
import ProductImage from "./ProductImage";
import { getCategory, products } from "@/lib/catalog";

// Pinned 3D ring of product photos. While the section is scrolled through, ScrollFX sets
// `--p` (0 → 1) on it: the ring stands up from flat, then turns one full revolution.
export default function Showcase3D() {
  const items = products.filter((p) => p.fit !== "cover").slice(0, 10);
  const step = 360 / items.length;

  return (
    <section className="showcase" aria-label="Product showcase">
      <div className="showcase__stage">
        <div className="showcase__copy">
          <p className="eyebrow eyebrow--light">The full range</p>
          <h2 className="showcase__title">
            Built for every <span className="hand">counter</span>
          </h2>
          <p className="showcase__text">Scroll to spin through the range — tap any product to see it.</p>
        </div>

        <div className="showcase__scene" aria-hidden="true">
          <div className="showcase__ring">
            {items.map((p, i) => (
              <Link
                key={p.slug}
                href={`/product/${p.slug}`}
                tabIndex={-1}
                className="showcase__item"
                style={{ "--a": `${i * step}deg` } as React.CSSProperties}
              >
                <span className="showcase__img">
                  <ProductImage product={p} sizes="220px" />
                </span>
                <span className="showcase__label">
                  <strong>{p.name}</strong>
                  <small>{getCategory(p.category)?.name}</small>
                </span>
              </Link>
            ))}
          </div>
          <div className="showcase__floor" />
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import ProductImage from "./ProductImage";
import { categories, productsIn } from "@/lib/catalog";

export default function CategoryBento() {
  return (
    <section className="section wrap" id="categories">
      <div className="section__head">
        <h2>Shop by category</h2>
        <Link href="/search" className="textlink">
          See all products
        </Link>
      </div>
      <div className="bento">
        {categories.map((c) => {
          const items = productsIn(c.slug);
          const photo = items.find((p) => p.fit !== "cover") ?? items[0];
          if (!photo) return null;
          return (
            <Link key={c.slug} href={`/category/${c.slug}`} className={`bento__cell bento__cell--${c.slug}`}>
              <span className="bento__text">
                <h3>{c.name}</h3>
                <span className="bento__blurb">{c.blurb}</span>
              </span>
              <span className="bento__img">
                <ProductImage product={photo} sizes="(max-width: 700px) 90vw, 600px" />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

import Link from "next/link";
import AddToCart from "./AddToCart";
import ProductImage from "./ProductImage";
import { discountPercent, formatPrice, getCategory, type Product } from "@/lib/catalog";

export default function ProductCard({ product, showFlash }: { product: Product; showFlash?: boolean }) {
  const off = discountPercent(product);
  const soldPct = product.flash ? Math.round((product.flash.sold / product.flash.total) * 100) : 0;

  return (
    <article className="card">
      <div className="card__media">
        <div className="card__tags">
          {off > 0 && <span className="card__tag card__tag--sale">-{off}%</span>}
          {product.badge && <span className="card__tag">{product.badge}</span>}
          {!product.inStock && <span className="card__tag">Out of stock</span>}
        </div>
        <ProductImage product={product} sizes="(max-width: 809px) 50vw, (max-width: 1199px) 50vw, 25vw" className="card__img" />
        <div className="card__quick">
          <AddToCart slug={product.slug} className="btn btn--dark btn--sm" label="Add to bag" disabled={!product.inStock} />
        </div>
      </div>
      <div className="card__info">
        <p className="card__brand">{getCategory(product.category)?.short}</p>
        <Link href={`/product/${product.slug}`} className="card__name">
          {product.name}
        </Link>
        <div className="card__price">
          <strong>{formatPrice(product.price)}</strong>
          {product.compareAt && <s>{formatPrice(product.compareAt)}</s>}
        </div>
        {showFlash && product.flash ? (
          <div className="card__stock">
            <div className="bar bar--sale">
              <span style={{ width: `${soldPct}%` }} />
            </div>
            <p>
              <strong>{product.flash.sold}</strong> sold · only {product.flash.total - product.flash.sold} left
            </p>
          </div>
        ) : (
          <p className="card__note">{product.inStock ? "In stock · Free delivery" : "Out of stock"}</p>
        )}
      </div>
    </article>
  );
}

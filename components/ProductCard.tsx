import Link from "next/link";
import AddToCart from "./AddToCart";
import ProductImage from "./ProductImage";
import { discountPercent, formatPrice, getCategory, type Product } from "@/lib/catalog";

export default function ProductCard({ product, showFlash }: { product: Product; showFlash?: boolean }) {
  const off = discountPercent(product);
  const { flash } = product;

  return (
    <article className="card">
      <div className="card__img">
        <ProductImage product={product} sizes="(max-width: 700px) 50vw, 300px" />
        {!product.inStock ? (
          <span className="tag tag--out">Out of stock</span>
        ) : (
          (off > 0 || product.badge) && <span className="tag">{off > 0 ? `${off}% off` : product.badge}</span>
        )}
        {/* Revealed on hover or keyboard focus; on touch screens only the cart icon shows, always. */}
        <div className="card__actions">
          {product.inStock && (
            <AddToCart
              slug={product.slug}
              className="btn btn--sm card__add"
              name={product.name}
              label={
                <>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 4h2.2l2.3 11h10l2-8H6M9.5 19.5h.01M16 19.5h.01" />
                  </svg>
                  <span>Add to cart</span>
                </>
              }
            />
          )}
          <Link href={`/product/${product.slug}`} className="card__view" aria-label={`View ${product.name}`} title="View product">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
              <circle cx="12" cy="12" r="2.8" />
            </svg>
          </Link>
        </div>
      </div>
      <p className="card__cat">{getCategory(product.category)?.short}</p>
      <h3>
        <Link href={`/product/${product.slug}`} className="card__link">
          {product.name}
        </Link>
      </h3>
      {showFlash && flash && (
        <p className="card__left">
          {flash.total - flash.sold} of {flash.total} left
        </p>
      )}
      <div className="card__foot">
        <p className="card__price">
          <strong>{formatPrice(product.price)}</strong>
          {product.compareAt && <s>{formatPrice(product.compareAt)}</s>}
        </p>
      </div>
    </article>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ProductImage from "@/components/ProductImage";
import BuyBox from "@/components/BuyBox";
import Countdown from "@/components/Countdown";
import { discountPercent, formatPrice, getCategory, getProduct, products, productsIn, store } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: p.name, description: `${p.name} — ${formatPrice(p.price)}. Free delivery, cash on delivery.` } : {};
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = getCategory(product.category)!;
  const off = discountPercent(product);
  const related = productsIn(product.category).filter((p) => p.slug !== slug);
  const more = products.filter((p) => p.category !== product.category).slice(0, 4 - Math.min(related.length, 4));
  const suggestions = [...related, ...more].slice(0, 4);
  const vat = Math.round(product.price * store.vatRate);

  return (
    <>
      <section className="pdp">
        <div className="pdp__gallery">
          <div className="pdp__main">
            <div className="card__tags">
              {off > 0 && <span className="card__tag card__tag--sale">-{off}%</span>}
              {product.badge && <span className="card__tag">{product.badge}</span>}
            </div>
            <ProductImage product={product} sizes="(max-width: 1199px) 100vw, 55vw" priority />
          </div>
          {product.images.length > 1 && (
            <div className="pdp__thumbs">
              {product.images.map((_, i) => (
                <div key={i} className="pdp__thumb">
                  <ProductImage product={product} index={i} sizes="200px" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="pdp__info">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href={`/category/${category.slug}`}>{category.name}</Link>
          </nav>
          <p className="card__brand">{category.name}</p>
          <h1 className="pdp__title">{product.name}</h1>

          <div className="pdp__price">
            <strong>{formatPrice(product.price)}</strong>
            {product.compareAt && (
              <>
                <s>{formatPrice(product.compareAt)}</s>
                <span className="card__tag card__tag--sale">Save {formatPrice(product.compareAt - product.price)}</span>
              </>
            )}
          </div>
          <p className="pdp__vat">
            + 13% VAT ({formatPrice(vat)}) at checkout · <strong>{formatPrice(product.price + vat)}</strong> incl. VAT
          </p>

          {product.flash && (
            <div className="pdp__flash">
              <div>
                <p className="eyebrow eyebrow--sale">
                  <span className="pulse" aria-hidden="true" /> Flash Sale
                </p>
                <p className="muted">
                  {product.flash.sold} sold · only {product.flash.total - product.flash.sold} left at this price
                </p>
              </div>
              <Countdown />
            </div>
          )}

          {product.description && <p className="pdp__desc">{product.description}</p>}

          <p className={`pdp__stock${product.inStock ? "" : " is-low"}`}>
            <span className="dot" />
            {product.inStock ? "In stock" : "Out of stock"}
          </p>

          <BuyBox slug={product.slug} disabled={!product.inStock} />

          <ul className="pdp__assure">
            <li>✓ Free delivery</li>
            <li>✓ Pay cash on delivery — or by bank transfer</li>
            <li>
              ✓ Questions? Call <a href={`tel:${store.contact.phone}`}>{store.contact.phone}</a>
            </li>
          </ul>
          <p className="pdp__sku">SKU {product.sku}</p>
        </div>
      </section>

      {suggestions.length > 0 && (
        <section className="section">
          <div className="section__head">
            <div>
              <p className="eyebrow">{related.length ? `More in ${category.name}` : "Keep shopping"}</p>
              <h2 className="section__title">
                You may <span className="hand">also</span> like
              </h2>
            </div>
            <Link href={`/category/${category.slug}`} className="section__all">
              View all →
            </Link>
          </div>
          <div className="grid">
            {suggestions.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

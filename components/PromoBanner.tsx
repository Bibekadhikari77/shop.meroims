import Link from "next/link";
import ProductImage from "./ProductImage";
import { getProduct } from "@/lib/catalog";

type Props = {
  eyebrow: string;
  hand: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  theme: "dark" | "sand";
  products: string[];
};

export default function PromoBanner({ eyebrow, hand, title, text, cta, href, theme, products }: Props) {
  const items = products.map((s) => getProduct(s)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  return (
    <section className={`promo promo--${theme}`}>
      <div className="promo__copy">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="promo__title">
          <span className="hand">{hand}</span> {title}
        </h2>
        <p className="promo__text">{text}</p>
        <Link href={href} className={`pill${theme === "sand" ? " pill--ink" : ""}`}>
          {cta}
        </Link>
      </div>
      <div className="promo__art">
        {items.map((p, i) => (
          <Link key={p.slug} href={`/product/${p.slug}`} className={`promo__tile promo__tile--${i}`} aria-label={p.name}>
            <ProductImage product={p} sizes="(max-width: 1199px) 50vw, 25vw" />
          </Link>
        ))}
      </div>
    </section>
  );
}

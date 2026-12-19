import Link from "next/link";
import Countdown from "./Countdown";
import ProductCard from "./ProductCard";
import { flashSaleProducts } from "@/lib/catalog";

// Renders only when at least one product is marked for the Flash Sale in lib/catalog.ts.
export default function FlashSale() {
  const items = flashSaleProducts();
  if (items.length === 0) return null;
  return (
    <section className="flash" id="flash-sale">
      <div className="flash__head">
        <div className="flash__title-wrap">
          <p className="eyebrow eyebrow--sale">
            <span className="pulse" aria-hidden="true" /> Live now
          </p>
          <h2 className="flash__title">
            Flash <span className="hand">Sale</span>
          </h2>
          <p className="flash__sub">Today-only prices. Limited stock on every item.</p>
        </div>
        <div className="flash__right">
          <p className="flash__ends">Ends in</p>
          <Countdown dark />
          <Link href="/flash-sale" className="pill">
            View all deals
          </Link>
        </div>
      </div>
      <div className="flash__rail">
        {items.map((p) => (
          <div key={p.slug} className="flash__item">
            <ProductCard product={p} showFlash />
          </div>
        ))}
      </div>
    </section>
  );
}

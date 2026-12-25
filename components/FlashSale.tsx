import Link from "next/link";
import Countdown from "./Countdown";
import ProductCard from "./ProductCard";
import { flashSaleProducts } from "@/lib/catalog";

// Renders only when at least one product is marked for the Flash Sale in lib/catalog.ts.
export default function FlashSale() {
  const items = flashSaleProducts();
  if (items.length === 0) return null;
  return (
    <section className="section wrap" id="flash-sale">
      <div className="section__head">
        <h2>Flash sale</h2>
        <Countdown />
        <Link href="/flash-sale" className="textlink">
          See all deals
        </Link>
      </div>
      <div className="grid">
        {items.slice(0, 4).map((p) => (
          <ProductCard key={p.slug} product={p} showFlash />
        ))}
      </div>
    </section>
  );
}

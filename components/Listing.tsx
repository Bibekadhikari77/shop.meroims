"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import type { Product } from "@/lib/catalog";

const SORTS = {
  featured: { label: "Featured", fn: () => 0 },
  "price-asc": { label: "Price: low to high", fn: (a: Product, b: Product) => a.price - b.price },
  "price-desc": { label: "Price: high to low", fn: (a: Product, b: Product) => b.price - a.price },
  name: { label: "Name: A–Z", fn: (a: Product, b: Product) => a.name.localeCompare(b.name) },
} as const;

type SortKey = keyof typeof SORTS;

export default function Listing({ products, showFlash }: { products: Product[]; showFlash?: boolean }) {
  const [sort, setSort] = useState<SortKey>("featured");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [onSale, setOnSale] = useState(false);
  const anyOnSale = products.some((p) => p.compareAt);

  const shown = useMemo(
    () =>
      products
        .filter((p) => (inStockOnly ? p.inStock : true))
        .filter((p) => (onSale ? Boolean(p.compareAt) : true))
        .slice()
        .sort(SORTS[sort].fn),
    [products, inStockOnly, onSale, sort],
  );

  return (
    <div className="listing">
      <div className="toolbar">
        <div className="chips" role="group" aria-label="Filters">
          <button type="button" className={`chip${!inStockOnly && !onSale ? " is-on" : ""}`} onClick={() => { setInStockOnly(false); setOnSale(false); }}>
            All
          </button>
          <button type="button" className={`chip${inStockOnly ? " is-on" : ""}`} aria-pressed={inStockOnly} onClick={() => setInStockOnly((v) => !v)}>
            In stock
          </button>
          {anyOnSale && (
            <button type="button" className={`chip chip--sale${onSale ? " is-on" : ""}`} aria-pressed={onSale} onClick={() => setOnSale((v) => !v)}>
              On sale
            </button>
          )}
        </div>
        <label className="sort">
          <span>Sort</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
            {Object.entries(SORTS).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="listing__count">
        {shown.length} {shown.length === 1 ? "product" : "products"}
      </p>
      {shown.length ? (
        <div className="grid">
          {shown.map((p) => (
            <ProductCard key={p.slug} product={p} showFlash={showFlash} />
          ))}
        </div>
      ) : (
        <p className="empty">No products match these filters.</p>
      )}
    </div>
  );
}

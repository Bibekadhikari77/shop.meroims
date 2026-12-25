"use client";

import Link from "next/link";
import { useState } from "react";
import { categories, products, store } from "@/lib/catalog";
import ProductCard from "./ProductCard";

// Every product on the home page, filterable by category without leaving it.
export default function HomeProducts() {
  const [category, setCategory] = useState("all");
  const shown = category === "all" ? products : products.filter((p) => p.category === category);

  return (
    <section className="section wrap" id="products">
      <div className="section__head">
        <h2>Our products</h2>
        <Link href="/search" className="textlink">
          View all products
        </Link>
      </div>
      <div className="chips chips--scroll" role="group" aria-label="Filter products by category">
        {[{ slug: "all", name: "All" }, ...categories].map((c) => (
          <button
            key={c.slug}
            type="button"
            className={`chip${category === c.slug ? " is-on" : ""}`}
            aria-pressed={category === c.slug}
            onClick={() => setCategory(c.slug)}
          >
            {c.name}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {shown.length} products shown
      </p>
      <div className="grid">
        {shown.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
        {category === "all" && (
          <div className="helpcard">
            <h3>Not sure which one fits your shop?</h3>
            <p>Tell us what you sell and we’ll help you pick.</p>
            <a href={`tel:${store.contact.phone}`} className="btn btn--soft">
              Call {store.contact.phone}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Listing from "@/components/Listing";
import { categories, products } from "@/lib/catalog";

export const metadata: Metadata = { title: "Search" };

type Props = { searchParams: Promise<{ q?: string }> };

export default async function SearchPage({ searchParams }: Props) {
  const q = ((await searchParams).q ?? "").trim();
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const results = terms.length
    ? products.filter((p) => {
        const hay = [p.name, p.sku, categories.find((c) => c.slug === p.category)?.name ?? ""].join(" ").toLowerCase();
        return terms.every((t) => hay.includes(t));
      })
    : products;

  return (
    <>
      <section className="page-hero">
        <div>
          <p className="eyebrow">Search</p>
          <h1 className="page-hero__title">{q ? `“${q}”` : "All products"}</h1>
          <form action="/search" className="search search--page" role="search">
            <input name="q" type="search" defaultValue={q} placeholder="Search monitors, printers, scanners…" aria-label="Search products" />
            <button type="submit" className="btn btn--dark btn--sm">
              Search
            </button>
          </form>
        </div>
      </section>
      <section className="section section--tight">
        <Listing key={q} products={results} />
      </section>
    </>
  );
}

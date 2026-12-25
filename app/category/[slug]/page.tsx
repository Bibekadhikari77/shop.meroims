import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductImage from "@/components/ProductImage";
import Listing from "@/components/Listing";
import { categories, getCategory, productsIn } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCategory((await params).slug);
  return c ? { title: c.name, description: c.blurb } : {};
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const items = productsIn(slug);

  return (
    <>
      <section className="page-head wrap">
        <div>
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <span>{category.name}</span>
          </nav>
          <h1 className="page-head__title">{category.name}</h1>
          <p className="page-head__sub">{category.blurb}</p>
        </div>
        {items[0] && (
          <div className="page-head__art">
            <ProductImage product={items.find((p) => p.fit !== "cover") ?? items[0]} sizes="320px" preload />
          </div>
        )}
      </section>
      <section className="section section--tight wrap">
        <Listing products={items} />
      </section>
    </>
  );
}

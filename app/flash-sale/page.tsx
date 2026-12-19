import type { Metadata } from "next";
import Link from "next/link";
import Countdown from "@/components/Countdown";
import Listing from "@/components/Listing";
import { flashSaleProducts } from "@/lib/catalog";

export const metadata: Metadata = { title: "Flash Sale", description: "Today-only prices on POS and office hardware." };

export default function FlashSalePage() {
  return (
    <>
      <section className="page-hero page-hero--dark">
        <div>
          <p className="eyebrow eyebrow--sale">
            <span className="pulse" aria-hidden="true" /> Live now
          </p>
          <h1 className="page-hero__title">
            Flash <span className="hand">Sale</span>
          </h1>
          <p className="page-hero__sub">Today-only prices. Limited stock on every item — once it’s gone, it’s gone.</p>
        </div>
        <div className="page-hero__timer">
          <p className="flash__ends">Ends in</p>
          <Countdown dark />
        </div>
      </section>
      <section className="section section--tight">
        {flashSaleProducts().length ? (
          <Listing products={flashSaleProducts()} showFlash />
        ) : (
          <div className="empty">
            <p>No flash deals running right now — check back soon.</p>
            <Link href="/#categories" className="btn btn--dark">
              Browse all products
            </Link>
          </div>
        )}
      </section>
    </>
  );
}

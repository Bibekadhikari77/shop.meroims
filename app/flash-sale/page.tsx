import type { Metadata } from "next";
import Link from "next/link";
import Countdown from "@/components/Countdown";
import Listing from "@/components/Listing";
import { flashSaleProducts } from "@/lib/catalog";

export const metadata: Metadata = { title: "Flash Sale", description: "Today-only prices on POS and office hardware." };

export default function FlashSalePage() {
  return (
    <>
      <section className="page-head wrap">
        <div>
          <h1 className="page-head__title">
            Flash sale
          </h1>
          <p className="page-head__sub">Today-only prices. Limited stock on every item.</p>
        </div>
        <div className="page-head__timer">
          <p>Ends in</p>
          <Countdown />
        </div>
      </section>
      <section className="section section--tight wrap">
        {flashSaleProducts().length ? (
          <Listing products={flashSaleProducts()} showFlash />
        ) : (
          <div className="empty">
            <p>No flash deals running right now — check back soon.</p>
            <Link href="/#categories" className="btn">
              Browse all products
            </Link>
          </div>
        )}
      </section>
    </>
  );
}

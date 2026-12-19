"use client";

import Link from "next/link";
import { useEffect } from "react";
import DeviceArt from "@/components/DeviceArt";
import ProductImage from "@/components/ProductImage";
import { formatPrice, store } from "@/lib/catalog";
import { useCart } from "./CartContext";

export default function CartDrawer() {
  const { isOpen, close, lines, subtotal, count, setQty, remove } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  const vat = Math.round(subtotal * store.vatRate);

  return (
    <>
      <div className={`cart-backdrop${isOpen ? " is-open" : ""}`} onClick={close} aria-hidden="true" />
      <aside className={`cart${isOpen ? " is-open" : ""}`} aria-label="Shopping bag" aria-hidden={!isOpen} inert={!isOpen}>
        <div className="cart__head">
          <p>{count ? `Your bag [ ${count} ]` : "Your bag is empty"}</p>
          <button type="button" onClick={close}>
            Close
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="cart__empty">
            <DeviceArt kind="thermal" tone="light" accent="#f0542a" className="cart__empty-art" />
            <p>Nothing here yet.</p>
            <Link href="/#categories" className="btn btn--dark" onClick={close}>
              Browse categories
            </Link>
          </div>
        ) : (
          <>
            <div className="cart__progress">
              <p>✓ Free delivery on this order</p>
            </div>
            <ul className="cart__lines">
              {lines.map(({ slug, qty, product }) => (
                <li key={slug} className="cart__line">
                  <Link href={`/product/${slug}`} className="cart__thumb" onClick={close}>
                    <ProductImage product={product} sizes="80px" />
                  </Link>
                  <div className="cart__line-info">
                    <Link href={`/product/${slug}`} className="cart__line-name" onClick={close}>
                      {product.name}
                    </Link>
                    <p className="cart__line-price">{formatPrice(product.price)}</p>
                    <div className="cart__line-actions">
                      <div className="qty">
                        <button type="button" aria-label="Decrease quantity" onClick={() => setQty(slug, qty - 1)}>
                          −
                        </button>
                        <span>{qty}</span>
                        <button type="button" aria-label="Increase quantity" onClick={() => setQty(slug, qty + 1)}>
                          +
                        </button>
                      </div>
                      <button type="button" className="link-btn" onClick={() => remove(slug)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="cart__foot">
              <div className="cart__total">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <p className="muted">
                + 13% VAT ({formatPrice(vat)}) at checkout. Free delivery.
              </p>
              <Link href="/checkout" className="btn btn--dark btn--block" onClick={close}>
                Checkout
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

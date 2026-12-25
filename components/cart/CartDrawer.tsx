"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import ProductImage from "@/components/ProductImage";
import { formatPrice, store } from "@/lib/catalog";
import { useCart } from "./CartContext";

export default function CartDrawer() {
  const { isOpen, close, lines, subtotal, count, setQty, remove } = useCart();

  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      opener?.focus();
    };
  }, [isOpen, close]);

  const vat = Math.round(subtotal * store.vatRate);

  return (
    <>
      <div className={`cart-backdrop${isOpen ? " is-open" : ""}`} onClick={close} aria-hidden="true" />
      <aside className={`cart${isOpen ? " is-open" : ""}`} aria-label="Shopping cart" aria-hidden={!isOpen} inert={!isOpen}>
        <div className="cart__head">
          <p>{count ? `Your cart (${count})` : "Your cart is empty"}</p>
          <button type="button" className="textlink" ref={closeRef} onClick={close}>
            Close
          </button>
        </div>

        <div className="cart__body">
          {lines.length > 0 && (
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
                      <button type="button" className="textlink" onClick={() => remove(slug)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {lines.length === 0 && (
            <div className="cart__empty">
              <p>Add a product and it will show up here.</p>
              <Link href="/search" className="btn" onClick={close}>
                Browse products
              </Link>
            </div>
          )}
        </div>

        {lines.length > 0 && (
          <div className="cart__foot">
            <dl>
              <div>
                <dt>Subtotal</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              <div>
                <dt>VAT (13%)</dt>
                <dd>{formatPrice(vat)}</dd>
              </div>
              <div>
                <dt>Delivery</dt>
                <dd>Free</dd>
              </div>
              <div className="cart__grand">
                <dt>Total</dt>
                <dd>{formatPrice(subtotal + vat)}</dd>
              </div>
            </dl>
            <Link href="/checkout" className="btn btn--block" onClick={close}>
              Checkout
            </Link>
            <p className="cart__help">
              Pay in cash on delivery. Questions?{" "}
              <a href={`https://wa.me/${store.contact.whatsapp}`} target="_blank" rel="noopener noreferrer">
                Ask on WhatsApp
              </a>
            </p>
          </div>
        )}
      </aside>
    </>
  );
}

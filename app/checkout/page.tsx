"use client";

import Link from "next/link";
import { useState } from "react";
import ProductImage from "@/components/ProductImage";
import { useCart } from "@/components/cart/CartContext";
import { formatPrice, store } from "@/lib/catalog";
import { districtsByProvince } from "@/lib/districts";

type Placed = {
  ref: string;
  name: string;
  phone: string;
  address: string;
  payment: string;
  total: number;
  items: number;
};

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="field">
      <span className="field__label">
        {label}
        {required && <i aria-hidden="true">*</i>}
      </span>
      {children}
    </label>
  );
}

const phoneProps = {
  type: "tel",
  inputMode: "numeric",
  placeholder: "98XXXXXXXX",
  pattern: "9[78][0-9]{8}",
  maxLength: 10,
  title: "10-digit mobile number starting with 97 or 98",
} as const;

export default function CheckoutPage() {
  const { lines, subtotal, count, clear, open } = useCart();
  const [placed, setPlaced] = useState<Placed | null>(null);
  const vat = Math.round(subtotal * store.vatRate);
  const total = subtotal + vat;

  if (placed) {
    return (
      <section className="checkout-done">
        <span className="checkout-done__tick" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h1 className="checkout-done__title">
          Thank you, {placed.name.split(" ")[0]}
        </h1>
        <p className="muted">
          We’ll call you on <strong>{placed.phone}</strong> shortly to confirm your order and delivery time.
        </p>
        <dl className="checkout-done__card">
          <div>
            <dt>Order reference</dt>
            <dd>{placed.ref}</dd>
          </div>
          <div>
            <dt>Items</dt>
            <dd>{placed.items}</dd>
          </div>
          <div>
            <dt>Deliver to</dt>
            <dd>{placed.address}</dd>
          </div>
          <div>
            <dt>Payment</dt>
            <dd>{placed.payment}</dd>
          </div>
          <div className="checkout-done__total">
            <dt>Total (incl. VAT)</dt>
            <dd>{formatPrice(placed.total)}</dd>
          </div>
        </dl>
        <Link href="/" className="btn">
          Continue shopping
        </Link>
      </section>
    );
  }

  if (lines.length === 0) {
    return (
      <section className="checkout-done">
        <h1 className="checkout-done__title">Your cart is empty</h1>
        <p className="muted">Add a few products and come back here to place your order.</p>
        <Link href="/search" className="btn">
          Shop all products
        </Link>
      </section>
    );
  }

  return (
    <div className="checkout-page">
      <header className="checkout-head">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <span>Checkout</span>
        </nav>
        <h1 className="checkout-head__title">Checkout</h1>
      </header>

      <form
        className="checkout"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          const get = (k: string) => String(f.get(k) ?? "").trim();
          // TODO: send the order to the meroIMS backend.
          setPlaced({
            ref: `MI-${Date.now().toString(36).slice(-6).toUpperCase()}`,
            name: get("name"),
            phone: `+977 ${get("phone")}`,
            address: [get("address"), get("district")].filter(Boolean).join(", "),
            payment: get("payment"),
            total,
            items: count,
          });
          clear();
          window.scrollTo({ top: 0 });
        }}
      >
        <div className="checkout__form">
          <Field label="Full name" required>
            <input required name="name" autoComplete="name" placeholder="Your name" />
          </Field>
          <Field label="Email">
            <input name="email" type="email" autoComplete="email" placeholder="you@example.com" />
          </Field>
          <Field label="Phone number" required>
            <input required name="phone" autoComplete="tel-national" {...phoneProps} />
          </Field>
          <Field label="Alternate phone">
            <input name="altPhone" autoComplete="off" {...phoneProps} />
          </Field>
          <Field label="City / District" required>
            <select required name="district" defaultValue="">
              <option value="" disabled>
                Choose
              </option>
              {Object.entries(districtsByProvince).map(([province, districts]) => (
                <optgroup key={province} label={province}>
                  {districts.map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </Field>
          <Field label="Address" required>
            <input required name="address" autoComplete="street-address" placeholder="Street or tole" />
          </Field>
          <Field label="Landmark">
            <input name="landmark" placeholder="Nearby place" />
          </Field>
          <Field label="Order note">
            <input name="note" placeholder="Message" />
          </Field>

          <div className="checkout__finish">
            <fieldset className="paychoice" aria-label="Payment method">
              {store.payments.map((m, i) => (
                <label key={m} className="paychoice__opt">
                  <input type="radio" name="payment" value={m} defaultChecked={i === 0} required />
                  <span className="paychoice__dot" aria-hidden="true" />
                  <span>
                    <strong>{m}</strong>
                  </span>
                </label>
              ))}
            </fieldset>
            <button type="submit" className="btn checkout__submit">
              Place order · {formatPrice(total)}
            </button>
          </div>
          <p className="checkout__note">Nothing is charged now. We’ll call your phone number to confirm the order first.</p>
        </div>

        <aside className="checkout__summary">
          <div className="checkout__summary-head">
            <h2>Order summary</h2>
            <button type="button" className="textlink" onClick={open}>
              Edit cart
            </button>
          </div>
          <ul className="checkout__items">
            {lines.map(({ slug, qty, product }) => (
              <li key={slug}>
                <span className="cart__thumb">
                  <ProductImage product={product} sizes="80px" />
                  <em className="cart__badge">{qty}</em>
                </span>
                <span className="checkout__item-name">
                  {product.name}
                  <small>
                    {qty} × {formatPrice(product.price)}
                  </small>
                </span>
                <span className="checkout__item-price">{formatPrice(product.price * qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="totals">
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
              <dd className="checkout__free">Free</dd>
            </div>
            <div className="totals__grand">
              <dt>Total</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>
        </aside>
      </form>
    </div>
  );
}

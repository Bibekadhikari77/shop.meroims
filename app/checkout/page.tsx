"use client";

import Link from "next/link";
import { useState } from "react";
import ProductImage from "@/components/ProductImage";
import { useCart } from "@/components/cart/CartContext";
import { formatPrice, store } from "@/lib/catalog";

const PAYMENT_NOTES: Record<string, string> = {
  "Cash on delivery": "Pay in cash when your order arrives.",
  "Bank transfer": "We’ll share our bank details when we call to confirm.",
};

type Placed = {
  ref: string;
  name: string;
  phone: string;
  address: string;
  payment: string;
  total: number;
  items: number;
};

function Field({
  label,
  optional,
  hint,
  children,
  wide,
}: {
  label: string;
  optional?: boolean;
  hint?: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <label className={`field${wide ? " field--wide" : ""}`}>
      <span className="field__label">
        {label}
        {optional ? <em>Optional</em> : <i aria-hidden="true">*</i>}
      </span>
      {children}
      {hint && <span className="field__hint">{hint}</span>}
    </label>
  );
}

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
        <p className="eyebrow">Order received</p>
        <h1 className="checkout-done__title">
          Thank you, <span className="hand">{placed.name.split(" ")[0]}</span>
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
        <Link href="/" className="btn btn--dark">
          Continue shopping
        </Link>
      </section>
    );
  }

  if (lines.length === 0) {
    return (
      <section className="checkout-done">
        <p className="eyebrow">Checkout</p>
        <h1 className="checkout-done__title">Your bag is empty</h1>
        <p className="muted">Add a few products and come back here to place your order.</p>
        <Link href="/search" className="btn btn--dark">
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
        <p className="muted">Fill in your details — we’ll call you to confirm before anything is dispatched.</p>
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
            address: [get("address"), get("city")].filter(Boolean).join(", "),
            payment: get("payment"),
            total,
            items: count,
          });
          clear();
          window.scrollTo({ top: 0 });
        }}
      >
        <div className="checkout__form">
          <fieldset className="checkout__step">
            <legend>
              <span className="checkout__num">1</span> Contact details
            </legend>
            <div className="fields">
              <Field label="Full name" wide>
                <input required name="name" autoComplete="name" placeholder="e.g. Ram Bahadur Shrestha" />
              </Field>
              <Field label="Mobile number" hint="We’ll call this number to confirm your order.">
                <span className="input-prefix">
                  <span>+977</span>
                  <input
                    required
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    placeholder="98XXXXXXXX"
                    pattern="9[78][0-9]{8}"
                    maxLength={10}
                    title="10-digit mobile number starting with 97 or 98"
                  />
                </span>
              </Field>
              <Field label="Email" optional hint="For your order receipt.">
                <input name="email" type="email" autoComplete="email" placeholder="you@example.com" />
              </Field>
            </div>
          </fieldset>

          <fieldset className="checkout__step">
            <legend>
              <span className="checkout__num">2</span> Delivery address
            </legend>
            <div className="fields">
              <Field label="Street address / Tole" wide>
                <input required name="address" autoComplete="street-address" placeholder="House no., street or tole" />
              </Field>
              <Field label="City">
                <input required name="city" autoComplete="address-level2" placeholder="e.g. Kathmandu" />
              </Field>
              <Field label="Nearby landmark" optional>
                <input name="landmark" placeholder="e.g. opposite Bhatbhateni" />
              </Field>
              <Field label="Business name" optional wide>
                <input name="business" autoComplete="organization" placeholder="Shop, restaurant or office name" />
              </Field>
              <Field label="Delivery note" optional wide>
                <textarea name="note" rows={3} placeholder="Best time to deliver, floor, or anything else we should know" />
              </Field>
            </div>
          </fieldset>

          <fieldset className="checkout__step">
            <legend>
              <span className="checkout__num">3</span> Payment method
            </legend>
            <div className="paychoice">
              {store.payments.map((m, i) => (
                <label key={m} className="paychoice__opt">
                  <input type="radio" name="payment" value={m} defaultChecked={i === 0} required />
                  <span className="paychoice__dot" aria-hidden="true" />
                  <span>
                    <strong>{m}</strong>
                    <small>{PAYMENT_NOTES[m] ?? ""}</small>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <aside className="checkout__summary">
          <div className="checkout__summary-head">
            <h2>Order summary</h2>
            <button type="button" onClick={open}>
              Edit bag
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
          <dl className="checkout__totals">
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
            <div className="checkout__grand">
              <dt>Total</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>
          <button type="submit" className="btn btn--dark btn--block checkout__submit">
            Place order · {formatPrice(total)}
          </button>
          <ul className="checkout__assure">
            <li>✓ Nothing is charged now — we call to confirm first</li>
            <li>✓ Genuine products, straight from our own shelves</li>
            <li>
              ✓ Questions? Call <a href={`tel:${store.contact.phone}`}>{store.contact.phone}</a>
            </li>
          </ul>
        </aside>
      </form>
    </div>
  );
}

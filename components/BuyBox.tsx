"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "./cart/CartContext";

export default function BuyBox({ slug, disabled }: { slug: string; disabled?: boolean }) {
  const [qty, setQty] = useState(1);
  const { add, close } = useCart();
  const router = useRouter();

  return (
    <div className="buybox">
      <div className="qty qty--lg">
        <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>
          −
        </button>
        <span>{qty}</span>
        <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)}>
          +
        </button>
      </div>
      <button type="button" className="btn btn--dark btn--grow" disabled={disabled} onClick={() => add(slug, qty)}>
        {disabled ? "Out of stock" : "Add to bag"}
      </button>
      <button
        type="button"
        className="btn btn--outline btn--grow"
        disabled={disabled}
        onClick={() => {
          add(slug, qty);
          close();
          router.push("/checkout");
        }}
      >
        Buy now
      </button>
    </div>
  );
}

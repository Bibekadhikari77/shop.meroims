"use client";

import { useCart } from "./cart/CartContext";

export default function AddToCart({
  slug,
  qty = 1,
  className = "btn btn--dark",
  label = "Add to bag",
  disabled,
}: {
  slug: string;
  qty?: number;
  className?: string;
  label?: string;
  disabled?: boolean;
}) {
  const { add } = useCart();
  return (
    <button
      type="button"
      className={className}
      disabled={disabled}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        add(slug, qty);
      }}
    >
      {disabled ? "Out of stock" : label}
    </button>
  );
}

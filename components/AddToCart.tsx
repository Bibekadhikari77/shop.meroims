"use client";

import { useCart } from "./cart/CartContext";

export default function AddToCart({
  slug,
  qty = 1,
  className = "btn",
  label = "Add to cart",
  name,
  disabled,
}: {
  slug: string;
  qty?: number;
  className?: string;
  label?: React.ReactNode;
  /** Product name, so repeated "Add" buttons are distinct to screen readers. */
  name?: string;
  disabled?: boolean;
}) {
  const { add } = useCart();
  return (
    <button
      type="button"
      className={className}
      disabled={disabled}
      aria-label={name && !disabled ? `Add ${name} to cart` : undefined}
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

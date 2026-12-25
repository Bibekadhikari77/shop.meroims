"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { categories, hasFlashSale, productsIn, store } from "@/lib/catalog";
import { useCart } from "./cart/CartContext";
import Logo from "./Logo";
import ProductImage from "./ProductImage";

export default function Header() {
  const { count, open } = useCart();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [menuOpen]);

  return (
    <header className="header" ref={ref}>
      <div className="header__bar wrap">
        <Logo />
        <button
          type="button"
          className="header__shop"
          aria-expanded={menuOpen}
          aria-controls="shop-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          Categories
          <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
            <path d="m2.5 4.5 3.5 3.5 3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <form action="/search" className="search" role="search">
          <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
            <circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M13.5 13.5 17 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <input name="q" type="search" placeholder="Search products or SKU" aria-label="Search products" />
        </form>
        {hasFlashSale() && (
          <Link href="/flash-sale" className="header__link">
            Flash sale
          </Link>
        )}
        <a
          href={`https://wa.me/${store.contact.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="header__wa"
          aria-label={`Chat on WhatsApp, ${store.contact.phone}`}
        >
          <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
            <path d="M12 1.5a10.4 10.4 0 0 0-9 15.6L1.5 22.5l5.6-1.4A10.4 10.4 0 1 0 12 1.5Z" fill="#25d366" />
            <path
              d="M8.6 6.6c.3 0 .6.1.8.5l.8 1.9c.1.3 0 .6-.2.8l-.8 1c.8 1.6 2 2.8 3.7 3.6l1-1.1c.2-.3.5-.3.8-.2l1.9.9c.4.2.5.4.5.8-.1 1.5-1.4 2.4-2.8 2.4-3.9-.3-7.9-4-8.2-8.100 0-1.300.9-2.500 2.500-2.500Z"
              fill="#fff"
            />
          </svg>
          <span>{store.contact.phone}</span>
        </a>
        <button type="button" className="header__bag" onClick={open}>
          Cart <span aria-label={`${count} items`}>{count}</span>
        </button>
      </div>

      <nav id="shop-menu" className="menu wrap" aria-label="Categories" hidden={!menuOpen}>
        <div className="menu__panel">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="menu__item"
              aria-current={pathname === `/category/${c.slug}` ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              <span className="menu__img">
                <ProductImage product={productsIn(c.slug)[0]} sizes="56px" />
              </span>
              {c.name}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

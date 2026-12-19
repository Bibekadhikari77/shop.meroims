"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { categories, hasFlashSale, store } from "@/lib/catalog";
import { useCart } from "./cart/CartContext";

export default function Header() {
  const { count, open } = useCart();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const flash = hasFlashSale();

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header className={`header${menuOpen ? " header--menu-open" : ""}`}>
      <div className="header__bar">
        <button
          type="button"
          className="header__burger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <Link href="/" className="header__logo" aria-label={`${store.name} home`}>
          {store.name}
        </Link>

        <form action="/search" className="search" role="search">
          <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true">
            <circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M13.5 13.5 L17 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <input name="q" type="search" placeholder="Search monitors, printers, scanners…" aria-label="Search products" />
        </form>

        <div className="header__actions">
          {flash && (
            <Link href="/flash-sale" className="header__flash">
              <span className="pulse" aria-hidden="true" />
              Flash Sale
            </Link>
          )}
          <button type="button" className="header__cart" onClick={open}>
            BAG [ {count} ]
          </button>
        </div>
      </div>

      <nav className="catnav" aria-label="Categories">
        <div className="catnav__inner">
          {flash && (
            <Link href="/flash-sale" className={`catnav__link catnav__link--flash${pathname === "/flash-sale" ? " is-active" : ""}`}>
              ⚡ Flash Sale
            </Link>
          )}
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className={`catnav__link${pathname === `/category/${c.slug}` ? " is-active" : ""}`}
            >
              {c.name}
            </Link>
          ))}
        </div>
      </nav>

      <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile" hidden={!menuOpen}>
        {flash && (
          <Link href="/flash-sale" className="mobile-menu__flash">
            ⚡ Flash Sale
          </Link>
        )}
        {categories.map((c) => (
          <Link key={c.slug} href={`/category/${c.slug}`}>
            {c.name}
          </Link>
        ))}
      </nav>
    </header>
  );
}

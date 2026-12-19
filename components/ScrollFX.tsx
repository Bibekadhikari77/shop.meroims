"use client";

import { useEffect } from "react";

/*
 * Site-wide 3D motion, driven by existing class names (no markup changes needed):
 *  - Reveal: elements matching REVEAL get `.is-in` when they scroll into view; CSS animates
 *    them from a 3D-rotated state. They start hidden only when <html> has `.fx`, which the
 *    inline script in layout.tsx sets before first paint (and never under reduced motion).
 *  - Tilt: elements matching TILT lean toward the pointer (mouse/trackpad only).
 *  - Depth: elements matching DEPTH get `--p` (0 → 1 as they cross the viewport), which CSS
 *    turns into a scroll-linked 3D rotation. PINNED sections get `--p` over their sticky range.
 */

const REVEAL = [
  ".hero__content > *",
  ".hero__tile",
  ".perk",
  ".section__head",
  ".catcard",
  ".card",
  ".promo__copy > *",
  ".promo__tile",
  ".flash__head",
  ".page-hero > *",
  ".toolbar",
  ".pdp__gallery",
  ".pdp__info > *",
  ".checkout-head",
  ".checkout__step",
  ".checkout__summary",
  ".newsletter > *",
  ".footer__brand",
  ".footer__col",
  ".footer__bottom",
  ".footer__wordmark",
].join(",");

const TILT = ".catcard, .card__media, .hero__tile, .promo__tile, .pdp__main";
const DEPTH = ".hero__art, .promo__art";
const PINNED = ".showcase"; // tall section with a sticky stage: --p runs 0 → 1 while it is pinned
const MAX_TILT = 9; // degrees

export default function ScrollFX() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("fx")) return; // reduced motion: everything stays static
    root.classList.add("fx-on");

    // ---- Reveal on scroll ----
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add("is-in");
          io.unobserve(el);
          // Once the entrance has played, drop its stagger delay so hover tilt reacts instantly.
          const i = Number(el.style.getPropertyValue("--i")) || 0;
          window.setTimeout(() => el.classList.add("is-done"), 1300 + i * 90);
        }
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0 },
    );

    const seen = new WeakSet<Element>();
    const scan = () => {
      const els = document.querySelectorAll<HTMLElement>(REVEAL);
      els.forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        // Stagger siblings of the same kind (cards in a grid, items in a column, …).
        const siblings = el.parentElement
          ? Array.from(el.parentElement.children).filter((c) => c.matches(REVEAL))
          : [el];
        el.style.setProperty("--i", String(Math.max(0, siblings.indexOf(el)) % 8));
        io.observe(el);
      });
    };
    scan();
    const mo = new MutationObserver(() => scan());
    mo.observe(document.body, { childList: true, subtree: true });

    // ---- Scroll-linked depth ----
    let raf = 0;
    const depth = () => {
      raf = 0;
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>(DEPTH).forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        el.style.setProperty("--p", p.toFixed(3));
      });
      document.querySelectorAll<HTMLElement>(PINNED).forEach((el) => {
        const r = el.getBoundingClientRect();
        const range = r.height - vh;
        if (range <= 0 || r.bottom < 0 || r.top > vh) return;
        const p = Math.min(1, Math.max(0, -r.top / range));
        el.style.setProperty("--p", p.toFixed(4));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(depth);
    };
    depth();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // ---- Pointer tilt ----
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let current: HTMLElement | null = null;
    const reset = (el: HTMLElement) => {
      el.classList.remove("is-tilting");
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
      el.style.removeProperty("--gx");
      el.style.removeProperty("--gy");
    };
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>(TILT) ?? null;
      if (current && current !== el) reset(current);
      current = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.classList.add("is-tilting");
      el.style.setProperty("--rx", `${(-y * MAX_TILT).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(x * MAX_TILT).toFixed(2)}deg`);
      el.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
    };
    const onLeave = () => {
      if (current) reset(current);
      current = null;
    };
    if (fine) {
      document.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}

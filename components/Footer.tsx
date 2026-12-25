import Link from "next/link";
import Logo from "./Logo";
import { categories, store } from "@/lib/catalog";

const icons = {
  truck: <path d="M3 6h11v10H3zM14 9.5h4l3 3.2V16h-7M9 17.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm10 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z" />,
  cash: <path d="M3 7h18v10H3zM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM6 10v4M18 10v4" />,
  shield: <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6L12 3Zm-3.5 9 2.5 2.5 4.5-5" />,
  phone: <path d="M6.6 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.1 6.1l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />,
  pin: <path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
  mail: <path d="M3.5 6h17v12h-17zM3.5 7l8.5 6 8.5-6" />,
  clock: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4.5l3 2" />,
};

function Icon({ name, size = 20 }: { name: keyof typeof icons; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

const promises = [
  { icon: "truck", title: "Same-day dispatch", text: "On orders before 2 pm, with free delivery" },
  { icon: "cash", title: "Pay on delivery", text: "In cash, when your order arrives" },
  { icon: "shield", title: "Genuine products", text: "Straight from our own shelves" },
] as const;

export default function Footer() {
  const { contact } = store;
  return (
    <footer className="footer">
      <ul className="footer__promises wrap">
        {promises.map((p) => (
          <li key={p.title}>
            <span className="footer__icon">
              <Icon name={p.icon} size={24} />
            </span>
            <span>
              <strong>{p.title}</strong>
              {p.text}
            </span>
          </li>
        ))}
      </ul>

      <div className="footer__inner wrap">
        <div className="footer__about">
          <Logo />
          <p>{store.about}</p>
          {store.social.length > 0 && (
            <p className="footer__social">
              {store.social.map((s) => (
                <a key={s.name} href={s.href}>
                  {s.name}
                </a>
              ))}
            </p>
          )}
        </div>

        <nav aria-label="Product categories">
          <h2>Shop</h2>
          <ul className="footer__links">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/category/${c.slug}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Ordering">
          <h2>Ordering</h2>
          <ul className="footer__links">
            <li>
              <Link href="/search">All products</Link>
            </li>
            <li>
              <Link href="/#how-to-order">How to order</Link>
            </li>
            <li>
              <Link href="/checkout">Checkout</Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2>Contact</h2>
          <ul className="footer__contact">
            <li>
              <Icon name="phone" />
              <a href={`tel:${contact.phone}`} className="footer__phone">
                {contact.phone}
              </a>
            </li>
            <li>
              <Icon name="pin" />
              {contact.address}
            </li>
            {contact.email && (
              <li>
                <Icon name="mail" />
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
            )}
            {contact.hours && (
              <li>
                <Icon name="clock" />
                {contact.hours}
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="footer__base wrap">
        <p>
          © {new Date().getFullYear()} {store.displayName}. All rights reserved.
        </p>
        <ul aria-label="Payment methods">
          {store.payments.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

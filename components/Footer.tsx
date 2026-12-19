import Link from "next/link";
import NewsletterForm from "./NewsletterForm";
import { categories, store } from "@/lib/catalog";

const columns = [
  {
    title: "Shop",
    links: categories.slice(0, 5).map((c) => ({ label: c.name, href: `/category/${c.slug}` })),
  },
  {
    title: "More categories",
    links: [
      ...categories.slice(5).map((c) => ({ label: c.name, href: `/category/${c.slug}` })),
      { label: "All products", href: "/search" },
    ],
  },
  {
    title: "Customer care",
    links: ["Track your order", "Delivery information", "Warranty & repairs", "Returns & replacement", "FAQs"].map((label) => ({ label, href: "#" })),
  },
  {
    title: "Company",
    links: ["About us", "meroIMS software", "Bulk & business orders", "Contact us"].map((label) => ({ label, href: "#" })),
  },
];

const socialIcons: Record<string, React.ReactNode> = {
  Facebook: <path d="M14 8h2.5V4.5H14c-2.2 0-4 1.8-4 4V11H7.5v3.5H10V21h3.5v-6.5H16l.5-3.5h-3V8.5c0-.3.2-.5.5-.5Z" />,
  Instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="16.8" cy="7.2" r="1.1" />
    </>
  ),
  TikTok: <path d="M14.5 3h3a4.5 4.5 0 0 0 3 3.6v3.2a7.5 7.5 0 0 1-3-1V15a6 6 0 1 1-6-6v3.3a2.7 2.7 0 1 0 3 2.7V3Z" />,
  YouTube: (
    <path d="M21.6 7.6a2.6 2.6 0 0 0-1.8-1.8C18.2 5.4 12 5.4 12 5.4s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.6 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.4 2.6 2.6 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.4ZM10 15V9l5.2 3L10 15Z" />
  ),
};

const contactIcons = {
  address: <path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
  phone: <path d="M6.6 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.1 6.1l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />,
  email: <path d="M3.5 6.5h17v11h-17zM3.5 7l8.5 6 8.5-6" />,
  hours: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4.5l3 2" />,
};

function Icon({ children, filled }: { children: React.ReactNode; filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      aria-hidden="true"
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export default function Footer() {
  const { contact } = store;
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* Newsletter */}
      <div className="newsletter">
        <div>
          <p className="eyebrow eyebrow--light">Newsletter</p>
          <h2 className="newsletter__title">
            Stay in the <span className="hand">loop</span>
          </h2>
          <p className="newsletter__text">New arrivals and offers, straight to your inbox.</p>
        </div>
        <NewsletterForm />
      </div>

      {/* Main */}
      <div className="footer__main">
        <div className="footer__brand">
          <Link href="/" className="footer__logo" aria-label={`${store.name} home`}>
            {store.name}
          </Link>
          <p className="footer__about">{store.about}</p>

          <ul className="footer__contact">
            <li>
              <Icon>{contactIcons.address}</Icon>
              <span>{contact.address}</span>
            </li>
            <li>
              <Icon>{contactIcons.phone}</Icon>
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
            </li>
            {contact.email && (
              <li>
                <Icon>{contactIcons.email}</Icon>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
            )}
            {contact.hours && (
              <li>
                <Icon>{contactIcons.hours}</Icon>
                <span>{contact.hours}</span>
              </li>
            )}
          </ul>

          {store.social.length > 0 && (
          <div className="footer__social">
            {store.social.map((s) => (
              <a key={s.name} href={s.href} aria-label={s.name} className="footer__social-link">
                <Icon filled={s.name !== "Instagram"}>{socialIcons[s.name]}</Icon>
              </a>
            ))}
          </div>
          )}
        </div>

        <nav className="footer__nav" aria-label="Footer">
          {columns.map((col) => (
            <div key={col.title} className="footer__col">
              <p className="footer__heading">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* Payments + legal */}
      <div className="footer__bottom">
        <div className="footer__payments">
          <span className="footer__label">We accept</span>
          {store.payments.map((p) => (
            <span key={p} className="footer__pay">
              {p}
            </span>
          ))}
        </div>
        <div className="footer__legal">
          <p>
            © {year} {store.displayName}. Powered by {store.name}.
          </p>
          <nav aria-label="Legal">
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms & Conditions</Link>
            <Link href="#">Refund Policy</Link>
          </nav>
        </div>
      </div>

      {/* Two identical halves; the track slides by exactly one half, so the loop is seamless. */}
      <div className="footer__wordmark" aria-hidden="true">
        <div className="footer__wordmark-track">
          {[0, 1].map((half) => (
            <div key={half} className="footer__wordmark-group">
              {[0, 1].map((i) => (
                <span key={i}>
                  {store.name}
                  <i className="footer__wordmark-dot" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}

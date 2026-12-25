import Link from "next/link";
import ProductImage from "./ProductImage";
import { getProduct, orderSteps, store } from "@/lib/catalog";

const G = "var(--green)";
const D = "var(--green-deep)";
const M = "var(--marigold)";
const I = "var(--ink)";

// One drawing per step, in the store's own colours. The first step uses real product photos.
const scenes = [
  null,
  <svg key="call" viewBox="0 0 240 180">
    <rect x="38" y="16" width="86" height="164" rx="16" fill={I} />
    <rect x="45" y="24" width="72" height="156" rx="10" fill="#fff" />
    <circle cx="81" cy="66" r="19" fill="var(--mint-2)" />
    <circle cx="81" cy="61" r="7" fill={G} />
    <path d="M68 78a13 11 0 0 1 26 0" fill={G} />
    <path d="M62 98h38M69 109h24" stroke="#b4c9be" strokeWidth="5" strokeLinecap="round" />
    <circle cx="65" cy="143" r="11" fill="#d9695f" />
    <circle cx="97" cy="143" r="11" fill={G} />
    <path d="M144 42h58a12 12 0 0 1 12 12v32a12 12 0 0 1-12 12h-38l-16 14V98h-4a12 12 0 0 1-12-12V54a12 12 0 0 1 12-12Z" fill={G} />
    <path d="m158 70 11 11 21-22" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="van" viewBox="0 0 240 180">
    <path d="M0 150h240" stroke="#a9c3b6" strokeWidth="4" />
    <path d="M8 74h26M2 94h26M12 114h18" stroke="#a9c3b6" strokeWidth="5" strokeLinecap="round" />
    <rect x="42" y="46" width="108" height="90" rx="10" fill={G} />
    <path d="M150 70h32c5 0 9 2 12 6l18 25c2 3 3 6 3 9v26h-65Z" fill={D} />
    <path d="M162 81h18c3 0 5 1 7 4l12 17h-37Z" fill="#fff" />
    <rect x="72" y="66" width="46" height="42" rx="5" fill={M} />
    <path d="M90 66h10v16l-5-4-5 4Z" fill={I} />
    <circle cx="78" cy="140" r="17" fill={I} />
    <circle cx="78" cy="140" r="7" fill="#fff" />
    <circle cx="184" cy="140" r="17" fill={I} />
    <circle cx="184" cy="140" r="7" fill="#fff" />
  </svg>,
  <svg key="pay" viewBox="0 0 240 180">
    <g transform="rotate(-8 92 108)">
      <rect x="22" y="70" width="140" height="78" rx="10" fill={D} />
      <rect x="22" y="60" width="140" height="78" rx="10" fill={G} />
      <rect x="31" y="69" width="122" height="60" rx="5" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2.5" />
      <circle cx="92" cy="99" r="20" fill="#fff" />
      <text x="92" y="108" textAnchor="middle" fontSize="24" fontWeight="600" fill={G}>
        रु
      </text>
    </g>
    <path d="M146 22h70v126l-8.75-8-8.75 8-8.75-8-8.75 8-8.75-8-8.75 8-8.75-8-8.75 8Z" fill="#fff" />
    <path d="M160 44h42M160 60h42M160 76h26" stroke="#b4c9be" strokeWidth="5" strokeLinecap="round" />
    <circle cx="181" cy="106" r="17" fill={M} />
    <path d="m173 106 6 6 11-12" fill="none" stroke={I} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
];

export default function HowToOrder() {
  const picks = ["dual-screen-touch-pos-monitor", "thermal-receipt-printer-80mm"].map(getProduct);

  return (
    <section className="section wrap" id="how-to-order">
      <div className="howto">
        <div className="howto__head">
          <div>
            <h2>How to order</h2>
            <p>Four steps, and you only pay once your order is with you.</p>
          </div>
          <div className="howto__actions">
            <Link href="/search" className="btn">
              Start an order
            </Link>
            <a href={`tel:${store.contact.phone}`} className="btn btn--soft">
              Order by phone
            </a>
          </div>
        </div>
        <ol className="howto__steps">
          {orderSteps.map((s, i) => (
            <li key={s.title}>
              <div className="howto__scene" aria-hidden="true">
                {scenes[i] ??
                  picks.map(
                    (p) =>
                      p && (
                        <span key={p.slug} className="howto__photo">
                          <ProductImage product={p} sizes="180px" />
                        </span>
                      ),
                  )}
              </div>
              <h3>
                <span className="howto__num">{i + 1}</span>
                {s.title}
              </h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

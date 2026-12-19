export type ArtKind = "thermal" | "barcode" | "label" | "laser" | "inkjet" | "cctv-bullet" | "cctv-dome" | "pos" | "doccam" | "speaker";

type Props = {
  kind: ArtKind;
  tone?: "dark" | "light";
  accent?: string;
  className?: string;
  title?: string;
};

// Flat product illustrations, drawn on a 240×240 canvas. They stand in for
// product photography until real photos are added.
export default function DeviceArt({ kind, tone = "dark", accent = "#f0542a", className, title }: Props) {
  const c =
    tone === "dark"
      ? { body: "#1f1f22", top: "#2e2e33", line: "#0e0e10", soft: "#3a3a40", glass: "#121214" }
      : { body: "#d3d3d9", top: "#e9e9ed", line: "#a9a9b2", soft: "#bfbfc7", glass: "#2a2a2e" };

  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <ellipse cx="120" cy="206" rx="82" ry="8" fill="#000" opacity="0.08" />
      {renderKind(kind, c, accent)}
    </svg>
  );
}

type Palette = { body: string; top: string; line: string; soft: string; glass: string };

function renderKind(kind: ArtKind, c: Palette, a: string) {
  switch (kind) {
    case "thermal":
      return (
        <g>
          {/* receipt */}
          <path d="M86 38 l6 -4 6 4 6 -4 6 4 6 -4 6 4 6 -4 6 4 6 -4 6 4 6 -4 6 4 V104 H86 Z" fill="#fff" stroke="#e6e6e6" />
          <rect x="96" y="50" width="34" height="4" rx="2" fill="#cfcfcf" />
          <rect x="96" y="60" width="48" height="3" rx="1.5" fill="#e0e0e0" />
          <rect x="96" y="68" width="40" height="3" rx="1.5" fill="#e0e0e0" />
          <rect x="96" y="76" width="48" height="3" rx="1.5" fill="#e0e0e0" />
          <rect x="128" y="86" width="16" height="5" rx="2" fill="#bdbdbd" />
          {/* body */}
          <rect x="54" y="96" width="132" height="100" rx="20" fill={c.body} />
          <path d="M54 116 a20 20 0 0 1 20 -20 h92 a20 20 0 0 1 20 20 v14 H54 Z" fill={c.top} />
          <rect x="78" y="101" width="84" height="5" rx="2.5" fill={c.line} />
          <rect x="54" y="129" width="132" height="2" fill={c.line} opacity="0.5" />
          <rect x="70" y="152" width="100" height="30" rx="9" fill={c.soft} opacity="0.55" />
          <circle cx="152" cy="167" r="7" fill={a} />
          <circle cx="84" cy="167" r="3" fill={a} opacity="0.9" />
          <circle cx="95" cy="167" r="3" fill={c.line} />
        </g>
      );
    case "barcode":
      return (
        <g>
          <path d="M184 80 L238 58 V146 L184 112 Z" fill={a} opacity="0.12" />
          <path
            d="M70 66 h96 a22 22 0 0 1 22 22 v18 a16 16 0 0 1 -16 16 h-44 l-20 70 a10 10 0 0 1 -10 7 h-18 a8 8 0 0 1 -8 -10 l18 -67 h-20 a16 16 0 0 1 -16 -16 v-24 a16 16 0 0 1 16 -16 z"
            fill={c.body}
          />
          <path d="M70 66 h96 a22 22 0 0 1 22 22 v4 H54 v-10 a16 16 0 0 1 16 -16 z" fill={c.top} />
          <rect x="180" y="76" width="8" height="38" rx="3" fill={a} />
          <rect x="112" y="126" width="16" height="22" rx="5" fill={c.soft} />
          <circle cx="78" cy="88" r="4" fill={a} />
          <rect x="88" y="104" width="56" height="4" rx="2" fill={c.line} opacity="0.6" />
        </g>
      );
    case "label":
      return (
        <g>
          <rect x="58" y="80" width="124" height="112" rx="22" fill={c.body} />
          <path d="M58 118 a40 40 0 0 1 40 -40 h44 a40 40 0 0 1 40 40 v6 H58 Z" fill={c.top} />
          <path d="M80 118 a40 32 0 0 1 80 0 Z" fill={a} opacity="0.22" />
          <circle cx="120" cy="112" r="20" fill="#fff" opacity="0.9" />
          <circle cx="120" cy="112" r="8" fill={c.soft} />
          <rect x="58" y="124" width="124" height="2" fill={c.line} opacity="0.5" />
          {/* labels coming out */}
          <rect x="82" y="150" width="76" height="52" rx="4" fill="#fff" stroke="#e5e5e5" />
          <g fill="#222">
            {[0, 4, 6, 11, 14, 16, 21, 25, 27, 32, 35, 40, 44, 46, 51, 54].map((x, i) => (
              <rect key={i} x={92 + x} y="160" width={i % 3 === 0 ? 2.5 : 1.5} height="20" />
            ))}
          </g>
          <rect x="92" y="186" width="40" height="3" rx="1.5" fill="#cfcfcf" />
          <rect x="66" y="142" width="108" height="8" rx="3" fill={c.line} />
          <circle cx="164" cy="104" r="5" fill={a} />
        </g>
      );
    case "laser":
      return (
        <g>
          <path d="M78 52 h84 l8 30 H70 Z" fill="#fff" stroke="#e5e5e5" />
          <rect x="88" y="60" width="44" height="3" rx="1.5" fill="#d5d5d5" />
          <rect x="88" y="67" width="60" height="3" rx="1.5" fill="#e2e2e2" />
          <rect x="38" y="76" width="164" height="118" rx="16" fill={c.body} />
          <rect x="38" y="76" width="164" height="34" rx="16" fill={c.top} />
          <rect x="62" y="80" width="116" height="12" rx="5" fill={c.line} opacity="0.7" />
          <rect x="156" y="98" width="30" height="16" rx="4" fill={c.glass} />
          <rect x="160" y="102" width="12" height="3" rx="1.5" fill={a} />
          <rect x="50" y="148" width="140" height="36" rx="8" fill={c.soft} opacity="0.5" />
          <rect x="102" y="162" width="36" height="5" rx="2.5" fill={c.line} />
          <circle cx="62" cy="104" r="4" fill={a} />
        </g>
      );
    case "inkjet":
      return (
        <g>
          <path d="M70 34 h100 l-6 58 H76 Z" fill="#fff" stroke="#e5e5e5" />
          <rect x="84" y="46" width="50" height="4" rx="2" fill="#d5d5d5" />
          <rect x="84" y="56" width="70" height="3" rx="1.5" fill="#e3e3e3" />
          <rect x="84" y="64" width="62" height="3" rx="1.5" fill="#e3e3e3" />
          <rect x="36" y="82" width="168" height="26" rx="10" fill={c.top} />
          <rect x="36" y="100" width="168" height="94" rx="14" fill={c.body} />
          <rect x="56" y="148" width="104" height="8" rx="4" fill={c.line} />
          {/* ink tanks */}
          <rect x="168" y="118" width="26" height="60" rx="6" fill={c.soft} opacity="0.6" />
          {["#00a3e0", "#e6007e", "#ffd400", "#111"].map((col, i) => (
            <rect key={col} x={171 + i * 5.5} y={126 + i * 3} width="4" height={44 - i * 3} rx="2" fill={col} />
          ))}
          <circle cx="56" cy="122" r="4" fill={a} />
          <rect x="66" y="119" width="40" height="6" rx="3" fill={c.line} opacity="0.6" />
        </g>
      );
    case "cctv-bullet":
      return (
        <g>
          <rect x="30" y="58" width="26" height="64" rx="8" fill={c.soft} />
          <path d="M50 92 l34 -6 v14 l-34 8 Z" fill={c.line} />
          <g transform="rotate(-10 140 100)">
            <rect x="74" y="72" width="140" height="60" rx="26" fill={c.body} />
            <path d="M68 70 h152 a6 6 0 0 1 6 6 v2 a4 4 0 0 1 -4 4 H74 a10 10 0 0 1 -10 -10 a2 2 0 0 1 4 -2 z" fill={c.top} />
            <rect x="74" y="72" width="140" height="18" rx="9" fill={c.top} />
            <circle cx="200" cy="104" r="24" fill={c.glass} />
            <circle cx="200" cy="104" r="15" fill="#000" />
            <circle cx="200" cy="104" r="8" fill={a} opacity="0.85" />
            <circle cx="195" cy="99" r="3" fill="#fff" opacity="0.8" />
            <circle cx="96" cy="116" r="3" fill={a} />
          </g>
        </g>
      );
    case "cctv-dome":
      return (
        <g>
          <ellipse cx="120" cy="74" rx="80" ry="16" fill={c.top} />
          <rect x="40" y="70" width="160" height="16" fill={c.body} />
          <ellipse cx="120" cy="86" rx="80" ry="16" fill={c.body} />
          <path d="M56 90 a64 64 0 0 0 128 0 Z" fill={c.glass} opacity="0.92" />
          <path d="M70 96 a50 50 0 0 0 40 46" stroke="#fff" strokeWidth="4" fill="none" opacity="0.18" strokeLinecap="round" />
          <circle cx="120" cy="120" r="22" fill="#000" />
          <circle cx="120" cy="120" r="12" fill={a} opacity="0.85" />
          <circle cx="114" cy="114" r="4" fill="#fff" opacity="0.8" />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const ang = (Math.PI / 180) * (20 + i * 28);
            return (
              <circle
                key={i}
                cx={(120 + Math.cos(ang) * 34).toFixed(1)}
                cy={(120 + Math.sin(ang) * 34).toFixed(1)}
                r="2.5"
                fill={a}
                opacity="0.5"
              />
            );
          })}
        </g>
      );
    case "pos":
      return (
        <g>
          {/* customer display (back) */}
          <rect x="138" y="44" width="82" height="58" rx="8" fill={c.soft} />
          <rect x="144" y="50" width="70" height="46" rx="4" fill={c.glass} />
          <rect x="150" y="58" width="34" height="5" rx="2.5" fill={a} />
          <rect x="150" y="70" width="52" height="3" rx="1.5" fill="#fff" opacity="0.35" />
          <rect x="150" y="78" width="40" height="3" rx="1.5" fill="#fff" opacity="0.35" />
          {/* main screen */}
          <rect x="26" y="58" width="146" height="100" rx="10" fill={c.body} />
          <rect x="33" y="65" width="132" height="86" rx="5" fill="#0f1115" />
          <rect x="40" y="72" width="70" height="72" rx="3" fill="#fff" opacity="0.08" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x="46" y={79 + i * 12} width={52 - (i % 2) * 14} height="5" rx="2.5" fill="#fff" opacity="0.4" />
          ))}
          {[0, 1].map((r) =>
            [0, 1].map((col) => (
              <rect key={`${r}${col}`} x={116 + col * 23} y={72 + r * 26} width="20" height="22" rx="3" fill="#fff" opacity="0.14" />
            )),
          )}
          <rect x="116" y="126" width="43" height="18" rx="4" fill={a} />
          {/* stand */}
          <path d="M92 158 h28 l6 32 h-40 z" fill={c.top} />
          <rect x="66" y="186" width="92" height="12" rx="6" fill={c.body} />
        </g>
      );
    case "doccam":
      return (
        <g>
          <path d="M60 186 l22 -46 h96 l-6 46 Z" fill="#fff" stroke="#e5e5e5" />
          <rect x="92" y="152" width="40" height="4" rx="2" fill="#d5d5d5" transform="skewX(-20)" />
          <rect x="98" y="162" width="56" height="3" rx="1.5" fill="#e3e3e3" transform="skewX(-20)" />
          <path d="M160 74 L198 150 H110 Z" fill={a} opacity="0.1" />
          <rect x="30" y="182" width="180" height="14" rx="7" fill={c.body} />
          <rect x="38" y="70" width="14" height="118" rx="7" fill={c.body} />
          <path d="M45 74 L150 54" stroke={c.body} strokeWidth="14" strokeLinecap="round" />
          <rect x="140" y="40" width="56" height="30" rx="10" fill={c.top} stroke={c.line} />
          <circle cx="168" cy="70" r="9" fill={c.glass} />
          <circle cx="168" cy="70" r="4" fill={a} />
          <rect x="148" y="48" width="14" height="4" rx="2" fill={a} opacity="0.8" />
        </g>
      );
    case "speaker":
      return (
        <g>
          {[0, 1].map((i) => {
            const x = 44 + i * 82;
            return (
              <g key={i}>
                <rect x={x} y="52" width="70" height="146" rx="12" fill={c.body} />
                <rect x={x} y="52" width="70" height="146" rx="12" fill={a} opacity="0.16" />
                <rect x={x + 6} y="58" width="58" height="134" rx="8" fill={c.top} opacity="0.25" />
                <circle cx={x + 35} cy="86" r="12" fill={c.glass} />
                <circle cx={x + 35} cy="86" r="5" fill={c.soft} />
                <circle cx={x + 35} cy="142" r="27" fill={c.glass} />
                <circle cx={x + 35} cy="142" r="19" fill="#1a1a1d" />
                <circle cx={x + 35} cy="142" r="8" fill={c.soft} />
                <circle cx={x + 35} cy="142" r="27" fill="none" stroke={a} strokeWidth="2" opacity="0.7" />
              </g>
            );
          })}
        </g>
      );
  }
}

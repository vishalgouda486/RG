import { useId } from "react";
const petals = [
  "M0 1 C-11 -4 -24 -40 -7 -41 L0 -36 L7 -41 C24 -40 11 -4 0 1",
  "M0 1 Q-19 -23 0 -47 Q19 -23 0 1",
  "M0 1 C-23 -14 -21 -45 0 -39 C22 -47 24 -16 0 1",
  "M0 1 Q-17 -8 -10 -36 Q0 -51 10 -36 Q17 -8 0 1",
];
const colours = [
  "#df365d",
  "#ed9f38",
  "#9861cc",
  "#f66334",
  "#ba3c75",
  "#936cdb",
  "#cf5518",
  "#f14e82",
  "#5471c4",
  "#df526a",
  "#c34442",
  "#c88122",
];
export function Blossom({ i, stem = true }: { i: number; stem?: boolean }) {
  const id = useId(),
    count = [5, 11, 6, 8, 5, 9, 12, 7, 6, 9, 5, 10][i % 12];
  return (
    <svg viewBox={stem ? "0 0 100 132" : "0 0 100 100"} aria-hidden>
      <defs>
        <linearGradient id={id} x2="0%" y2="100%">
          <stop stopColor={i % 3 === 1 ? "#fff9e7" : "#ffddc6"} />
          <stop offset=".52" stopColor={colours[i % 12]} />
          <stop offset="1" stopColor="#9c3650" />
        </linearGradient>
      </defs>
      {stem && (
        <g transform={i % 2 ? "translate(100 0) scale(-1 1)" : ""}>
          <path
            d="M50 132Q64 99 50 49"
            stroke="#46714b"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M55 117Q23 113 16 82Q52 90 55 117M55 98Q59 78 90 71Q80 96 55 98"
            fill="#52875e"
          />
          <path
            d="M55 117L26 94M55 98L81 80"
            stroke="#b0c271"
            strokeWidth="1.4"
          />
        </g>
      )}
      <g className="petals">
        {[1, 0.65].map((s, l) => (
          <g
            key={l}
            transform={
              "translate(50 50) rotate(" +
              ((180 * l) / count + i * 19) +
              ") scale(" +
              s +
              ")"
            }
          >
            {Array.from({ length: count }, (_, j) => (
              <g key={j} transform={"rotate(" + (360 * j) / count + ")"}>
                <path
                  d={petals[i % 4]}
                  fill={"url(#" + id + ")"}
                  stroke="#fff5dc"
                  strokeWidth=".65"
                />
                <path
                  d="M0 -8Q-3 -21 0 -31M0 -10L4 -22"
                  fill="none"
                  stroke="#ffe4c578"
                />
              </g>
            ))}
          </g>
        ))}
        <circle cx="50" cy="50" r="9" fill="#a34825" />
        {Array.from({ length: 16 }, (_, k) => (
          <circle
            key={k}
            cx="50"
            cy={49 - Math.sqrt(k) * 2.3}
            r="1.9"
            fill="#ffdd63"
            transform={"rotate(" + 137 * k + " 50 50)"}
          />
        ))}
      </g>
    </svg>
  );
}
export function Bouquet() {
  return (
    <div className="bunch" aria-hidden>
      <div className="wrap" />
      {Array.from({ length: 16 }, (_, i) => (
        <span
          key={i}
          style={{
            transform:
              "rotate(" +
              137 * i +
              "deg) translateY(" +
              Math.sqrt(i) * 44 +
              "%)",
            zIndex: 16 - i,
          }}
        >
          <Blossom i={i} stem={false} />
        </span>
      ))}
      <span className="ribbon">∞</span>
    </div>
  );
}
export function Halo() {
  return (
    <svg className="halo" viewBox="-160 -160 320 320" aria-hidden>
      <g fill="none" stroke="currentColor">
        <circle r="141" strokeWidth=".65" />
        <circle r="131" strokeDasharray="1 6" />
        {Array.from({ length: 60 }, (_, i) => (
          <path
            key={i}
            transform={"rotate(" + i * 6 + ")"}
            d={i % 5 ? "M0 -141v5" : "M0 -151l3 10 -3 10 -3 -10Z"}
            strokeWidth=".85"
          />
        ))}
      </g>
    </svg>
  );
}
export function Drift({ kind }: { kind: string }) {
  return (
    <span className={"drift " + kind} aria-hidden>
      {Array.from({ length: 30 }, (_, i) => (
        <i
          key={i}
          style={{
            rotate: i * 137 + "deg",
            animationDelay: (i % 9) * 0.095 + "s",
            width: 35 + ((i * 43) % 65) + "%",
          }}
        />
      ))}
    </span>
  );
}
export function Crescent() {
  return (
    <svg className="moon" viewBox="0 0 100 100" aria-hidden>
      <path d="M64 8A44 44 0 1 0 93 69A38 38 0 0 1 64 8" fill="currentColor" />
      <path
        d="M79 9Q80 24 91 25Q80 26 79 41Q78 26 67 25Q78 24 79 9"
        fill="currentColor"
      />
    </svg>
  );
}

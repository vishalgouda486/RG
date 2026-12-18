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

export function Distance() {
  return (
    <div className="distance">
      <svg viewBox="0 0 600 310" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="valley" x2="0%" y2="100%">
            <stop stopColor="#243859" />
            <stop offset="1" stopColor="#fbc88b" />
          </linearGradient>
          <linearGradient id="amber" x2="0%" y2="100%">
            <stop stopColor="#684275" />
            <stop offset="1" stopColor="#ffa379" />
          </linearGradient>
          <clipPath id="doors">
            <path d="M28 271V132Q28 60 145 29Q261 60 261 132V271ZM339 271V132Q339 60 455 29Q572 60 572 132V271Z" />
          </clipPath>
        </defs>
        <g clipPath="url(#doors)">
          <rect width="300" height="280" fill="url(#valley)" />
          <rect x="300" width="300" height="280" fill="url(#amber)" />
          <circle cx="89" cy="122" r="23" fill="#ffe8ae" />
          <path
            d="M0 183L74 139 117 169 171 138 214 154 264 135V280H0"
            fill="#598080"
          />
          <path d="M0 173Q166 238 264 159V280H0" fill="#265561" />
          <path
            d="M4 183H45V159H84V187H195V163H233V186H268V272H4"
            fill="#213547"
          />
          {[36, 55, 74, 194, 213, 232].map((x) => (
            <path
              key={x}
              d={"M" + x + " 232v-25q6-16 12 0v25Z"}
              fill="#edb976"
            />
          ))}
          <path
            d="M493 75A24 24 0 1 0 521 106A25 25 0 0 1 493 75"
            fill="#ffe1ab"
          />
          {[350, 388, 426, 464, 502, 540].map((x, i) => (
            <g
              key={x}
              transform={
                "translate(" + x + " " + (115 + Math.abs(i - 2.5) * 18) + ")"
              }
            >
              <path
                d="M-17 0Q-17-17 0-24Q17-17 17 0L20 145H-20Z"
                fill="#a44850"
                stroke="#ffb486"
                strokeWidth="2"
              />
              {[0, 33, 66].map((y) => (
                <path
                  key={y}
                  transform={"translate(0 " + y + ")"}
                  d="M-17 0H17M-10 26V14Q-10 8 0 5Q10 8 10 14V26Z"
                  stroke="#ffc58f"
                  fill="#682f48"
                />
              ))}
            </g>
          ))}
        </g>
        <path
          d="M28 271V132Q28 60 145 29Q261 60 261 132V271ZM339 271V132Q339 60 455 29Q572 60 572 132V271Z"
          fill="none"
          stroke="#ffd396"
          strokeWidth="2"
        />
        <path
          d="M201 163Q300 85 399 163"
          fill="none"
          stroke="#ffe297"
          strokeDasharray="5 6"
          strokeWidth="2.6"
        />
        <path
          className="post"
          d="M-15-9H15V10H-15ZM-15-9L0 2L15-9"
          fill="#fff1ca"
          stroke="#bc8047"
          strokeWidth="1.6"
          transform="translate(300 124)"
        />
      </svg>
      <div className="cityNames">
        <span>Belagavi</span>
        <span>Jaipur</span>
      </div>
    </div>
  );
}

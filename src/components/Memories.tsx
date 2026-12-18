import { useEffect, useRef, useState } from "react";
import story from "../data/story.json";
import { Butterfly, Star } from "./Sky";
export const c = story.copy as unknown as Record<number, string>;
export const lines = (a: number, b = a) =>
  Object.keys(c)
    .map(Number)
    .filter((i) => i >= a && i <= b);
export function Text({ a, b = a }: { a: number; b?: number }) {
  return (
    <>
      {lines(a, b).map((i) => (
        <p
          data-line={i}
          key={i}
          className={
            [
              900, 961, 1017, 1213, 1231, 2169, 2335, 2725, 776, 880, 1400,
              2113, 2269, 2699,
            ].includes(i)
              ? "big"
              : i === a
                ? "lead"
                : [967, 1884, 1969, 2171, 2339, 2407, 2735].includes(i)
                  ? "hand"
                  : ""
          }
        >
          {c[i]}
        </p>
      ))}
    </>
  );
}
export function Note({
  children,
  close,
}: {
  children: React.ReactNode;
  close: () => void;
}) {
  const d = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = d.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={d}
      onCancel={close}
      onClick={(e) => {
        if (e.target === d.current) close();
      }}
    >
      <article>
        <button className="close" onClick={close} aria-label="Close">
          ×
        </button>
        <Butterfly />
        {children}
      </article>
    </dialog>
  );
}
export function Garden({ flowers = false }: { flowers?: boolean }) {
  const starts = flowers
    ? [1617, 1625, 1632, 1639, 1646, 1653, 1661, 1668, 1675, 1684, 1691, 1698]
    : [1275, 1289, 1302, 1321, 1336, 1349];
  const [open, set] = useState(-1),
    [seen, save] = useState<number[]>([]);
  function reveal(i: number) {
    set(i);
    if (!seen.includes(i)) save([...seen, i]);
  }
  const item = (i: number) => (
    <>
      <h3>{c[starts[i]]}</h3>
      <Text
        a={starts[i] + 1}
        b={(starts[i + 1] || (flowers ? 1708 : 1364)) - 1}
      />
    </>
  );
  return (
    <div className="memories">
      <div className={flowers ? "flowers" : "lanterns"}>
        {starts.map((k, i) => (
          <button
            key={k}
            aria-label={c[k]}
            aria-pressed={seen.includes(i)}
            onClick={() => reveal(i)}
            style={{ animationDelay: -i * 0.71 + "s" }}
          >
            {flowers ? (
              <svg viewBox="0 0 100 132">
                <path
                  d="M50 133Q63 88 50 54M54 110Q30 112 19 88Q41 86 54 110M54 94Q58 72 86 71Q74 94 54 94"
                  stroke="#30765b"
                  fill="#598952"
                  strokeWidth="3"
                />
                <g className="petals">
                  {Array.from({ length: 6 + (i % 4) }, (_, j) => (
                    <ellipse
                      key={j}
                      transform={
                        "rotate(" + (360 * j) / (6 + (i % 4)) + " 50 50)"
                      }
                      cx="50"
                      cy="30"
                      rx={11 + (i % 5)}
                      ry="23"
                      fill={
                        ["#ef7994", "#fff8ec", "#c791ee", "#ff975b", "#ffbed2"][
                          i % 5
                        ]
                      }
                      stroke="#fff7dd"
                      strokeWidth="1.3"
                    />
                  ))}
                  <circle
                    cx="50"
                    cy="50"
                    r="13"
                    fill="#f5aa39"
                    stroke="#ffe399"
                    strokeWidth="4"
                  />
                </g>
              </svg>
            ) : (
              <span className="lamp">
                {seen.includes(i) && <Butterfly />}
                {["✎", "✧", "♡", "∞", "☾", "☆"][i]}
              </span>
            )}
          </button>
        ))}
      </div>
      {flowers ? (
        <button
          className="hiddenFlower"
          aria-label="Wildflower"
          onClick={() => set(12)}
        >
          ❀
        </button>
      ) : (
        <details>
          <summary>Read all six memories</summary>
          {starts.map((k, i) => (
            <div key={k}>{item(i)}</div>
          ))}
        </details>
      )}
      {open >= 0 && (
        <Note close={() => set(-1)}>
          {open === 12 ? <Text a={2816} b={2818} /> : item(open)}
        </Note>
      )}
      {flowers && starts.every((_, i) => seen.includes(i)) && (
        <Text a={1708} b={1713} />
      )}
    </div>
  );
}
export function Book() {
  const [page, turn] = useState(0),
    k = [1733, 1750, 1762, 1771, 1779, 1791, 1797, 1810];
  return (
    <div className="book">
      <article key={page}>
        <Butterfly />
        <h3>{c[k[page]]}</h3>
        {page ? (
          <Text a={k[page] + 1} b={k[page + 1] - 1} />
        ) : (
          <div className="hand">{c[1737]}</div>
        )}
        <nav>
          <button
            disabled={!page}
            aria-label="Previous page"
            onClick={() => turn(page - 1)}
          >
            ←
          </button>
          {page || "✦"} / 6
          <button aria-label="Next page" onClick={() => turn((page + 1) % 7)}>
            {page === 6 ? "↺" : "→"}
          </button>
        </nav>
      </article>
    </div>
  );
}
export function Scanner() {
  const [run, set] = useState(false),
    [answer, choose] = useState(0),
    [escape, move] = useState(false);
  return (
    <div className="scan">
      <Text a={1484} b={1490} />
      {!run ? (
        <button className="pill" onClick={() => set(true)}>
          {c[1494]}
        </button>
      ) : (
        <div aria-live="polite">
          {lines(1498, 1534).map((i, j) => (
            <div
              className={i >= 1524 ? "result" : ""}
              key={i}
              style={{ animationDelay: j * 0.21 + "s" }}
            >
              {c[i]}
            </div>
          ))}
          <button
            className="pill"
            style={{ transform: escape ? "translateX(-24px)" : "" }}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") move(true);
            }}
            onClick={() => choose(1554)}
          >
            {c[1541]}
          </button>
          <button className="pill" onClick={() => choose(1560)}>
            {c[1545]}
          </button>
          {answer > 0 && <Text a={answer} b={answer === 1554 ? 1556 : 1560} />}
        </div>
      )}
    </div>
  );
}
export function Game() {
  const [i, pick] = useState(-1);
  return (
    <>
      <Text a={1826} b={1834} />
      {["Rakhi Ma'am", "Rakhi", "Buddy"].map((s, j) => (
        <button
          key={s}
          className="pill"
          aria-pressed={i === j}
          onClick={() => pick(j)}
        >
          {s}
        </button>
      ))}
      <div aria-live="polite" className="hand">
        {i >= 0 && <Text a={[1844, 1852, 1862][i]} b={[1848, 1858, 1868][i]} />}
      </div>
    </>
  );
}
export function Laptop() {
  const [open, set] = useState(false);
  return (
    <>
      <button
        className="laptop"
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        <code>{open ? c[1119] : "< / >\nTap to debug"}</code>
      </button>
      {open && <div className="hand">{c[1127]}</div>}
    </>
  );
}
export function Counter({
  active,
  still,
}: {
  active: boolean;
  still: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!active) return;
    let id = 0;
    const start = performance.now();
    function tick(t: number) {
      const f = still ? 1 : Math.min(1, (t - start) / 2500);
      ref.current!.textContent =
        "₹" + Math.round(241000 * (1 - (1 - f) ** 3)).toLocaleString("en-IN");
      if (f < 1) id = requestAnimationFrame(tick);
    }
    tick(start);
    return () => cancelAnimationFrame(id);
  }, [active, still]);
  return (
    <div className="big counter" ref={ref}>
      ₹2,41,000
    </div>
  );
}
export function Wish({ active }: { active: boolean }) {
  const [time, set] = useState(false),
    [made, wish] = useState(false);
  useEffect(() => {
    if (!active) return;
    const id = setTimeout(() => set(true), 2200);
    return () => clearTimeout(id);
  }, [active]);
  return (
    <>
      <div className="clock" key={+time}>
        {time ? c[2061] : c[2055]}
      </div>
      {time && active && (
        <div className="shower">
          {Array.from({ length: 14 }, (_, i) => (
            <i
              key={i}
              style={{
                top: i * 6 + "%",
                left: ((i * 31) % 100) + "%",
                animationDelay: i * 0.35 + "s",
              }}
            />
          ))}
        </div>
      )}
      <Text a={2075} b={2121} />
      <button
        className={"wish " + (made ? "made" : "")}
        aria-label="Make a wish"
        onClick={() => wish(true)}
      >
        <Star />
      </button>
      {made && (
        <div className="wishes">
          <Text a={2134} b={2171} />
        </div>
      )}
    </>
  );
}
export function Letter({ open, show }: { open: boolean; show: () => void }) {
  return (
    <>
      <Text a={2442} />
      <button
        className={"envelope " + (open ? "opened" : "")}
        onClick={show}
        aria-expanded={open}
      >
        <span>
          To Rakhi <s>{c[2434]}</s>
          <br />
          {c[2438]}
        </span>
        <Butterfly />
        {c[2444]}
      </button>
      {open && (
        <article id="letter">
          {story.copy[2468].map((v, i) => (
            <p key={i}>{v}</p>
          ))}
          <Butterfly />
        </article>
      )}
    </>
  );
}

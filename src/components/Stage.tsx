import { Bouquet, Drift, Distance } from "./Details";
import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
import { characters } from "../config/characters";
import { quality } from "../config/performance";
import { Butterfly } from "./Sky";
const World = dynamic(() => import("./World"), { ssr: false });
export function Portrait({ lady }: { lady: boolean }) {
  const { skin, hair, coat, trim } = characters[+lady];
  return (
    <svg viewBox="0 0 180 245" height="90%" className="portrait" aria-hidden>
      <ellipse cx="90" cy="232" rx="61" ry="7" fill="#17122555" />
      {lady && (
        <path
          d="M30 46C9 92 40 108 15 161Q32 179 58 155L111 154Q144 179 160 160C130 123 178 80 145 39Z"
          fill={hair}
        />
      )}
      <path
        d="M68 171L66 222M112 171L114 222"
        stroke="#27283a"
        strokeWidth={lady ? 21 : 30}
      />
      <path d="M47 228q2-27 34-11v13H47m53 0v-13q32-16 34 11Z" fill={trim} />
      <path
        d={
          lady
            ? "M54 197Q76 146 54 122L90 109L126 122Q104 146 127 197Z"
            : "M49 186Q47 98 90 104Q133 98 131 186Z"
        }
        fill={coat}
      />
      <path
        d="M54 129Q42 137 39 167M126 129Q144 142 156 109"
        fill="none"
        stroke={coat}
        strokeWidth={lady ? 16 : 22}
        strokeLinecap="round"
      />
      <g fill={skin}>
        <circle cx="39" cy="172" r="10" />
        <circle cx="157" cy="101" r="10" />
      </g>
      <path
        d={
          lady
            ? "M119 119Q106 139 77 143L64 191M58 190H122"
            : "M62 123Q96 148 121 121M82 132v22m14-22v22"
        }
        fill="none"
        stroke={trim}
        strokeWidth="4"
      />
      <g className="nod">
        <rect x="32" y="17" width="116" height="107" rx="50" fill={skin} />
        <path
          d={
            lady
              ? "M32 79Q3 4 93 9Q163 7 146 77Q133 62 94 32Q50 64 32 79"
              : "M32 77Q19 54 26 31L15 21 44 22 34 9 66 14Q163 -10 147 74L124 39Q112 51 74 56L86 45Q53 56 46 47Z"
          }
          fill={hair}
        />
        {[60, 120].map((x) => (
          <g key={x}>
            <path
              d={"M" + (x - 11) + " 63q9 -6 20 0"}
              fill="none"
              stroke={hair}
              strokeWidth="4"
            />
            {lady && (
              <g
                transform={
                  "translate(" + x + " 79) scale(" + (x === 60 ? -1 : 1) + " 1)"
                }
              >
                <path
                  d="M-14 3Q0 -11 18 -8Q1 12 -14 3"
                  fill="white"
                  stroke={hair}
                  strokeWidth="2"
                />
              </g>
            )}
            <ellipse
              cx={x}
              cy="79"
              rx={lady ? 6 : 8}
              ry={lady ? 6 : 10}
              fill="#2e1923"
            />
            <circle cx={x - 2} cy="76" r="2.5" fill="white" />
            <ellipse cx={x} cy="96" rx="10" ry="5" fill="#ec8a78" />
          </g>
        ))}
        <path
          d="M79 101q11 11 22 0"
          fill="none"
          stroke="#7f3538"
          strokeWidth="3"
        />
      </g>
    </svg>
  );
}
export function Stage({
  n,
  phase,
  still,
}: {
  n: number;
  phase: boolean;
  still: boolean;
}) {
  const [web, set] = useState(false),
    [reaction, act] = useState({ chapter: 0, index: 0 });
  const tap = reaction.chapter === n ? reaction.index : 0;
  useEffect(() => {
    if (tap <= 0) return;
    const id = setTimeout(() => act({ chapter: n, index: -tap }), 2800);
    return () => clearTimeout(id);
  }, [n, tap]);
  useEffect(() => {
    if (quality() && window.WebGL2RenderingContext) {
      const c = document.createElement("canvas").getContext("webgl2");
      if (c) {
        c.getExtension("WEBGL_lose_context")?.loseContext();
        const id = requestAnimationFrame(() => set(true));
        return () => cancelAnimationFrame(id);
      }
    }
  }, []);
  const room = n === 2 || (n === 17 && !phase),
    lady =
      (n === 3 && phase) ||
      [9, 16].includes(n) ||
      ([12, 20].includes(n) && phase),
    split = [8, 13].includes(n);
  return (
    <div
      className={"stage s" + n + (phase ? " lit" : "") + (room ? " room" : "")}
      hidden={[0, 1, 7, 10, 14, 15, 19].includes(n)}
    >
      {room && (
        <>
          <div className="rain" />
          <div className="windowLight" />
        </>
      )}
      {split && (
        <>
          <Distance />
        </>
      )}
      {n === 6 && <div className="mount">₹2,41,000</div>}
      {n === 6 && phase && <Drift kind="celebrate" />}
      {n === 16 && <div className="mirror" />}
      <button
        className={"actor reaction" + tap}
        aria-label={lady ? "Rakhi" : "Vishal"}
        onClick={() => act({ chapter: n, index: (Math.abs(tap) % 6) + 1 })}
      >
        {web ? (
          <World
            {...{
              n,
              phase,
              tap,
              still: still || [0, 1, 7, 10, 14, 15, 19].includes(n),
            }}
            fail={() => set(false)}
          />
        ) : (
          <div className="fallback">
            {room && <span>📺</span>}
            <Portrait lady={lady} />
            {split && <Portrait lady />}
          </div>
        )}
        {tap >= 4 && <b>{["♥", "💻", "Thank you, Ma'am!"][tap - 4]}</b>}
      </button>
      {n === 3 && !phase && <div className="phone">✦ Reddit</div>}
      {n === 4 && (
        <>
          <div className="stone">₹53,000</div>
          {phase && <Drift kind="shards" />}
          {phase && <div className="sprout">✿ ❀ ✿</div>}
        </>
      )}
      {n === 9 && <div className="laser" />}
      {n === 17 && phase && (
        <div className="flock">
          {Array.from({ length: 36 }, (_, i) => (
            <span
              key={i}
              style={{
                left: ((i * 37) % 100) + "%",
                animationDelay: i * 0.11 + "s",
              }}
            >
              <Butterfly />
            </span>
          ))}
        </div>
      )}
      {n === 20 && !phase && <Bouquet />}
    </div>
  );
}

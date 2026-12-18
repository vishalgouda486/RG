import { useEffect, useRef } from "react";
import { quality, counts } from "../config/performance";
export function Sky({ still, started }: { still: boolean; started: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d")!;
    let w = 0,
      h = 0,
      id = 0,
      last = 0,
      start = performance.now();
    const rand = Math.random,
      stars = Array.from({ length: counts[quality()] }, () => [
        rand(),
        rand(),
        rand() ** 4,
        rand() * 9,
      ]);
    let sparks: number[][] = [];
    function pointer(e: PointerEvent) {
      if (!still && sparks.length < 100)
        sparks.push([e.clientX, e.clientY, 1, rand() * 2 - 1]);
    }
    function draw(t: number) {
      if (!still) id = requestAnimationFrame(draw);
      if (t - last < 32 && !still) return;
      last = t;
      ctx.clearRect(0, 0, w, h);
      const burst = started && !still ? Math.max(0, 1 - (t - start) / 1550) : 0;
      ctx.fillStyle = ctx.strokeStyle =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--star")
          .trim() || "white";
      for (const [a, b, s, k] of stars) {
        const x = (a - 0.5) * w * (1 + burst * 3 * s) + w / 2,
          y =
            (((b - t * 0.000002 * (1 + s) + 100000) % 1) - 0.5) *
              h *
              (1 + burst * 4) +
            h / 2;
        ctx.globalAlpha =
          (0.45 + 0.31 * Math.sin(t * 0.001 + k * 4)) *
          (started
            ? 1
            : Math.min(1, (0.94 - b) * 4 + 0.05) > 0
              ? Math.min(1, (0.94 - b) * 4 + 0.05)
              : 0);
        ctx.beginPath();
        ctx.arc(x, y, 0.44 + 1.13 * s + burst * 2, 0, 7);
        ctx.fill();
        if (s > 0.94) {
          ctx.fillRect(x - 0.38, y - 5, 0.76, 10);
          ctx.fillRect(x - 4, y - 0.4, 8, 0.8);
        }
      }
      for (const p of sparks) {
        ctx.globalAlpha = p[2];
        ctx.fillRect(p[0], p[1], 2, 2);
        p[1] -= 1;
        p[0] += p[3];
        p[2] -= 0.04;
      }
      sparks = sparks.filter((p) => p[2] > 0);
    }
    function size() {
      w = innerWidth;
      h = innerHeight;
      canvas.width = w * 1.5;
      canvas.height = h * 1.5;
      ctx.scale(1.5, 1.5);
      if (still) draw(0);
    }
    size();
    if (!still) draw(100);
    window.addEventListener("resize", size);
    window.addEventListener("pointermove", pointer);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", size);
      window.removeEventListener("pointermove", pointer);
    };
  }, [still, started]);
  return (
    <canvas
      ref={ref}
      className="fixed inset-0 w-full h-full pointer-events-none"
      aria-hidden
    />
  );
}
export function Star() {
  return (
    <svg viewBox="0 0 120 120" className="star" aria-hidden>
      <path
        fill="currentColor"
        d="M60 0 Q63 54 71 52 L91 29 68 54 Q68 57 120 60 Q68 63 68 66 L91 91 66 68 Q63 68 60 120 Q57 68 54 68 L29 91 52 66 Q52 63 0 60 Q52 57 52 54 L29 29 54 52 Q57 52 60 0"
      />
    </svg>
  );
}
export function Butterfly() {
  return (
    <svg viewBox="-50 -40 100 80" width="54" aria-hidden>
      <path stroke="#ffe8a7" fill="none" d="M-12 -21Q0 -17 0 2Q1 -18 12 -21" />
      <ellipse rx="2.2" ry="13" fill="#71421f" />
      {[-1, 1].map((i) => (
        <g key={i} transform={"scale(" + i + " 1)"}>
          <g className="wing">
            <path
              fill="#ffcf61"
              stroke="#fff5b8"
              d="M-2 4C-9 -14 -32 -37 -47 -32Q-49 -17 -40 -11Q-41 1 -24 4Q-39 10 -32 17Q-31 26 -24 25L-24 32Q-18 26 -14 27Q-5 23 -2 4Z"
            />
            <path
              stroke="#884318"
              strokeWidth="1.5"
              fill="none"
              d="M0 6L-40 -24M0 6L-39 -10M0 6L-23 4M0 6L-21 23M0 6L-11 22M0 3Q0 -13 -10 -14"
            />
          </g>
        </g>
      ))}
    </svg>
  );
}
export function Watcher() {
  return (
    <svg className="watcher" viewBox="0 0 230 125" aria-hidden>
      <path
        fill="#050505"
        d="M0 125V85L53 77 92 68 129 79 161 81 182 89 213 94 230 125Z"
      />
      <path
        fill="#080808"
        stroke="#888"
        strokeWidth=".7"
        d="M92 75Q86 62 97 42L94 38Q96 32 105 31L103 26 98 24 100 21 96 20 99 16 98 11 104 12 105 7 109 9Q117 4 124 11L129 10 126 15 130 16 125 19 125 26 120 32 124 38 132 54 144 45Q151 41 154 49L159 78 168 83Q170 88 150 85L144 61 128 79Z"
      />
      <path
        fill="#181818"
        stroke="#777"
        strokeWidth=".6"
        d="M95 38Q112 35 122 31Q131 38 109 49Z M129 63L148 51 151 55 137 69 M105 62L96 71 118 68"
      />
    </svg>
  );
}

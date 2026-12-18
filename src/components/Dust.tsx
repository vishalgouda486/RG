import { useEffect, useRef } from "react";
import { quality } from "../config/performance";
// Sample the letterforms locally. The accessible HTML stays in place under the dust.
export function Dust({
  n,
  phase,
  still,
}: {
  n: number;
  phase: boolean;
  still: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!,
      ctx = cv.getContext("2d")!;
    if (!phase || still || ![3, 4, 6, 17].includes(n)) return;
    const target = document.querySelector<HTMLElement>(
      '[data-line="' +
        ({ 3: 900, 4: 1014, 6: 1213, 17: 2269 } as Record<number, number>)[n] +
        '"]',
    )!;
    const w = (cv.width = innerWidth),
      h = (cv.height = innerHeight);
    const area = target.getBoundingClientRect(),
      size = parseFloat(getComputedStyle(target).fontSize);
    const word =
      n === 3 ? target.innerText : n === 4 ? "Hope." : n === 6 ? "✧" : "✦";
    ctx.font = "italic 500 " + size + 'px "Cormorant Garamond"';
    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(word, w / 2, size);
    const height = Math.min(h, Math.ceil(size * 2)),
      mask = ctx.getImageData(0, 0, w, height);
    const density=0.25+0.23*quality();
    const pts: number[][] = [],
      r = Math.random;
    for (let i = 3; i < mask.data.length; i += 4)
      if (mask.data[i] > 90 && r() < density)
        pts.push([
          (Math.floor(i / 4) % w) - w / 2,
          Math.floor(i / (4 * w)) - size,
          r() * w - w / 2,
          r() * h - h / 2,
          r() * 1.5 + 0.45,
        ]);
    let frame = 0;
    const start = performance.now(),
      offset = area.top + scrollY + area.height / 2;
    function tick(t: number) {
      const f = Math.min(1, (t - start) / 3100),
        g = n === 3 ? Math.pow(Math.max(0, 1 - f * 1.6), 3) : 1 - (1 - f) ** 3;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#ffdf85";
      ctx.globalAlpha = Math.max(0, Math.min(1, 4 * (1 - f), f * 13));
      for (const [x, y, dx, dy, z] of pts)
        ctx.fillRect(
          area.left + area.width / 2 + x + g * dx,
          offset - scrollY + y + g * dy,
          z,
          z,
        );
      if (f < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, w, h);
    };
  }, [n, phase, still]);
  return (
    <canvas
      ref={ref}
      aria-hidden
      className="fixed inset-0 pointer-events-none z-10"
    />
  );
}

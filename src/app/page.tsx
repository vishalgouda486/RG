"use client";
import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import content from "../data/story.json";
import { Sky, Butterfly } from "../components/Sky";
import { Dust } from "../components/Dust";
import { Stage } from "../components/Stage";
import { Intro, Controls } from "../components/Intro";
import {
  Text,
  c,
  lines,
  Garden,
  Note,
  Letter,
  Book,
  Game,
  Scanner,
  Counter,
  Laptop,
  Wish,
} from "../components/Memories";
const accent = [
  "",
  "",
  "",
  "#211d18",
  "#392834",
  "#382438",
  "#191931",
  "#142536",
  "#64415d",
  "#102530",
  "#fee2c9",
  "#fbdfc7",
  "#ffcebf",
  "#493b65",
  "#151635",
  "#121430",
  "#372d58",
  "#17191e",
  "#ffbc9c",
  "#472938",
  "#ffe9ae",
];
const cues: Record<number, number> = {
  3: 900,
  4: 1014,
  5: 1101,
  6: 1213,
  12: 1872,
  17: 2269,
  18: 2399,
  20: 2721,
};
export default function Home() {
  const [start, begin] = useState(false),
    [still, reduce] = useState(false),
    [n, scene] = useState(0),
    [max, unlock] = useState(1),
    [phase, change] = useState(false),
    [secret, note] = useState(0),
    taps = useRef(0),
    [letter, open] = useState(false),
    [final, end] = useState(false),
    [ps, drop] = useState(false),
    [real, clock] = useState(false);
  useEffect(() => {
    const raf = requestAnimationFrame(() =>
      reduce(matchMedia("(prefers-reduced-motion: reduce)").matches),
    );
    let seen = false,
      timeout: ReturnType<typeof setTimeout>;
    function check() {
      const d = new Date(),
        yes = d.getHours() % 12 === 11 && d.getMinutes() === 11;
      if (yes && !seen) {
        clock(true);
        timeout = setTimeout(() => clock(false), 9500);
      }
      seen = yes;
    }
    check();
    const id = setInterval(check, 5000);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(id);
      clearTimeout(timeout);
    };
  }, []);
  useEffect(() => {
    if (n === 20 && phase) {
      const id = setTimeout(() => drop(true), 4200);
      return () => clearTimeout(id);
    }
  }, [n, phase]);
  useEffect(() => {
    if (!start) return;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    const sections = Array.from(document.querySelectorAll("section"));
    const progress = document.querySelector<HTMLElement>(".progress")!;
    const marks = sections.map((el, i) =>
      el.querySelector<HTMLElement>('[data-line="' + cues[i + 1] + '"]'),
    );
    const visibility = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          entry.target.classList.toggle("inView", entry.isIntersecting);
      },
      { rootMargin: "30% 0px" },
    );
    sections.forEach((el) => visibility.observe(el));
    // Layout offsets exclude the animated text transforms. Recalculate only
    // after layout changes, never while the browser toolbar slides in/out.
    let tops: number[] = [],
      heights: number[] = [],
      triggers: number[] = [];
    let prev = -1,
      was = false,
      frame = 0,
      viewHeight = innerHeight,
      viewWidth = innerWidth;
    function track() {
      frame = 0;
      const y = scrollY;
      let j = sections.length - 1;
      while (j > 0 && tops[j] > y + viewHeight * 0.56) j--;
      const a = j + 1,
        phaseOn = y + viewHeight * 0.84 > triggers[j];
      if (a !== prev || phaseOn !== was) {
        scene(a);
        change(phaseOn);
        unlock((v) => Math.max(a, v));
        prev = a;
        was = phaseOn;
      }
      const ratio = Math.min(
        1,
        Math.max(0, (y + viewHeight * 0.55 - tops[j]) / heights[j]),
      );
      progress.style.setProperty(
        "--progress",
        ((j + ratio) * 5).toFixed(3) + "%",
      );
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(track);
    }
    function measure() {
      tops = sections.map((s) => s.offsetTop);
      heights = sections.map((s) => s.offsetHeight);
      triggers = marks.map((m, i) => (m ? tops[i] + m.offsetTop : Infinity));
      cancelAnimationFrame(frame);
      track();
    }
    function resize() {
      if (
        innerWidth === viewWidth &&
        matchMedia("(pointer:coarse)").matches &&
        Math.abs(innerHeight - viewHeight) < viewHeight * 0.23
      )
        return;
      viewHeight = innerHeight;
      viewWidth = innerWidth;
      measure();
    }
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    const ctx = gsap.context(() => {
      if (!still) {
        gsap.utils.toArray<HTMLElement>("section h2,.big,.lead").forEach((el) =>
          gsap.from(el, {
            scrollTrigger: {
              trigger: el,
              start: "top 98%",
              end: "top 76%",
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
            y: 28,
            clipPath: "inset(0 0 98% 0)",
          }),
        );
      }
    });
    const ob = new ResizeObserver(() => {
      measure();
      ScrollTrigger.refresh();
    });
    sections.forEach((el) => ob.observe(el));
    return () => {
      ctx.revert();
      ob.disconnect();
      visibility.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
    };
  }, [start, still, final]);
  const bright = [10, 11, 12, 18, 20].includes(n) || (n === 17 && phase);
  function jump(i: number) {
    document.getElementById("s" + i)?.scrollIntoView();
  }
  function reset() {
    window.scrollTo(0, 0);
    begin(false);
    scene(0);
    unlock(1);
    open(false);
    end(false);
    drop(false);
    taps.current = 0;
    change(false);
  }
  const chapters = [
    <div className="title" key="title">
      <div className="ornament">✧</div>
      <h1>{c[728]}</h1>
      <div className="hand">{c[732]}</div>
      <p>{c[734]}</p>
      <small>{c[738]} ↓</small>
    </div>,
    <>
      <Text a={767} b={781} />
      <div className="papers">
        <Text a={787} b={797} />
      </div>
      <Text a={803} b={820} />
      <Text a={825} b={845} />
    </>,
    <>
      <Text a={873} b={894} />
      <Text a={900} b={928} />
    </>,
    <>
      <Text a={947} b={1000} />
      <Text a={1014} b={1021} />
    </>,
    <>
      <Text a={1039} b={1084} />
      <Laptop />
      <Text a={1101} b={1112} />
    </>,
    <>
      <Text a={1149} b={1197} />
      <Counter active={n === 6 && phase} still={still} />
      <Text a={1213} b={1221} />
      <Text a={1225} b={1242} />
    </>,
    <>
      <Text a={1265} b={1269} />
      <Garden />
      <Text a={1364} b={1368} />
    </>,
    <>
      <Text a={1394} b={1400} />
      <Text a={1402} b={1418} />
      <div className="messages">
        <Text a={1429} b={1437} />
      </div>
      <Text a={1444} b={1456} />
    </>,
    <>
      <Text a={1468} />
      <Scanner />
      <Text a={1564} b={1583} />
    </>,
    <>
      <Text a={1609} b={1615} />
      <Garden flowers />
    </>,
    <>
      <Text a={1741} b={1748} />
      <Book />
    </>,
    <>
      <Game />
      <Text a={1872} b={1884} />
    </>,
    <>
      <Text a={1912} b={1931} />
      <Text a={1935} b={1955} />
      <Text a={1958} b={1977} />
    </>,
    <>
      <button
        className="infinity"
        aria-label="Little star"
        onClick={() => note(2788)}
      >
        <svg viewBox="0 0 300 130">
          <path d="M150 65C310 -118 310 248 150 65S-10 248 150 65Z" />
        </svg>
        ✦
      </button>
      <Text a={1997} b={2033} />
    </>,
    <Wish key="wish" active={n === 15} />,
    <>
      <div className="hand">
        {lines(2189, 2205)
          .map((i) => c[i])
          .join(" ")}
      </div>
      <Text a={2209} b={2235} />
    </>,
    <>
      <Text a={2255} b={2269} />
      <Text a={2315} b={2339} />
    </>,
    <Text key="bond" a={2356} b={2407} />,
    <>
      <Letter open={letter} show={() => open(true)} />
      {letter && (
        <button
          className="pill"
          onClick={() => {
            end(true);
            requestAnimationFrame(() => jump(20));
          }}
        >
          {c[2675]}
        </button>
      )}
    </>,
    <>
      <Text a={2691} b={2705} />
      <span className="tissue" aria-hidden>
        ♡
      </span>
      <Text a={2709} b={2715} />
      <Text a={2721} b={2735} />
      <button className="pill" onClick={reset}>
        {c[2742]}
      </button>
      <button
        className="pill"
        onClick={() => document.getElementById("letter")?.scrollIntoView()}
      >
        {c[2744]}
      </button>
      {ps && <div className="hand ps">{c[2826]}</div>}
    </>,
  ];
  return (
    <main
      data-n={n}
      className={
        (still ? "still " : "") +
        (bright ? "bright " : "") +
        (n < 3 ? "mono " : "") +
        (phase ? "after" : "")
      }
      style={
        {
          "--sky": n === 17 && phase ? "#b5e2ed" : accent[n] || "#080808",
        } as React.CSSProperties
      }
    >
      <div className="back" />
      <div className="scenery" />
      <div className="meadow" />
      <div className="town" />
      <div className="cosmos" />
      {n === 17 && phase && <div className="sunrise" />}
      <Sky still={still} started={start} flock={n === 17 && phase} />
      <Controls {...{ n, max, still, jump }} toggle={() => reduce(!still)} />
      {!start ? (
        <Intro begin={() => begin(true)} />
      ) : (
        <>
          <div className="progress" />
          {n === 18 && (
            <div className="companion">
              <Butterfly />
            </div>
          )}
          <Dust {...{ n, phase, still }} />
          <Stage {...{ n, phase, still }} />
          {n >= 3 && (
            <button
              className="guide"
              aria-label="Golden butterfly"
              onClick={() => {
                if (++taps.current % 5 === 0) note(2771);
              }}
            >
              <Butterfly />
              {[1, 2, 3, 4, 5].map((i) => (
                <i key={i} style={{ animationDelay: i * 0.32 + "s" }} />
              ))}
            </button>
          )}
          {chapters.slice(0, final ? 20 : 19).map((el, i) => (
            <section
              key={i}
              id={"s" + (i + 1)}
              className={
                i === 0 || [7, 10, 14, 15, 19].includes(i + 1) ? "wide" : ""
              }
            >
              <div className="copy">
                {i > 0 && (
                  <>
                    <small>✦　{String(i + 1).padStart(2, "0")}　✦</small>
                    <h2>{content.names[i]}</h2>
                  </>
                )}
                {el}
              </div>
            </section>
          ))}
        </>
      )}
      {secret > 0 && (
        <Note close={() => note(0)}>
          <div className="hand">
            <Text a={secret} b={secret === 2771 ? 2780 : 2795} />
          </div>
        </Note>
      )}
      {real && (
        <div role="status" className="time">
          <i className="meteor" />
          {c[2839]} {c[2841]}
        </div>
      )}
    </main>
  );
}

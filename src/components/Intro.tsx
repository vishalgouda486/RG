import { Crescent } from "./Details";
import { useState } from "react";
import content from "../data/story.json";
import { Portrait } from "./Stage";
import { Star, Watcher } from "./Sky";
import { Text, c, Note } from "./Memories";
export function Intro({ begin }: { begin: () => void }) {
  const [i, set] = useState(0);
  const groups = [
    [673],
    [677, 681],
    [685, 693],
    [700, 702],
    [705, 707],
    [709, 713],
  ];
  return (
    <div className="intro">
      <Watcher />
      <Crescent />
      <i className="meteor" />
      <i className="meteor second" />
      <div className="greeting" key={i} aria-live="polite">
        {i === 2 ? (
          <div className="mini">
            <Portrait lady={false} />
          </div>
        ) : (
          <div className="ornament">✧</div>
        )}
        {i === 0 ? (
          <h1 aria-label={c[673]}>
            Heyyyy
            <br />
            <em>Rakhi Ma&apos;am...</em>
            <svg className="heart" viewBox="0 0 64 64" aria-hidden>
              <path
                d="M30 56C24 44 -6 27 6 14Q17 2 29 23C47 -10 73 10 47 36L26 58"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
          </h1>
        ) : (
          <div className="introText">
            <Text a={groups[i][0]} b={groups[i][1]} />
          </div>
        )}
        <button
          className="start"
          aria-label={c[717]}
          onClick={() => (i === 5 ? begin() : set(i + 1))}
        >
          <Star />
          <span>Touch the little star</span>
          <svg className="arrow" viewBox="0 0 60 55">
            <path
              d="M4 51Q46 47 29 9M23 23L28 7 44 14"
              stroke="currentColor"
              fill="none"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
      {i > 0 && (
        <button className="skip" onClick={begin}>
          Skip intro →
        </button>
      )}
    </div>
  );
}
export function Controls({
  n,
  max,
  still,
  toggle,
  jump,
}: {
  n: number;
  max: number;
  still: boolean;
  toggle: () => void;
  jump: (i: number) => void;
}) {
  const [menu, set] = useState(false);
  return (
    <>
      <header>
        <button onClick={() => set(true)} aria-label="Chapters">
          <svg viewBox="0 0 26 26">
            <path d="M13 7Q8 4 2 5V21Q8 20 13 23Q18 20 24 21V5Q18 4 13 7V23" />
          </svg>
          <small>
            {String(n || 1).padStart(2, "0")} <span>/ 20</span>
          </small>
        </button>
        <button
          aria-label="Reduce motion"
          aria-pressed={still}
          title={still ? "Resume motion" : "Reduce motion"}
          onClick={toggle}
        >
          <svg viewBox="0 0 24 24">
            {still ? (
              <path d="M7 4L20 12 7 20Z" />
            ) : (
              <path d="M9 6V18M15 6V18" />
            )}
          </svg>
        </button>
      </header>
      {menu && (
        <Note close={() => set(false)}>
          <h3>Chapters</h3>
          {content.names.map((s, i) => (
            <button
              className="chapter"
              key={s}
              disabled={i >= max}
              onClick={() => {
                set(false);
                jump(i + 1);
              }}
            >
              {String(i + 1).padStart(2, "0")}　{s}
            </button>
          ))}
        </Note>
      )}
    </>
  );
}

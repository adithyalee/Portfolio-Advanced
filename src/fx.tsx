import { useEffect, useRef, useState, type ReactNode } from "react";

// Pointer effects stay off on touch, reduced motion, data saver and weak devices.
function canMove() {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return (
    matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches &&
    !nav.connection?.saveData &&
    (nav.deviceMemory ?? 8) > 4 &&
    nav.hardwareConcurrency > 4
  );
}

// Each letter turns toward the cursor.
export function FollowText({ lines, id }: { lines: string[]; id: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const h = ref.current;
    if (!h || !canMove()) return;
    const letters = [...h.querySelectorAll<HTMLElement>(".ch")];
    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const clamp = (v: number) => Math.max(-1, Math.min(1, v / 500));
        const turns = letters.map((el) => {
          const r = el.getBoundingClientRect();
          return `rotateY(${clamp(e.clientX - r.x - r.width / 2) * 22}deg) rotateX(${clamp(e.clientY - r.y - r.height / 2) * -16}deg)`;
        });
        letters.forEach((el, i) => (el.style.transform = turns[i]));
      });
    };
    addEventListener("pointermove", move, { passive: true });
    return () => {
      removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <h2 id={id} ref={ref} className="follow" aria-label={lines.join(" ")}>
      {lines.map((line) => (
        <span className="line" aria-hidden="true" key={line}>
          {line.split(" ").map((word, w) => (
            <span className="word" key={w}>
              {[...word].map((c, i) => <span className="ch" key={i}>{c}</span>)}
            </span>
          ))}
        </span>
      ))}
    </h2>
  );
}

// A round button that leans toward the cursor.
export function Magnetic({ href, children }: { href: string; children: ReactNode }) {
  const ref = useRef<HTMLAnchorElement>(null);
  return (
    <a
      className="magnet"
      href={href}
      ref={ref}
      onPointerMove={(e) => {
        if (!canMove() || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        ref.current.style.translate = `${(e.clientX - r.x - r.width / 2) * 0.25}px ${(e.clientY - r.y - r.height / 2) * 0.25}px`;
      }}
      onPointerLeave={() => ref.current && (ref.current.style.translate = "")}
    >
      {children}
    </a>
  );
}

export type Project = {
  title: string;
  summary: string;
  points: string[];
  stack: string[];
  flow: string[];
  repo?: string;
  live?: string;
};

// Large colour cards that stack on top of each other while scrolling.
export function FeaturedList({ items }: { items: Project[] }) {
  return (
    <div className="stack">
      {items.map((p, i) => (
        <article className={`feature tone-${i}`} key={p.title} style={{ top: `${6 + i * 1.25}rem` }}>
          <div>
            <p className="summary">{p.summary}</p>
            <h3>{p.title}</h3>
            <ul className="points">{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
            <ul className="chips" aria-label="Stack">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="who-links">
              {p.live && <a className="pill pill-white" href={p.live} target="_blank" rel="noreferrer">Live site ↗</a>}
              {p.repo && <a className="pill" href={p.repo} target="_blank" rel="noreferrer">GitHub ↗</a>}
            </div>
          </div>
          <ol className="flow" aria-label="How it works">{p.flow.map((d) => <li key={d}>{d}</li>)}</ol>
        </article>
      ))}
    </div>
  );
}

// Filterable grid of the other repositories.
export function MoreProjects({ items }: { items: string[][] }) {
  const [filter, setFilter] = useState("All");
  const [all, setAll] = useState(false);
  const matching = items.filter((p) => filter === "All" || p[1] === filter);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {["All", "AI", "Backend", "Web"].map((c) => (
          <button type="button" key={c} aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>
        ))}
      </div>
      <div className="grid">
        {(all ? matching : matching.slice(0, 4)).map(([name, cat, text, stack, repo]) => (
          <a className={`card cat-${cat}`} key={name} href={`https://github.com/adithyalee/${repo}`} target="_blank" rel="noreferrer">
            <span className="tag">{cat}</span>
            <h3>{name}</h3>
            <p>{text}</p>
            <small>{stack}</small>
          </a>
        ))}
      </div>
      {matching.length > 4 && (
        <button type="button" className="show-all" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? "Show fewer" : `Show all ${matching.length} projects`}
        </button>
      )}
    </>
  );
}

const GREETINGS = ["Hello", "Bonjour", "Namaste", "Hola", "Ciao", "Olá", "Hallo", "Hello"];

// Quick opening curtain. CSS removes it on its own, so it can never get stuck.
export function Loader() {
  const [i, setI] = useState(0);
  const [skip] = useState(() => window.location.hash !== "" || window.location.search.includes("sent"));
  useEffect(() => {
    const id = setInterval(() => setI((n) => Math.min(n + 1, GREETINGS.length - 1)), 110);
    return () => clearInterval(id);
  }, []);
  return skip ? null : (
    <div className="loader" aria-hidden="true">
      <span>• {GREETINGS[i]}</span>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

const NUMERALS = ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十"];

type Phase = "box" | "shaking" | "rising" | "open";

// Any slip except the one just read, so "Draw again" always changes the quote.
function pickSlip(current: number | null, count: number) {
  if (current === null || count < 2) return Math.floor(Math.random() * count);
  const i = Math.floor(Math.random() * (count - 1));
  return i >= current ? i + 1 : i;
}

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Omikuji({ quotes }: { quotes: string[] }) {
  const [phase, setPhase] = useState<Phase>("box");
  const [slip, setSlip] = useState<number | null>(null);
  const timers = useRef<number[]>([]);
  const slipRef = useRef<HTMLElement>(null);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const open = (index: number) => {
    clearTimers();
    setSlip(index);
    setPhase("open");
  };

  const draw = () => {
    clearTimers();
    const next = pickSlip(slip, quotes.length);
    setSlip(next);
    if (prefersReducedMotion()) return open(next);
    setPhase("shaking");
    timers.current.push(
      window.setTimeout(() => setPhase("rising"), 950),
      window.setTimeout(() => setPhase("open"), 1550),
    );
  };

  useEffect(() => clearTimers, []);

  // Keys 1–N open a slip directly; Escape puts it back in the box.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const n = Number(e.key);
      if (Number.isInteger(n) && n >= 1 && n <= quotes.length) open(n - 1);
      else if (e.key === "Escape") {
        clearTimers();
        setPhase("box");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [quotes.length]);

  useEffect(() => {
    if (phase === "open") slipRef.current?.focus({ preventScroll: true });
  }, [phase, slip]);

  if (phase === "open" && slip !== null) {
    return (
      <article
        key={slip}
        ref={slipRef}
        tabIndex={-1}
        aria-labelledby="slip-title"
        className="slip unfold relative w-full max-w-[30rem] bg-paper px-7 pt-6 pb-5 text-sumi sm:px-10 sm:pt-8 sm:pb-6"
      >
        <p aria-hidden="true" className="mb-4 bg-shu py-1 text-center font-brush text-lg tracking-[0.6em] text-paper">
          御神籤
        </p>
        <header className="flex items-end justify-between gap-4 border-b border-shu/70 pb-3">
          <h2 id="slip-title" className="font-brush text-[2.6rem] leading-none sm:text-5xl">
            <span aria-hidden="true">第{NUMERALS[slip]}番</span>
            <span className="sr-only">Fortune {slip + 1}</span>
          </h2>
          <p className="pb-1 text-sm tabular-nums text-shu">
            No. {slip + 1} of {quotes.length}
          </p>
        </header>

        <blockquote className="py-7 sm:py-9">
          <p className="text-[clamp(1.45rem,1.1rem+1.6vw,2.1rem)] leading-[1.42] text-pretty">
            {quotes[slip]}
          </p>
        </blockquote>

        <footer className="flex items-center justify-between gap-4 border-t border-shu/70 pt-3">
          <button
            type="button"
            onClick={draw}
            className="cursor-pointer text-base text-shu underline decoration-1 underline-offset-[6px] transition-colors hover:text-sumi"
          >
            Draw again
          </button>
          <p className="text-sm text-sumi/70 pointer-coarse:hidden">
            Keys 1–{quotes.length}
          </p>
        </footer>
      </article>
    );
  }

  const busy = phase !== "box";
  return (
    <div className="flex flex-col items-center gap-7">
      <button
        type="button"
        onClick={draw}
        disabled={busy}
        aria-label="Shake the box to draw a fortune"
        className="group cursor-pointer rounded-sm disabled:cursor-default"
      >
        <OmikujiBox phase={phase} />
      </button>
      <p aria-live="polite" className="text-base text-paper">
        {busy ? "Drawing…" : "Tap the box to draw"}
      </p>
    </div>
  );
}

function OmikujiBox({ phase }: { phase: Phase }) {
  return (
    <svg
      viewBox="0 -90 200 450"
      aria-hidden="true"
      className={`box-art h-[min(46dvh,24rem)] w-auto drop-shadow-[0_22px_28px_rgba(40,6,2,0.45)] transition-transform duration-300 group-hover:-translate-y-1 group-enabled:group-active:scale-[0.98] ${
        phase === "shaking" ? "shake" : ""
      }`}
    >
      {/* Numbered stick: hidden inside, rises through the hole on a draw */}
      <g className={`stick ${phase === "rising" ? "stick-up" : ""}`}>
        <rect x="93" y="60" width="14" height="150" rx="2" className="fill-bamboo" />
        <rect x="93" y="60" width="14" height="22" rx="2" className="fill-shu" />
      </g>

      {/* Hexagonal prism: left, front and right faces, then the top */}
      <polygon points="20,44 62,58 62,348 20,334" className="fill-lacquer-deep" />
      <polygon points="138,58 180,44 180,334 138,348" className="fill-lacquer-deep" />
      <rect x="62" y="58" width="76" height="290" className="fill-lacquer" />
      <polygon points="20,44 62,30 138,30 180,44 138,58 62,58" className="fill-lacquer-top" />
      <ellipse cx="100" cy="44" rx="10" ry="4.5" className="fill-[#050302]" />

      {/* Gold fittings */}
      <g className="fill-gold">
        <polygon points="20,62 62,76 138,76 180,62 180,66 138,80 62,80 20,66" />
        <polygon points="20,312 62,326 138,326 180,312 180,316 138,330 62,330 20,316" />
      </g>

      {/* 御神籤 (omikuji) brushed down the front face */}
      <g className="fill-gold font-brush" fontSize="46" textAnchor="middle">
        <text x="100" y="152">御</text>
        <text x="100" y="212">神</text>
        <text x="100" y="272">籤</text>
      </g>
    </svg>
  );
}

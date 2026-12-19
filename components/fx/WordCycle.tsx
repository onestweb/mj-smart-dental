"use client";

/* ==================================================================
   WORD CYCLE (after Framer "Motion Text FX")
   ------------------------------------------------------------------
   <WordCycle words={["Ngaka ya meno", "Dentist", "Tandarts"]} />

   One word at a time, in turn: the current word blurs and lifts away
   while the next comes up sharp from below, every 2.4 seconds. Screen
   readers hear all the words once; with reduced motion only the first
   word shows.
   ================================================================== */

import { useEffect, useState } from "react";

export default function WordCycle({ words, every = 2400, className = "" }: { words: string[]; every?: number; className?: string }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % words.length), every);
    return () => clearInterval(t);
  }, [words.length, every]);

  return (
    <span className={`relative inline-grid ${className}`}>
      <span className="sr-only">{words.join(", ")}</span>
      {words.map((w, k) => (
        <span
          key={w}
          aria-hidden
          className="col-start-1 row-start-1 transition-[opacity,transform,filter] duration-700 ease-site"
          style={{ opacity: k === i ? 1 : 0, transform: `translateY(${k === i ? 0 : k === (i - 1 + words.length) % words.length ? -60 : 60}%)`, filter: `blur(${k === i ? 0 : 8}px)` }}
        >
          {w}
        </span>
      ))}
    </span>
  );
}

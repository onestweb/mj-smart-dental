"use client";

/* ==================================================================
   BEFORE AND AFTER
   ------------------------------------------------------------------
   <BeforeAfter />  id="before-after"

   A big shop window with the treatment painted above it in sign
   lettering and arrows to change it. Drag across the window to
   compare. Real cases from
   published dental articles, not patients of this practice
   (lib/samples.ts).
   ================================================================== */

import { useState } from "react";
import Compare from "@/components/ui/compare/Compare";
import Credit from "@/components/ui/compare/Credit";
import { CASES } from "@/lib/samples";

export default function BeforeAfter({ start = 0 }: { start?: number }) {
  const [on, setOn] = useState(start);
  const go = (d: number) => setOn((n) => (n + d + CASES.length) % CASES.length);

  return (
    <section id="before-after" aria-labelledby="ba-h" className="bg-[var(--header-background)] py-section text-white">
      <div className="wrap">
        <h2 id="ba-h" className="text-[18px] font-bold text-[var(--on-dark)]">
          Before and after
        </h2>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <p aria-live="polite" className="f-head wide text-[clamp(2.2rem,7vw,6.6rem)] font-black uppercase leading-[0.9]">
            {CASES[on].name}
          </p>
          <div className="flex gap-2">
            {[-1, 1].map((d) => (
              <button key={d} type="button" onClick={() => go(d)} aria-label={d < 0 ? "Previous treatment" : "Next treatment"} className="grid size-14 place-items-center rounded-control bg-accent text-foreground transition-colors duration-300 hover:bg-white">
                <svg viewBox="0 0 24 24" className={`size-6 ${d < 0 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" aria-hidden="true">
                  <path d="M4 12h15M13 6l6 6-6 6" />
                </svg>
              </button>
            ))}
          </div>
        </div>
        <Compare key={CASES[on].id} item={CASES[on]} className="mt-8 aspect-[4/3] rounded-media sm:aspect-[2/1]" sizes="100vw" />
        <div className="mt-6 flex flex-wrap justify-between gap-x-10 gap-y-2">
          <p className="max-w-xl text-[18px] leading-[1.55]">{CASES[on].text}</p>
          <Credit item={CASES[on]} className="opacity-85" />
        </div>
      </div>
    </section>
  );
}

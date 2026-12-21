"use client";

/* ==================================================================
   FEES AND MEDICAL AID (About Us page)
   ------------------------------------------------------------------
   <PayWays />  id="ways"

   Two slabs side by side, FEES in teal and MEDICAL AID in navy, each
   with what to ask before a visit. No scheme or payment method is
   promised here until the practice confirms it. On desktop they push against each other:
   hovering one widens it. On phones they stack.

   TO CONFIRM: card payments, which medical aids, and whether the
   practice claims directly.
   ================================================================== */

import Reveal from "@/components/ui/reveal/Reveal";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const WAYS = [
  {
    word: "FEES",
    tone: "bg-brand text-white",
    lines: ["Message reception to ask what a consultation costs.", "After the examination, ask what each option costs.", "Ask which payment methods are available."],
  },
  {
    word: "MEDICAL AID",
    tone: "bg-header-background text-white",
    lines: ["Send reception the name of your scheme and plan.", "Ask what applies before your visit.", "Bring your card and ID with you."],
  },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function PayWays() {
  return (
    <Reveal id="ways" labelledBy="ways-h" className="py-section">
      <div className="wrap">
        <h2 id="ways-h" className="wide max-w-3xl text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold uppercase leading-[1]">
          Ask before you come
        </h2>
      </div>
      <div className="mt-12 flex flex-col gap-2 px-2 sm:px-3 lg:flex-row">
        {WAYS.map((w) => (
          <article key={w.word} data-up className={`group rounded-card p-8 transition-[flex-grow] duration-700 ease-site sm:p-12 lg:flex-1 lg:hover:flex-[1.4] ${w.tone}`}>
            <h3 className="wide text-[clamp(2.6rem,6.4vw,6rem)] font-extrabold leading-[0.9]">{w.word}</h3>
            <ul className="mt-10 grid max-w-md gap-5">
              {w.lines.map((l) => (
                <li key={l} className="flex gap-4 text-[18px]">
                  <span aria-hidden="true" className="mt-2.5 size-2.5 shrink-0 rounded-[2px] bg-accent" />
                  {l}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Reveal>
  );
}

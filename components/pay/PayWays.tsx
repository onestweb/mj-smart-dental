"use client";

/* ==================================================================
   CASH OR MEDICAL AID (pay page)
   ------------------------------------------------------------------
   <PayWays />  id="ways"

   The sign says "Cash and medical aids", so the page says it big: two
   slabs side by side, CASH in teal and MEDICAL AID in navy, each with
   the three things to know. On desktop they push against each other:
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
    word: "CASH",
    tone: "bg-brand text-white",
    lines: ["Ask for a quote on WhatsApp before you come in.", "You pay on the day, after the dentist has explained the cost.", "Card payments too, at reception."], // CONFIRM card
  },
  {
    word: "MEDICAL AID",
    tone: "bg-header-background text-white",
    lines: ["Bring your medical aid card and ID to the visit.", "Tell us your scheme when you book, so we can check your cover.", "Anything your plan doesn't cover is explained before treatment."], // CONFIRM schemes and claiming
  },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function PayWays() {
  return (
    <Reveal id="ways" labelledBy="ways-h" className="py-[clamp(4rem,9vw,7rem)]">
      <div className="wrap">
        <h2 id="ways-h" className="wide max-w-3xl text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold uppercase leading-[1]">
          Two ways to pay. No surprises in either.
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

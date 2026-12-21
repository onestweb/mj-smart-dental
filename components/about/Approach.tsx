"use client";

/* ==================================================================
   OUR APPROACH (About Us page)
   ------------------------------------------------------------------
   <Approach />  id="approach"

   Three words in the sign's wide capitals, set enormous. Each fills
   with colour from the left as it scrolls through the middle of the
   screen, with its one-line meaning underneath.
   ================================================================== */

import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";

const TEXT = "MJ Smart Dental is a general dental practice in Golden Heights, 64 Bok Street. A visit has three parts.";
const PARTS = [
  { word: "Say it", line: "Tell us what brought you in, in your own words." },
  { word: "See it", line: "The dentist examines you, and shows and explains what was found." },
  { word: "Choose", line: "Ask about the options and what they cost, then decide." },
];

export default function Approach() {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-ink]").forEach((el) => {
      gsap.fromTo(el, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top 85%", end: "top 45%", scrub: 0.4 } });
    });
  });

  return (
    <section ref={ref} id="approach" aria-labelledby="approach-h" className="overflow-hidden py-section">
      <div className="wrap">
        <h2 id="approach-h" className="wide text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold uppercase">
          How a visit works
        </h2>
        <p className="mt-5 max-w-xl text-[18px]">{TEXT}</p>
        <ol className="mt-12 grid gap-10">
          {PARTS.map((p) => (
            <li key={p.word}>
              <h3 className="wide relative w-fit text-[clamp(3rem,12vw,10rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em]">
                <span className="text-surface-hover">{p.word}</span>
                <span data-ink aria-hidden="true" className="absolute inset-0 text-brand">
                  {p.word}
                </span>
              </h3>
              <p className="mt-2 max-w-xl text-[clamp(1.1rem,1.7vw,1.4rem)] font-medium">{p.line}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

"use client";

/* ==================================================================
   WHAT WOULD YOU LIKE HELP WITH? (discovery)
   ------------------------------------------------------------------
   <Concerns />  id="concerns"

   Five full-width bars, like the panels of a street sign, that drive
   in from alternating sides as you scroll. Each names a concern in the
   visitor's words and leads to the treatments worth reading about
   (/treatments#toothache and so on). It never names a diagnosis: the
   line under the bars says what an examination is for.
   ================================================================== */

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { EXAM_NOTE } from "@/lib/content";

const TITLE = "What would you like help with?";
const BARS = [
  { id: "toothache", label: "Toothache", tone: "bg-header-background text-white" },
  { id: "sensitive", label: "Sensitive teeth", tone: "bg-brand text-white" },
  { id: "damaged", label: "Damaged tooth", tone: "bg-accent text-header-background" },
  { id: "missing", label: "Missing teeth", tone: "bg-surface text-header-background" },
  { id: "smile", label: "My smile", tone: "bg-header-background text-white" },
];

export default function Concerns() {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-bar]").forEach((b, i) => {
      gsap.fromTo(b, { xPercent: i % 2 ? 60 : -60 }, { xPercent: 0, ease: "none", scrollTrigger: { trigger: b.parentElement, start: "top 100%", end: "top 62%", scrub: 0.5 } });
    });
  });

  return (
    <section ref={ref} id="concerns" aria-labelledby="concerns-h" className="overflow-hidden py-section">
      <div className="wrap">
        <h2 id="concerns-h" className="wide text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold uppercase">
          {TITLE}
        </h2>
        <ul className="mt-10 grid gap-2">
          {BARS.map((b) => (
            <li key={b.id}>
              <Link href={`/treatments#${b.id}`} data-bar className={`group flex items-center justify-between gap-5 rounded-media px-5 py-5 sm:px-8 sm:py-6 ${b.tone}`}>
                <span className="wide text-[clamp(1.55rem,5.2vw,4.4rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.02em] transition-transform duration-500 ease-site group-hover:translate-x-3">{b.label}</span>
                <span aria-hidden="true" className="shrink-0 text-[clamp(1.5rem,3vw,2.6rem)] font-bold transition-transform duration-500 ease-site group-hover:translate-x-2">
                  &rarr;
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-xl text-[18px]">
          {EXAM_NOTE} Not sure where you fit?{" "}
          <a href="#book" className="font-bold text-brand underline underline-offset-4">
            Ask for an assessment
          </a>
          .
        </p>
      </div>
    </section>
  );
}

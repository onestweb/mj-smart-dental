"use client";

/* ==================================================================
   PATIENT REVIEWS
   ------------------------------------------------------------------
   <Reviews />  id="reviews"

   A street of shop signs. The section holds and the signs slide past
   sideways as you scroll, each one swinging level as it comes in.
   Entries are samples (lib/samples.ts).
   ================================================================== */

import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { REVIEWS } from "@/lib/samples";

const TONES = ["bg-brand text-white", "bg-[var(--header-background)] text-white", "bg-accent text-foreground", "bg-white text-foreground"];

export default function Reviews() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const track = root.querySelector<HTMLElement>("[data-track]");
    if (!track) return;
    const slide = gsap.fromTo(track, { x: 0 }, { x: () => -(track.scrollWidth - window.innerWidth), ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.4, invalidateOnRefresh: true } });
    track.querySelectorAll<HTMLElement>("[data-sign]").forEach((s, i) => {
      if (i) gsap.fromTo(s, { rotate: 7 }, { rotate: 0, transformOrigin: "50% 0%", ease: "none", scrollTrigger: { trigger: s, containerAnimation: slide, start: "left 110%", end: "left 45%", scrub: true } });
    });
  });

  return (
    <section ref={ref} id="reviews" aria-labelledby="reviews-h" className="bg-surface motion-safe:h-[320vh]">
      <div className="flex flex-col justify-center overflow-hidden py-section motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:py-16">
        <h2 id="reviews-h" className="wrap f-head wide w-full text-[clamp(2.2rem,6.4vw,6rem)] font-black uppercase leading-[0.9]">
          Word on the street
        </h2>
        <ul data-track className="mt-10 flex w-max gap-4 px-[var(--gutter)] motion-reduce:w-auto motion-reduce:flex-wrap">
          {REVIEWS.map((r, i) => (
            <li key={r.name} data-sign className={`flex min-h-[22rem] w-[min(82vw,34rem)] flex-col justify-between gap-8 rounded-card p-7 lg:min-h-[25rem] lg:p-10 ${TONES[i]}`}>
              <blockquote className="text-balance f-head text-[clamp(1.55rem,2.5vw,2.3rem)] font-extrabold leading-[1.12] tracking-[-0.015em]">{r.text}</blockquote>
              <div>
                <p className="text-[18px] font-bold">{r.name}</p>
                <p className="text-[15px]">{r.about}. Sample review</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

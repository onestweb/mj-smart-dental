"use client";

/* ==================================================================
   04 WHAT WE DO
   ------------------------------------------------------------------
   <Services />  id="services"

   The scroll card stack (after Framer "Scroll Card Stack"). "What we
   do" sits huge across the navy screen; as you scroll, one photo
   card after another rises from below and lands on the pile in the
   middle, each turned a few degrees differently, covering the words
   like notes dropped on a desk. Each card names a treatment and
   links to it on the "What we fix" page. On phones and without
   motion the cards are a simple column.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Treatments";
const ROW = [
  { id: "check-up", src: "/photos/mask-on.jpg", pos: "50% 35%", turn: -5 },
  { id: "cleaning", src: "/photos/smile-chair.jpg", pos: "40% 40%", turn: 4 },
  { id: "fillings", src: "/photos/expander.jpg", pos: "45% 40%", turn: -2 },
  { id: "extractions", src: "/photos/green-chair.jpg", pos: "50% 50%", turn: 6 },
  { id: "root-canal", src: "/photos/expander-up.jpg", pos: "50% 30%", turn: -6 },
  { id: "dentures", src: "/photos/coat-chair.jpg", pos: "50% 40%", turn: 3 },
  { id: "children", src: "/photos/coat-arms.jpg", pos: "50% 40%", turn: -3 },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Services() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const mm = gsap.matchMedia();
    mm.add("(min-height: 560px)", () => {
      const cards = root.querySelectorAll<HTMLElement>("[data-card]");
      gsap.set(cards, { yPercent: (i) => (i === 0 ? 0 : 160), rotate: (i) => ROW[i].turn * 2.4 });
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.querySelector("[data-stage]"), start: "top top", end: `+=${cards.length * 70}%`, scrub: 0.6, pin: true } });
      tl.to(root.querySelector("[data-word]"), { scale: 0.86, opacity: 0.55, ease: "none", duration: cards.length }, 0);
      cards.forEach((c, i) => {
        if (i === 0) return;
        tl.to(c, { yPercent: 0, rotate: ROW[i].turn, ease: "power2.out", duration: 1 }, i - 1);
      });
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} id="services" aria-labelledby="services-h" className="overflow-x-clip bg-header-background text-white">
      <div data-stage className="relative grid min-h-svh place-items-center overflow-hidden py-24">
        <h2 id="services-h" data-word className="f-head wide pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[clamp(3.4rem,14vw,15rem)] font-black uppercase leading-[0.82] text-accent">
          {TITLE}
        </h2>
        <ul className="relative z-10 h-[min(30rem,70svh)] w-[min(22rem,78vw)]">
          {ROW.map((r) => {
            const t = TREATMENTS.find((x) => x.id === r.id)!;
            return (
              <li key={r.id} data-card className="absolute inset-0" style={{ transform: `rotate(${r.turn}deg)` }}>
                <Link href={`/treatments#${r.id}`} /* taste-skill-ignore: stacked cards float over each other */ className="group relative block size-full overflow-hidden rounded-card bg-brand shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)]">
                  <Image src={r.src} alt="" fill sizes="22rem" className="object-cover transition-transform duration-700 ease-site group-hover:scale-105" style={{ objectPosition: r.pos }} />
                  <span className="absolute inset-x-0 bottom-0 bg-[rgba(15,31,61,.78)] p-5">
                    <span className="f-head wide block text-[22px] font-black uppercase leading-tight">{t.name}</span>
                    <span className="mt-1 block text-[16px] text-white/85">{t.short}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link href="/treatments" className="f-head wide relative z-10 mt-10 py-3 text-[15px] font-extrabold uppercase text-accent underline decoration-[3px] underline-offset-[6px]">
          See all treatments
        </Link>
      </div>
    </section>
  );
}

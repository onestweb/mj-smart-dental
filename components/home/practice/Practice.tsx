"use client";

/* ==================================================================
   02 THE PRACTICE
   ------------------------------------------------------------------
   <Practice />  id="practice"

   Signage that moves. Two huge bands of words in the sign's wide
   capitals run across the page in opposite directions, pushed along
   by your scroll: "Ngaka ya meno · Dentist · Tandarts" in navy, and
   "Golden Heights · 64 Bok Street" in outline. Under them, a photo and
   two short paragraphs say who the practice is for.
   Client references: kopp "Scroll animations" and "Parallax"; the
   inspiration folder's oversized kinetic type.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const BAND_A = "Ngaka ya meno · Dentist · Tandarts · ";
const BAND_B = "Golden Heights · 64 Bok Street · Welkom · ";
const TITLE = "Your dentist in the middle of town";
const PARAS = [
  "MJ Smart Dental is a general practice in Golden Heights on Bok Street, right in Welkom's centre. Look for the SMART DENTAL sign.",
  "We see patients from Monday to Saturday for check-ups, fillings, extractions and more. Call or WhatsApp to book, and pay cash or with your medical aid.",
];
const PHOTO = { src: "/photos/clip-1.jpg", alt: "A patient talking calmly with the dentist before treatment", pos: "60% 40%" };

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Practice() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const st = { trigger: root, start: "top bottom", end: "bottom top", scrub: 0.4 };
    gsap.fromTo(root.querySelector("[data-band-a]"), { xPercent: 0 }, { xPercent: -30, ease: "none", scrollTrigger: st });
    gsap.fromTo(root.querySelector("[data-band-b]"), { xPercent: -30 }, { xPercent: 0, ease: "none", scrollTrigger: st });
    gsap.fromTo(root.querySelector("[data-pic]"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power3.inOut", duration: 1.2, scrollTrigger: { trigger: root.querySelector("[data-pic]"), start: "top 80%", once: true } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, stagger: 0.08, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: root.querySelector("[data-copy]"), start: "top 80%", once: true } });
  });

  return (
    <section ref={ref} id="practice" aria-labelledby="practice-h" className="overflow-hidden py-[clamp(4rem,9vw,7rem)]">
      <div aria-hidden="true" className="f-head wide select-none whitespace-nowrap font-black uppercase leading-[0.9]">
        <p data-band-a className="text-[clamp(3.5rem,11vw,10rem)] text-header-background">
          {BAND_A.repeat(4)}
        </p>
        <p data-band-b /* taste-skill-ignore: outline sign lettering, no gradient */ className="text-[clamp(3.5rem,11vw,10rem)] text-transparent [-webkit-text-stroke:2px_var(--brand)]">
          {BAND_B.repeat(4)}
        </p>
      </div>

      <div data-copy className="wrap mt-[clamp(3.5rem,7vw,6rem)] grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div data-pic className="relative aspect-[16/10] overflow-hidden rounded-media">
          <Image src={PHOTO.src} alt={PHOTO.alt} fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" style={{ objectPosition: PHOTO.pos }} />
        </div>
        <div>
          <h2 id="practice-h" data-up className="f-head wide text-[clamp(2rem,3.8vw,3.4rem)] font-black uppercase leading-[0.95]">
            {TITLE}
          </h2>
          {PARAS.map((p) => (
            <p data-up key={p.slice(0, 16)} className="mt-5 text-[18px] leading-[1.6]">
              {p}
            </p>
          ))}
          <div data-up className="mt-8">
            <Button href="/treatments">Treatments</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

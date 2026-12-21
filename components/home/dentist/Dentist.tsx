"use client";

/* ==================================================================
   05 MEET THE DENTIST
   ------------------------------------------------------------------
   <Dentist />  id="dentist"

   A sign being painted. The dentist's name is set across the page in
   outline capitals, and as you scroll the teal fill sweeps through the
   letters from left to right, like a sign being lit. Under it, the
   short biography and a photo of the treatment room in plain columns.
   Client references: kopp "Scroll animations"; Lazman Studio
   "Team: The Masthead".

   TO CONFIRM: the dentist's full name, qualifications and areas of
   practice, and a real portrait. The photo shows the room, not a
   person, so no stranger is ever presented as the dentist.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const BIO = [
  "You will find the practice behind the SMART DENTAL sign in Golden Heights, on Bok Street.",
  "Tell the dentist what is bothering you. After the examination you go through the findings and the options together. Ask reception which languages are spoken.",
];
const FOCUS = "General dentistry. The dentist's full name, qualifications and HPCSA registration will be added here from the practice's own records.";
const ROOM = { src: "/photos/green-chair.jpg", alt: "A patient waiting in the dental chair", pos: "40% 50%" };

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Dentist() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    gsap.fromTo(root.querySelector("[data-fill]"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: root, start: "top 75%", end: "top 15%", scrub: 0.5 } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, stagger: 0.08, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: root.querySelector("[data-cols]"), start: "top 85%", once: true } });
  });

  return (
    <section ref={ref} id="dentist" aria-labelledby="dentist-h" className="overflow-hidden py-section">
      <div className="wrap">
        <h2 id="dentist-h" className="f-head wide relative text-[clamp(3rem,10.5vw,10rem)] font-black uppercase leading-[0.86]">
          <span /* taste-skill-ignore: outline sign lettering, no gradient */ className="block text-transparent [-webkit-text-stroke:2px_var(--header-background)]">{SITE.dentist.name}</span>
          <span data-fill aria-hidden="true" className="absolute inset-0 block text-brand">
            {SITE.dentist.name}
          </span>
        </h2>

        <div data-cols className="mt-12 grid gap-10 lg:grid-cols-[1fr_1fr_0.9fr] lg:gap-12">
          <div>
            <p data-up className="f-head wide text-[15px] font-extrabold uppercase text-brand">
              {SITE.dentist.title}
            </p>
            <p data-up className="mt-4 text-[18px] leading-[1.6]">
              {BIO[0]}
            </p>
          </div>
          <div>
            <p data-up className="text-[18px] leading-[1.6] lg:pt-9">
              {BIO[1]}
            </p>
            <p data-up className="mt-5 text-[17px] text-muted">
              <span className="font-bold text-foreground">Practice: </span>
              {FOCUS}
            </p>
          </div>
          <div data-up className="relative aspect-[4/3] overflow-hidden rounded-media lg:aspect-auto">
            <Image src={ROOM.src} alt={ROOM.alt} fill sizes="(min-width:1024px) 30vw, 100vw" className="object-cover" style={{ objectPosition: ROOM.pos }} />
          </div>
        </div>
      </div>
    </section>
  );
}

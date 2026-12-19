"use client";

/* ==================================================================
   03 WHY CHOOSE US
   ------------------------------------------------------------------
   <Why />  id="why"

   The four facts that matter, set like shop signs. Each one is a full
   band across the page in navy, teal, aqua or white, with the fact in
   huge wide capitals and a small line of detail; a photo slides in
   from the side of every other band. The bands scale up into place one
   after another as you scroll, like signs being switched on.
   Every fact is from the practice's own sign or listing.
   Client reference: kopp testimonials "Stat cards" (the big claim is
   the design), Better Off Studio bold type.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Why Welkom comes to Smart Dental";
const FACTS = [
  { big: "Mon to Sat", small: "Weekdays 09:00 to 17:00, Saturdays 09:00 to 13:00.", bg: "var(--header-background)", fg: "#fff", pic: "/photos/dentist-patient-light-sm.jpg" },
  { big: "Call or WhatsApp", small: "One number for both: 076 427 8367.", bg: "var(--brand)", fg: "#fff" },
  { big: "Cash + medical aid", small: "Ask us to check your medical aid before you come.", bg: "var(--accent)", fg: "var(--header-background)", pic: "/photos/hygienist-explaining-sm.jpg" },
  { big: "Middle of town", small: "Golden Heights, 64 Bok Street. Look for the sign.", bg: "var(--surface)", fg: "var(--header-background)" },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Why() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    root.querySelectorAll("[data-band]").forEach((b) => {
      gsap.fromTo(b, { scaleX: 0.86, autoAlpha: 0.3 }, { scaleX: 1, autoAlpha: 1, ease: "power2.out", scrollTrigger: { trigger: b, start: "top 95%", end: "top 55%", scrub: 0.5 } });
      const pic = b.querySelector("[data-pic]");
      if (pic) gsap.fromTo(pic, { xPercent: 60, rotate: 8 }, { xPercent: 0, rotate: -4, ease: "power2.out", scrollTrigger: { trigger: b, start: "top 90%", end: "top 40%", scrub: 0.5 } });
    });
  });

  return (
    <section ref={ref} id="why" aria-labelledby="why-h" className="overflow-hidden pb-[clamp(4rem,9vw,7rem)]">
      <h2 id="why-h" className="wrap f-head wide pb-8 text-[clamp(1.3rem,2vw,1.7rem)] font-black uppercase text-brand">
        {TITLE}
      </h2>
      <ul>
        {FACTS.map((f) => (
          <li key={f.big} data-band className="relative origin-left" style={{ background: f.bg, color: f.fg }}>
            <div className="wrap flex min-h-[clamp(9rem,18vw,15rem)] flex-col justify-center py-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
              <p className="f-head wide text-[clamp(2.6rem,8.6vw,8.2rem)] font-black uppercase leading-[0.86]">{f.big}</p>
              <p className="mt-3 max-w-xs text-[18px] font-semibold leading-snug lg:mt-0 lg:text-right">{f.small}</p>
            </div>
            {f.pic && (
              <div data-pic aria-hidden="true" className="absolute right-[18%] top-1/2 hidden aspect-[4/5] w-36 -translate-y-1/2 overflow-hidden rounded-media xl:block">
                <Image src={f.pic} alt="" fill sizes="9rem" className="object-cover" />
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

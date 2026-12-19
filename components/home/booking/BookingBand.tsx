"use client";

/* ==================================================================
   FINAL APPOINTMENT CTA (ends every page)
   ------------------------------------------------------------------
   <BookingBand />
   <BookingBand title="..." text="..." photo={...} />

   Stretching letters. The word SMART is set across the whole width
   in the sign's heavy capitals, and as you scroll into the close each
   letter stretches downwards by a different amount, like paint
   running down a fresh sign. Under it, the invitation and the two
   big bars: WhatsApp and call.
   Client reference: kopp footers "Stretching letters footer".
   ================================================================== */

import Eyes from "@/components/fx/Eyes";
import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE, whatsappHref } from "@/components/ui/site";

type Props = { title?: string; text?: string; photo?: { src: string; alt: string; pos?: string } };

const WORD = "SMART";
const STRETCH = [1.9, 1.35, 2.4, 1.15, 1.7];

export default function BookingBand({ title = "Book your time today", text = "Monday to Saturday at Golden Heights. Call or WhatsApp the same number." }: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    root.querySelectorAll("[data-letter]").forEach((l, i) => {
      gsap.fromTo(l, { scaleY: 1 }, { scaleY: STRETCH[i], ease: "none", scrollTrigger: { trigger: root, start: "top 70%", end: "top 5%", scrub: 0.5 } });
    });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, stagger: 0.08, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 55%", once: true } });
  });

  return (
    <section ref={ref} id="book-now" aria-labelledby="book-now-h" className="overflow-hidden bg-header-background pt-[clamp(4rem,8vw,6rem)] text-white">
      <p aria-hidden="true" className="f-head wide flex select-none justify-between px-[var(--gutter)] text-[clamp(5rem,21vw,21rem)] font-black leading-[0.74] text-accent">
        {WORD.split("").map((c, i) => (
          <span key={i} data-letter className="inline-block origin-top">
            {c}
          </span>
        ))}
      </p>
      <div className="wrap mt-[clamp(9rem,23vw,23rem)] pb-[clamp(3rem,6vw,5rem)]">
        <h2 id="book-now-h" data-up className="f-head wide text-[clamp(2.2rem,5vw,4.4rem)] font-black uppercase leading-[0.9]">
          {title}
        </h2>
        <p data-up className="mt-4 max-w-md text-[18px] text-white/85">
          {text}
        </p>
      </div>
      <div className="grid sm:grid-cols-2">
        <a href={whatsappHref("Hi Smart Dental, I'd like to book an appointment.")} target="_blank" rel="noopener noreferrer" className="group f-head wide flex min-h-20 items-center justify-between bg-accent px-[var(--gutter)] text-[clamp(1.1rem,1.8vw,1.5rem)] font-black uppercase text-header-background">
          WhatsApp us
          <Eyes className="text-[1.4em] transition-transform duration-500 ease-site group-hover:scale-110" white="#ffffff" pupil="var(--header-background)" />
        </a>
        <a href={`tel:${SITE.phone.tel}`} className="group f-head wide flex min-h-20 items-center justify-between bg-brand px-[var(--gutter)] text-[clamp(1.1rem,1.8vw,1.5rem)] font-black uppercase text-white">
          Call {SITE.phone.display}
          <span aria-hidden="true" className="text-[1.3em] leading-none transition-transform duration-500 ease-site group-hover:translate-x-2">
            &rarr;
          </span>
        </a>
      </div>
    </section>
  );
}

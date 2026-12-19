"use client";

/* ==================================================================
   SIGN HERO (the opening of every inner page)
   ------------------------------------------------------------------
   <SignHero word="WHAT WE FIX" text="..." photo={...} />

   MJ Smart's identity is its shopfront sign: wide capitals on teal
   and navy slabs. Every inner page opens like a sign going up: the
   page's word in Archivo at full width sweeps in from the left, line
   by line, behind a teal slab that wipes across and away; a photo
   panel drops in on the right, and the line of copy and buttons sit
   under it. Scrolling slides the word sideways a little, like a
   passing bus. id="hero" keeps the navbar see-through over it.
   ================================================================== */

import { useRef, type ReactNode } from "react";
import Photo from "@/components/ui/media/Photo";
import { gsap, useGsap } from "@/components/ui/motion/motion";

type Props = { word: string[]; lift?: boolean; label: string; text: string; photo: { src: string; alt: string; pos?: string }; children?: ReactNode };

export default function SignHero({ word, lift = false, label, text, photo, children }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    gsap.set(root.querySelectorAll("[data-line]"), { autoAlpha: 0 });
    const tl = gsap.timeline({ delay: 0.05 });
    tl.fromTo(root.querySelector("[data-wipe]"), { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 0.55, ease: "power4.in" })
      .set(root.querySelectorAll("[data-line]"), { autoAlpha: 1 })
      .to(root.querySelector("[data-wipe]"), { scaleX: 0, transformOrigin: "100% 50%", duration: 0.6, ease: "power4.out" })
      .from(root.querySelectorAll("[data-line]"), { xPercent: -8, duration: 1, ease: "expo.out", stagger: 0.08 }, "<")
      .from(root.querySelector("[data-pic]"), { yPercent: -18, clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, ease: "expo.out" }, "<0.1")
      .from(root.querySelectorAll("[data-up]"), { y: 20, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 }, "<0.2");
    gsap.to(root.querySelector("[data-word]"), { xPercent: -6, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } });
  });

  return (
    <section ref={ref} id="hero" aria-label={label} className="relative overflow-hidden bg-header-background pb-[clamp(3rem,7vw,5rem)] pt-32 text-white lg:pt-36">
      <div className="wrap">
        <div className="relative">
          <span data-wipe aria-hidden="true" className="absolute inset-0 z-10 scale-x-0 bg-brand" />
          <h1 data-word className="wide text-[clamp(2.6rem,10.5vw,10rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.02em]">
            {word.map((w) => (
              <span key={w} data-line className="block">
                {w}
              </span>
            ))}
          </h1>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end lg:gap-14">
          <div className="grid gap-7">
            <p data-up className="max-w-lg text-[19px] text-white/85">
              {text}
            </p>
            {children && <div data-up>{children}</div>}
          </div>
          <div data-pic className={lift ? "lg:-mt-48" : ""}>
            <Photo src={photo.src} alt={photo.alt} position={photo.pos} priority reveal={false} className="aspect-[16/9]" sizes="(min-width:1024px) 45vw, 100vw" />
          </div>
        </div>
      </div>
    </section>
  );
}

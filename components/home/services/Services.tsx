"use client";

/* ==================================================================
   04 CARE AND SERVICES
   ------------------------------------------------------------------
   <Services />  id="services"

   A photo row that runs sideways. On wide screens the section pins and
   your scroll moves a long row of tall photos from right to left;
   each photo carries its treatment in wide capitals, and the photos
   drift a little inside their frames as they pass (parallax). On
   phones it is a row you swipe with your thumb, snapping photo by
   photo. Each photo links to that treatment.
   Client reference: kopp portfolio "Photo row" (a horizontal scroll
   with a little parallax).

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
const TITLE = "What we do";
const ROW = [
  { id: "check-up", src: "/photos/face-shield-exam.jpg", pos: "50% 35%" },
  { id: "cleaning", src: "/photos/hygienist-explaining.jpg", pos: "40% 40%" },
  { id: "fillings", src: "/photos/dentist-loupes.jpg", pos: "45% 40%" },
  { id: "extractions", src: "/photos/patient-chair-view.jpg", pos: "50% 50%" },
  { id: "root-canal", src: "/photos/microscope-treatment.jpg", pos: "50% 30%" },
  { id: "dentures", src: "/photos/two-dentists-scan.jpg", pos: "50% 40%" },
  { id: "children", src: "/photos/smile-photo.jpg", pos: "50% 40%" },
];
const DESKTOP = "(min-width: 1024px) and (min-height: 640px)";

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Services() {
  const ref = useRef<HTMLElement | null>(null);
  const items = ROW.map((r) => ({ ...r, t: TREATMENTS.find((t) => t.id === r.id)! })).filter((r) => r.t);

  useGsap(ref, (root) => {
    const mm = gsap.matchMedia();
    mm.add(DESKTOP, () => {
      const track = root.querySelector<HTMLElement>("[data-track]")!;
      const dist = () => track.scrollWidth - innerWidth;
      const tw = gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: root.querySelector("[data-stage]"), start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true } });
      track.querySelectorAll("img").forEach((img) => gsap.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: "none", scrollTrigger: { trigger: img.parentElement, containerAnimation: tw, start: "left right", end: "right left", scrub: true } }));
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} id="services" aria-labelledby="services-h" className="bg-header-background text-white">
      <div data-stage className="flex flex-col justify-center gap-10 py-[clamp(4rem,9vw,6rem)] lg:h-svh lg:py-0">
        <div className="wrap flex flex-wrap items-end justify-between gap-4">
          <h2 id="services-h" className="f-head wide text-[clamp(3rem,8vw,7rem)] font-black uppercase leading-[0.86]">
            {TITLE}
          </h2>
          <Link href="/treatments" className="f-head wide py-3 text-[15px] font-extrabold uppercase text-accent underline decoration-[3px] underline-offset-[6px]">
            All treatments
          </Link>
        </div>
        <ul data-track className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-[var(--gutter)] pb-2 lg:w-max lg:snap-none lg:overflow-visible">
          {items.map(({ id, t, src, pos }) => (
            <li key={id} className="w-[78vw] shrink-0 snap-start sm:w-[44vw] lg:w-[min(26vw,24rem)]">
              <Link href={`/treatments#${id}`} className="group block">
                <span className="relative block aspect-[3/4] overflow-hidden rounded-media">
                  <Image src={src} alt="" fill sizes="(min-width:1024px) 26vw, 78vw" className="scale-[1.18] object-cover transition-transform duration-700 ease-site group-hover:scale-[1.26]" style={{ objectPosition: pos }} />
                  <span className="absolute inset-0 bg-[rgba(15,31,61,.25)] transition-colors duration-500 group-hover:bg-[rgba(23,118,106,.35)]" />
                </span>
                <span className="f-head wide mt-4 block text-[clamp(1.3rem,1.9vw,1.7rem)] font-black uppercase leading-[0.95]">{t.name}</span>
                <span className="mt-2 block text-[16px] text-white/75">{t.short}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

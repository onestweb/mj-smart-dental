"use client";

/* ==================================================================
   THE TEAM (About Us)
   ------------------------------------------------------------------
   <Team />  id="team"

   Three tall portraits in a strip, each with a sign board across it.
   The boards slide on from the left like letters being fixed to a
   shopfront. Stand-in photos and names (lib/samples.ts).
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { TEAM } from "@/lib/samples";

const TONES = ["bg-brand text-white", "bg-[var(--header-background)] text-white", "bg-accent text-foreground"];

export default function Team() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-person]").forEach((p) => {
      gsap.fromTo(p.querySelector("[data-board]"), { xPercent: -104 }, { xPercent: 0, ease: "power2.out", scrollTrigger: { trigger: p, start: "top 70%", end: "top 20%", scrub: 0.4 } });
      gsap.fromTo(p.querySelector("img"), { scale: 1.22 }, { scale: 1, ease: "none", scrollTrigger: { trigger: p, start: "top bottom", end: "top 10%", scrub: true } });
    });
  });

  return (
    <section ref={ref} id="team" aria-labelledby="team-h" className="pb-[clamp(5rem,10vw,8rem)]">
      <div className="wrap">
        <h2 id="team-h" className="f-head wide text-[clamp(2.2rem,6.4vw,6rem)] font-black uppercase leading-[0.9]">
          Behind the sign
        </h2>
        <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-4">
          {TEAM.map((p, i) => (
            <li key={p.name} data-person>
              <div className="relative aspect-[3/4] overflow-hidden rounded-media bg-surface">
                <Image src={p.photo} alt={`Stand-in portrait: ${p.role.toLowerCase()}`} fill sizes="(min-width:768px) 32vw, 92vw" className="object-cover" style={{ objectPosition: p.pos }} />
                <div data-board className={`absolute inset-x-0 bottom-8 px-5 py-4 ${TONES[i]}`}>
                  <h3 className="f-head wide text-[clamp(1.3rem,1.9vw,1.9rem)] font-black uppercase leading-[1]">{p.name}</h3>
                  <p className="mt-1.5 text-[16px] font-semibold">{p.role}</p>
                </div>
              </div>
              <p className="mt-4 text-[17px] leading-[1.55]">{p.text}</p>
              <p className="mt-2 text-[14px] text-muted">{p.photo.includes("/dentist") ? "Sample photo" : "Sample profile"}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

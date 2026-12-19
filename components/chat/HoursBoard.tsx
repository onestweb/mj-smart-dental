"use client";

/* ==================================================================
   HOURS BOARD + GOLDEN HEIGHTS (chat page)
   ------------------------------------------------------------------
   <HoursBoard />  id="find-us"

   The hours as a departures board: navy tiles, one row per day, wide
   capitals, today's row lit in aqua with OPEN or CLOSED beside it, and
   each row flipping in from above as the board scrolls into view.
   Beside it, the address set as big as the sign on the building, with
   the map underneath and a directions button.

   The hours are from the practice's sign.
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { useOpenState } from "@/components/ui/openstatus/useOpenState";
import { SITE } from "@/components/ui/site";
import { WEEK } from "@/lib/hours";

export default function HoursBoard() {
  const ref = useRef<HTMLElement | null>(null);
  const open = useOpenState();
  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-flap]"), { rotateX: -90, transformOrigin: "50% 0%", duration: 0.7, ease: "back.out(1.6)", stagger: 0.06, scrollTrigger: { trigger: root.querySelector("[data-board]"), start: "top 80%", once: true } });
  });

  return (
    <section ref={ref} id="find-us" aria-labelledby="find-h" className="bg-header-background py-[clamp(4rem,9vw,7rem)] text-white">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <h2 id="find-h" className="wide text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold uppercase">
            When we&rsquo;re open
          </h2>
          <ol data-board className="mt-8 grid gap-1.5 [perspective:800px]">
            {WEEK.map((d, i) => {
              const today = open?.today === i;
              return (
                <li key={d.day} data-flap className={`grid grid-cols-[1fr_auto] items-center gap-4 rounded-[4px] px-4 py-3 sm:px-5 ${today ? "bg-accent text-header-background" : "bg-white/8"}`}>
                  <span className="wide text-[clamp(1rem,2vw,1.35rem)] font-extrabold uppercase">
                    {d.day}
                    {today && <span className="ml-3 text-[0.75em]">{open?.open ? "· OPEN" : "· CLOSED"}</span>}
                  </span>
                  <span className="wide tnum text-[clamp(1rem,2vw,1.35rem)] font-extrabold">{d.closed ? "CLOSED" : `${d.open}–${d.close}`}</span>
                </li>
              );
            })}
          </ol>
          <p className="mt-5 text-[16px] text-white/75">{SITE.holidays}</p>
        </div>
        <div className="grid content-between gap-8">
          <div>
            <h3 className="sr-only">Where to find us</h3>
            <address className="wide text-[clamp(2rem,4.6vw,4rem)] font-extrabold uppercase not-italic leading-[0.95]">
              Golden Heights
              <span className="block text-accent">64 Bok Street</span>
            </address>
            <p className="mt-4 max-w-md text-[17px] text-white/80">{SITE.landmark}.</p>
          </div>
          <div className="h-64 overflow-hidden rounded-media bg-white/10 sm:h-80">
            <iframe title={`Map showing ${SITE.name}`} src={SITE.mapEmbed} loading="lazy" className="size-full border-0" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <div>
            <Button href={SITE.maps} external variant="sage">
              Directions to Bok Street
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

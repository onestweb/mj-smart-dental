"use client";

/* ==================================================================
   05 WHY WELKOM COMES TO SMART DENTAL
   ------------------------------------------------------------------
   <Why />  id="why"

   The switching tabs card (after Framer "Switching Tabs Card"). Four
   tabs along the top: Hours, Booking, Paying, Finding us. The big
   coloured card below changes with the tab: its colour floods across,
   the large words rise into place and the photo beside it wipes in
   from the side. It also moves on by itself every six seconds until
   someone touches a tab. Arrow keys move between tabs.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Why Welkom comes to Smart Dental";
const TABS = [
  { tab: "Hours", big: "Mon to Sat", small: "Weekdays 09:00 to 17:00, Saturdays 09:00 to 13:00.", bg: "var(--header-background)", fg: "#fff", pic: "/photos/coat-sit.jpg", alt: "The dentist in her white coat, ready for the next patient" },
  { tab: "Booking", big: "Call or WhatsApp", small: "One number for both: 076 427 8367.", bg: "var(--brand)", fg: "#fff", pic: "/photos/mask-on.jpg", alt: "The dentist putting on her mask" },
  { tab: "Paying", big: "Cash + medical aid", small: "Ask us to check your medical aid before you come.", bg: "var(--accent)", fg: "var(--header-background)", pic: "/photos/smile-chair.jpg", alt: "A patient smiling in the chair" },
  { tab: "Finding us", big: "Middle of town", small: "Golden Heights, 64 Bok Street. Look for the sign.", bg: "var(--surface)", fg: "var(--header-background)", pic: "/photos/green-chair.jpg", alt: "The green dental chair in the surgery" },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Why() {
  const ref = useRef<HTMLElement | null>(null);
  const card = useRef<HTMLDivElement | null>(null);
  const [on, setOn] = useState(0);
  const [auto, setAuto] = useState(true);

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, duration: 1, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 75%", once: true } });
  });

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setOn((v) => (v + 1) % TABS.length), 6000);
    return () => clearInterval(t);
  }, [auto]);

  useEffect(() => {
    const el = card.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tl = gsap.timeline();
    tl.fromTo(el.querySelector("[data-flood]"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.7, ease: "expo.inOut" })
      .fromTo(el.querySelectorAll("[data-rise]"), { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.7, stagger: 0.06, ease: "expo.out" }, "-=0.35")
      .fromTo(el.querySelector("[data-pic]"), { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: 0.9, ease: "expo.out" }, "-=0.7");
    return () => { tl.kill(); };
  }, [on]);

  const pick = (i: number) => { setAuto(false); setOn(i); };
  const t = TABS[on];

  return (
    <section ref={ref} id="why" aria-labelledby="why-h" className="pb-[clamp(4rem,9vw,7rem)]">
      <div className="wrap">
        <h2 id="why-h" data-up className="f-head wide pb-8 text-[clamp(1.3rem,2vw,1.7rem)] font-black uppercase text-brand">{TITLE}</h2>
        <div data-up role="tablist" aria-label="About the practice" className="flex flex-wrap gap-2" onKeyDown={(e) => { if (e.key === "ArrowRight") pick((on + 1) % TABS.length); if (e.key === "ArrowLeft") pick((on - 1 + TABS.length) % TABS.length); }}>
          {TABS.map((x, i) => (
            <button key={x.tab} type="button" role="tab" id={`why-tab-${i}`} aria-selected={on === i} aria-controls="why-panel" tabIndex={on === i ? 0 : -1} onClick={() => pick(i)} className={`f-head wide relative min-h-11 overflow-hidden rounded-card px-5 text-[15px] font-extrabold uppercase transition-colors ${on === i ? "bg-foreground text-white" : "bg-surface text-foreground hover:bg-surface-hover"}`}>
              {x.tab}
              {on === i && auto && <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 origin-left animate-[tabbar_6s_linear] bg-accent" />}
            </button>
          ))}
        </div>

        <div ref={card} id="why-panel" role="tabpanel" aria-labelledby={`why-tab-${on}`} data-up className="relative mt-6 grid overflow-hidden rounded-card md:grid-cols-[1.2fr_0.8fr]">
          <div data-flood className="relative flex min-h-[22rem] flex-col justify-end p-7 sm:p-10" style={{ background: t.bg, color: t.fg }}>
            <p className="overflow-hidden"><span data-rise className="f-head wide block text-[clamp(2.6rem,7vw,6.4rem)] font-black uppercase leading-[0.86]">{t.big}</span></p>
            <p className="mt-5 max-w-md overflow-hidden text-[19px]"><span data-rise className="block">{t.small}</span></p>
          </div>
          <div data-pic className="relative min-h-[16rem]">
            <Image src={t.pic} alt={t.alt} fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

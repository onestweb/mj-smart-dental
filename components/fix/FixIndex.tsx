"use client";

/* ==================================================================
   WHAT WE FIX (fix page)
   ------------------------------------------------------------------
   <FixIndex />  id="index"; each row keeps its treatment's id so links
   like /fix#fillings land on it.

   The treatments as a sign-painter's list: each one a full-width row
   in wide capitals, one word per problem ("FILL", "PULL", "CLEAN").
   On desktop a photo follows the pointer over the list and changes
   with the row; on any screen a row opens to show what happens, how
   long it takes, and a WhatsApp button that already asks about that
   treatment. A filter strip at the top narrows the list to what
   brought you in.

   TO CONFIRM: which treatments the practice offers (lib/content.ts).
   ================================================================== */

import { useRef, useState } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { whatsappHref } from "@/components/ui/site";
import { TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const WORD: Record<string, string> = {
  "check-up": "CHECK",
  assessment: "ASSESS",
  cleaning: "CLEAN",
  gums: "GUMS",
  fillings: "FILL",
  crowns: "CROWN",
  whitening: "WHITEN",
  extractions: "PULL",
  "root-canal": "SAVE",
  dentures: "REPLACE",
  children: "KIDS",
};
const NEED: Record<string, string> = {
  "check-up": "routine",
  assessment: "routine",
  cleaning: "routine",
  gums: "pain",
  fillings: "broken",
  crowns: "broken",
  whitening: "looks",
  extractions: "pain",
  "root-canal": "pain",
  dentures: "broken",
  children: "routine",
};
const FILTERS = [
  { id: "all", label: "Everything" },
  { id: "pain", label: "It hurts" },
  { id: "broken", label: "Broken or missing" },
  { id: "routine", label: "Just a check" },
  { id: "looks", label: "How it looks" },
];
const PHOTOS = ["/photos/coat-sit.jpg", "/photos/smile-chair.jpg", "/photos/mask-on.jpg", "/photos/expander.jpg", "/photos/green-chair.jpg", "/photos/coat-chair.jpg", "/photos/expander-up.jpg", "/photos/coat-arms.jpg"];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function FixIndex() {
  const ref = useRef<HTMLElement | null>(null);
  const pic = useRef<HTMLDivElement | null>(null);
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState<string | null>(null);
  const [hover, setHover] = useState(0);
  const list = TREATMENTS.filter((t) => filter === "all" || NEED[t.id] === filter);

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-row]"), { xPercent: -4, autoAlpha: 0, duration: 0.9, ease: "expo.out", stagger: 0.05, scrollTrigger: { trigger: root, start: "top 75%", once: true } });
    const el = pic.current;
    if (!el || !window.matchMedia("(hover: hover) and (min-width: 1024px)").matches) return;
    const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
    const list = root.querySelector<HTMLElement>("[data-list]");
    const move = (e: PointerEvent) => {
      const r = list!.getBoundingClientRect();
      x(e.clientX - r.left - 160);
      y(e.clientY - r.top - 110);
    };
    const show = () => gsap.to(el, { autoAlpha: 1, scale: 1, duration: 0.4 });
    const hide = () => gsap.to(el, { autoAlpha: 0, scale: 0.85, duration: 0.3 });
    list?.addEventListener("pointermove", move);
    list?.addEventListener("pointerenter", show);
    list?.addEventListener("pointerleave", hide);
    return () => {
      list?.removeEventListener("pointermove", move);
      list?.removeEventListener("pointerenter", show);
      list?.removeEventListener("pointerleave", hide);
    };
  });

  return (
    <section ref={ref} id="index" aria-labelledby="index-h" className="py-[clamp(4rem,9vw,7rem)]">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="index-h" className="wide text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold uppercase">
            What brought you in?
          </h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter treatments">
            {FILTERS.map((f) => (
              <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)} className={`min-h-11 rounded-control px-4 text-[15px] font-bold transition-colors ${filter === f.id ? "bg-header-background text-white" : "bg-surface hover:bg-surface-hover"}`}>
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div data-list className="relative mt-10">
          <div ref={pic} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-10 hidden h-[220px] w-[320px] overflow-hidden rounded-media opacity-0 lg:block">
            {PHOTOS.map((p, n) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p} src={p.replace(".jpg", "-sm.jpg")} alt="" className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${n === hover % PHOTOS.length ? "opacity-100" : "opacity-0"}`} />
            ))}
          </div>
          <ul>
            {list.map((t, n) => {
              const on = open === t.id;
              return (
                <li key={t.id} id={t.id} data-row className="scroll-mt-28">
                  <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : t.id)} onPointerEnter={() => setHover(n)} className={`group grid w-full grid-cols-[1fr_auto] items-center gap-4 rounded-media px-3 py-3 text-left transition-colors sm:px-5 ${on ? "bg-brand text-white" : "hover:bg-surface"}`}>
                    <span className="flex flex-wrap items-baseline gap-x-5">
                      <span className="wide text-[clamp(2.4rem,8vw,6.4rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em] transition-transform duration-500 ease-site group-hover:translate-x-3">
                        {WORD[t.id] ?? t.name}
                      </span>
                      <span className={`text-[16px] font-bold ${on ? "text-white/80" : "text-brand"}`}>{t.name}</span>
                    </span>
                    <span aria-hidden="true" className={`grid size-12 place-items-center rounded-control text-[24px] font-bold transition-transform duration-500 ${on ? "rotate-45 bg-accent text-header-background" : "bg-surface text-brand"}`}>
                      +
                    </span>
                  </button>
                  <div className={`grid transition-[grid-template-rows] duration-500 ease-site ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <div className="grid gap-6 px-3 pb-10 pt-6 sm:px-5 md:grid-cols-[1.4fr_0.6fr] md:items-end">
                        <p className="max-w-2xl text-[19px]">{t.long}</p>
                        <div className="grid gap-4">
                          <p className="text-[16px] font-bold">Takes about {t.time.toLowerCase()}</p>
                          <Button href={whatsappHref(`Hi MJ Smart Dental, I'd like to ask about ${t.name.toLowerCase()}.`)} external>
                            Ask about this
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

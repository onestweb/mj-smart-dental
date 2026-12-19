"use client";

/* ==================================================================
   QUICK ANSWERS (fix and pay pages)
   ------------------------------------------------------------------
   <QuickAnswers id="..." title="..." items={[{ q, a }]} />

   Questions as a wall of sign tiles. Each tile shows its question in
   wide capitals; tapping it turns the tile over (a quick 3D flip) to
   show the answer on aqua, with a link to ask the rest on WhatsApp.
   Under reduced motion the tile simply swaps its face.
   ================================================================== */

import { useState } from "react";
import Reveal from "@/components/ui/reveal/Reveal";
import { whatsappHref } from "@/components/ui/site";

type Props = { id: string; title: string; items: { q: string; a: string }[] };

export default function QuickAnswers({ id, title, items }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <Reveal id={id} labelledBy={`${id}-h`} className="py-[clamp(4rem,9vw,7rem)]">
      <div className="wrap">
        <h2 id={`${id}-h`} className="wide text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold uppercase leading-[1]">
          {title}
        </h2>
        <ul data-up className="mt-10 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((x, n) => {
            const on = open === n;
            return (
              <li key={x.q} className="[perspective:1200px]">
                <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : n)} className="relative block h-64 w-full text-left [transform-style:preserve-3d] transition-transform duration-700 ease-site motion-reduce:transition-none" style={{ transform: on ? "rotateY(180deg)" : "none" }}>
                  <span className="absolute inset-0 flex flex-col justify-between rounded-card bg-header-background p-6 text-white [backface-visibility:hidden]">
                    <span className="wide text-[clamp(1.2rem,1.8vw,1.5rem)] font-extrabold uppercase leading-[1.1]">{x.q}</span>
                    <span className="text-[15px] font-bold text-accent">Tap for the answer</span>
                  </span>
                  <span className="absolute inset-0 flex flex-col justify-between rounded-card bg-accent p-6 text-header-background [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <span className="text-[18px] font-semibold leading-[1.45]">{x.a}</span>
                    <span className="text-[15px] font-bold">Tap to turn back</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p data-up className="mt-8 text-[17px]">
          Something else?{" "}
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="font-bold text-brand underline underline-offset-4">
            Ask us on WhatsApp
          </a>
          .
        </p>
      </div>
    </Reveal>
  );
}

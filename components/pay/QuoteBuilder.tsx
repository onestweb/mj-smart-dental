"use client";

/* ==================================================================
   ASK FOR A QUOTE (pay page)
   ------------------------------------------------------------------
   <QuoteBuilder />  id="quote"

   Prices depend on the tooth, so the site doesn't print any. Instead
   the visitor ticks what they think they need, says cash or which
   medical aid, and the request builds itself on a phone-shaped card
   on the right, word for word as it will arrive. One button sends it
   on WhatsApp. Nothing is stored or sent anywhere else.
   ================================================================== */

import { useState } from "react";
import Button from "@/components/buttons/Button";
import Reveal from "@/components/ui/reveal/Reveal";
import { whatsappHref } from "@/components/ui/site";
import { TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const PAY = ["Cash", "Medical aid"];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function QuoteBuilder() {
  const [picked, setPicked] = useState<string[]>(["check-up"]);
  const [pay, setPay] = useState("Cash");
  const [scheme, setScheme] = useState("");
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const names = TREATMENTS.filter((t) => picked.includes(t.id)).map((t) => t.name.toLowerCase());
  const msg = [
    "Hi MJ Smart Dental, could I get a quote for:",
    ...(names.length ? names.map((n) => `• ${n}`) : ["• a check-up first, to see what I need"]),
    pay === "Cash" ? "I'll pay cash." : `I'm on medical aid${scheme.trim() ? ` (${scheme.trim()})` : ""}.`,
  ].join("\n");

  return (
    <Reveal id="quote" labelledBy="quote-h" className="bg-surface py-[clamp(4rem,9vw,7rem)]">
      <div className="wrap grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <h2 id="quote-h" className="wide text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold uppercase leading-[1]">
            Build your quote request
          </h2>
          <p data-up className="mt-5 max-w-lg text-[18px]">
            Tick what you think you need. Not sure? Leave it on check-up and the dentist will tell you.
          </p>
          <fieldset data-up className="mt-10">
            <legend className="mb-4 text-[16px] font-bold">What for</legend>
            <div className="flex flex-wrap gap-2">
              {TREATMENTS.map((t) => {
                const on = picked.includes(t.id);
                return (
                  <button key={t.id} type="button" aria-pressed={on} onClick={() => toggle(t.id)} className={`flex min-h-12 items-center gap-3 rounded-control px-4 text-[16px] font-bold transition-colors ${on ? "bg-brand text-white" : "bg-white hover:bg-brand-light"}`}>
                    <span aria-hidden="true" className={`grid size-5 place-items-center rounded-[3px] text-[13px] ${on ? "bg-accent text-header-background" : "bg-surface"}`}>
                      {on && (
                        <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M2 6.5 5 9.2 10 3" />
                        </svg>
                      )}
                    </span>
                    {t.name}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <fieldset data-up className="mt-10">
            <legend className="mb-4 text-[16px] font-bold">How you'll pay</legend>
            <div className="flex flex-wrap gap-2">
              {PAY.map((p) => (
                <button key={p} type="button" aria-pressed={pay === p} onClick={() => setPay(p)} className={`min-h-12 rounded-control px-5 text-[16px] font-bold ${pay === p ? "bg-header-background text-white" : "bg-white"}`}>
                  {p}
                </button>
              ))}
            </div>
            {pay === "Medical aid" && (
              <label className="mt-5 grid max-w-sm gap-2 text-[16px] font-bold [animation:ask-in_.4s_var(--motion-ease)]">
                Which medical aid? <span className="font-normal">Optional</span>
                <input value={scheme} onChange={(e) => setScheme(e.target.value)} className="min-h-13 rounded-control bg-white px-4 font-normal outline-none focus:ring-2 focus:ring-brand" />
              </label>
            )}
          </fieldset>
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="mx-auto max-w-sm rounded-[34px] bg-header-background p-3">
            <div className="rounded-[26px] bg-[#e9efe9] p-4">
              <p className="pb-3 text-center text-[13px] font-bold text-[#3c4a47]">MJ Smart Dental</p>
              <div className="ml-auto max-w-[90%] whitespace-pre-line rounded-[14px] rounded-tr-[4px] bg-[#d6f5cf] px-4 py-3 text-[15px] leading-[1.5] text-[#1b2a26]" aria-live="polite">
                {msg}
              </div>
            </div>
          </div>
          <div className="mt-6 text-center">
            <Button href={whatsappHref(msg)} external size="lg">
              Send for a quote
            </Button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

"use client";

/* ==================================================================
   06 YOUR FIRST VISIT
   ------------------------------------------------------------------
   <FirstVisit />  id="first-visit"

   Booking, told as the WhatsApp chat it really is. On the left the
   heading, the number set huge, and the WhatsApp button; on the right
   a conversation builds up as you scroll, one message at a time, with
   the practice's replies in teal and the patient's in white, ending
   with what to bring. It is marked as an example: the wording is a
   demo of how booking works, not a real chat.
   Client reference: kopp "How it works: Behind the scenes" (show the
   real thing instead of icons).

   TO CONFIRM: the example wording, and that a Saturday morning slot
   and medical aid checks work as shown.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE, whatsappHref } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Booking takes one message";
const TEXT = "Send us a WhatsApp, tell us what's wrong, and we'll give you a time. Here's how a first booking usually goes.";
const CHAT = [
  { from: "you", text: "Hi, I have a sore tooth on the left. Can I come in on Saturday?" },
  { from: "us", text: "Sorry about the tooth! Saturday at 10:00 is open. Can we book you in?" },
  { from: "you", text: "Yes please. Do you take medical aid?" },
  { from: "us", text: "We do, and cash too. Send us your medical aid name and number and we'll check it before you come." },
  { from: "us", text: "Bring your ID and medical aid card. We're in Golden Heights, 64 Bok Street. See you Saturday!" },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function FirstVisit() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    root.querySelectorAll("[data-msg]").forEach((m) => {
      const mine = m.getAttribute("data-msg") === "you";
      gsap.from(m, { autoAlpha: 0, y: 30, scale: 0.9, transformOrigin: mine ? "100% 100%" : "0% 100%", duration: 0.7, ease: "back.out(1.6)", scrollTrigger: { trigger: m, start: "top 88%", once: true } });
    });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, stagger: 0.08, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 70%", once: true } });
  });

  return (
    <section ref={ref} id="first-visit" aria-labelledby="visit-h" className="bg-surface py-[clamp(5rem,10vw,8rem)]">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="visit-h" data-up className="f-head wide text-[clamp(2.6rem,6vw,5.4rem)] font-black uppercase leading-[0.88]">
            {TITLE}
          </h2>
          <p data-up className="mt-6 max-w-md text-[18px]">
            {TEXT}
          </p>
          <a data-up href={`tel:${SITE.phone.tel}`} className="f-head wide mt-8 block py-1 text-[clamp(2.2rem,5vw,4.2rem)] font-black leading-none text-brand tnum hover:text-header-background">
            {SITE.phone.display}
          </a>
          <div data-up className="mt-8">
            <Button href={whatsappHref("Hi Smart Dental, I'd like to book my first visit.")} external variant="sage" size="lg">
              WhatsApp us
            </Button>
          </div>
        </div>

        <div>
          <p className="mb-5 text-[14px] font-semibold text-muted">An example of a first booking</p>
          <ol className="grid gap-3">
            {CHAT.map((m, i) => (
              <li key={i} data-msg={m.from} className={`max-w-[85%] px-5 py-4 text-[17px] leading-[1.5] ${m.from === "you" ? "ml-auto rounded-[22px_22px_6px_22px] bg-white" : "rounded-[22px_22px_22px_6px] bg-brand text-white"}`}>
                <span className="sr-only">{m.from === "you" ? "Patient: " : "Smart Dental: "}</span>
                {m.text}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

"use client";

/* ==================================================================
   01 HERO
   ------------------------------------------------------------------
   <Hero />  id="hero"

   The swipe. A smart-teal panel with the SMART DENTAL sign sweeps
   across the screen and off to the right, uncovering the practice's
   video edge to edge. The headline sits in the middle in the sign's
   wide, heavy capitals, rising line by line, and two full-width bars
   run along the bottom like the band on the shop window: an aqua
   "WhatsApp us" and a navy "Call 076 427 8367". On scroll the video
   shrinks into a card as the next section slides up.
   Client references: kopp heroes "ICOMAT minimal reveal" and
   "Better Off Studio bold type"; the v6 concept film for MJ Smart.

   Under reduced motion: no swipe, the poster only.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import { useRef, useState } from "react";
import { Logo } from "@/components/ui/brand/Logo";
import WordCycle from "@/components/fx/WordCycle";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE, whatsappHref } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const LINES = ["Book on", "WhatsApp."];
const TEXT = "Ngaka ya meno at Golden Heights, 64 Bok Street. Monday to Saturday, cash and medical aids.";
const VIDEO = { src: "/video/hero.mp4", poster: "/video/hero-poster.jpg", label: "A patient talking with her dentist" };

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const video = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(true);

  useGsap(ref, (root) => {
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(root.querySelector("[data-sign]"), { scale: 0.7, autoAlpha: 0, duration: 0.7 })
      .to(root.querySelector("[data-curtain]"), { xPercent: 101, duration: 1, ease: "expo.inOut" }, "+=0.35")
      .fromTo(root.querySelector("video"), { scale: 1.25, xPercent: -6 }, { scale: 1, xPercent: 0, duration: 1.6 }, "<")
      .from(root.querySelectorAll("[data-line]"), { yPercent: 105, duration: 1, stagger: 0.1 }, "-=1.1")
      .from(root.querySelectorAll("[data-bar]"), { yPercent: 100, duration: 0.9, stagger: 0.08 }, "-=0.8")
      .from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 16, duration: 0.8 }, "-=0.7");
    gsap.to(root.querySelector("[data-stage]"), { scale: 0.9, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } });
  });

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play();
    else v.pause();
    setPlaying(!v.paused);
  };

  return (
    <section ref={ref} id="hero" aria-labelledby="hero-heading" className="relative h-svh min-h-[40rem] overflow-hidden bg-header-background">
      <div data-stage className="relative size-full overflow-hidden text-white">
        <video ref={video} className="absolute inset-0 size-full object-cover motion-reduce:hidden" src={VIDEO.src} poster={VIDEO.poster} muted loop playsInline autoPlay preload="metadata" aria-label={VIDEO.label} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={VIDEO.poster} alt={VIDEO.label} className="absolute inset-0 hidden size-full object-cover motion-reduce:block" />
        <div aria-hidden="true" className="absolute inset-0 bg-[rgba(15,31,61,.42)]" />

        <div className="absolute inset-x-0 top-[44%] -translate-y-1/2 px-[var(--gutter)] text-center">
          <p data-up className="f-head wide text-[clamp(0.95rem,1.4vw,1.15rem)] font-extrabold uppercase tracking-[0.12em] text-accent">
            <WordCycle words={["Ngaka ya meno", "Dentist", "Tandarts"]} />
          </p>
          <h1 id="hero-heading" className="f-head wide mx-auto mt-4 text-[clamp(2.3rem,10vw,10.5rem)] font-black uppercase leading-[0.86] tracking-[-0.02em]">
            {LINES.map((l) => (
              <span key={l} className="block overflow-hidden pb-[0.04em]">
                <span data-line className="block">
                  {l}
                </span>
              </span>
            ))}
          </h1>
          <p data-up className="mx-auto mt-6 max-w-xl text-[clamp(1rem,1.5vw,1.2rem)] text-white/90">
            {TEXT}
          </p>
        </div>

        <button type="button" onClick={toggle} aria-pressed={!playing} aria-label={playing ? "Pause the video" : "Play the video"} className="absolute right-4 top-24 grid size-11 place-items-center rounded-control bg-white/20 text-white hover:bg-white/30 motion-reduce:hidden">
          <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M6 5h4v14H6zM14 5h4v14h-4z" /> : <path d="M8 5v14l11-7z" />}
          </svg>
        </button>

        {/* The shop-window band: two full-width bars */}
        <div className="absolute inset-x-0 bottom-0 grid sm:grid-cols-2">
          <a data-bar href={whatsappHref("Hi Smart Dental, I'd like to book an appointment.")} target="_blank" rel="noopener noreferrer" className="group f-head wide flex min-h-16 items-center justify-between bg-accent px-[var(--gutter)] text-[clamp(1rem,1.6vw,1.35rem)] font-black uppercase text-header-background sm:min-h-20">
            WhatsApp us
            <span aria-hidden="true" className="text-[1.6em] leading-none transition-transform duration-500 ease-site group-hover:rotate-90">
              +
            </span>
          </a>
          <a data-bar href={`tel:${SITE.phone.tel}`} className="group f-head wide flex min-h-16 items-center justify-between bg-header-background px-[var(--gutter)] text-[clamp(1rem,1.6vw,1.35rem)] font-black uppercase text-white sm:min-h-20">
            Call {SITE.phone.display}
            <span aria-hidden="true" className="text-[1.3em] leading-none transition-transform duration-500 ease-site group-hover:translate-x-2">
              &rarr;
            </span>
          </a>
        </div>
      </div>

      {/* The swipe: the sign on a teal panel, sweeping off to the right */}
      <div data-curtain aria-hidden="true" className="curtain absolute inset-0 z-[60] grid place-items-center bg-brand motion-reduce:hidden">
        <span data-sign className="text-[clamp(3rem,9vw,6rem)]">
          <Logo tone="light" />
        </span>
      </div>
    </section>
  );
}

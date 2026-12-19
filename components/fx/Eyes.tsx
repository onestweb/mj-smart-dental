"use client";

/* ==================================================================
   EYES (after Framer "Eye Follow Button")
   ------------------------------------------------------------------
   <Eyes />  inside a button or link

   Two round eyes whose pupils look toward the pointer wherever it is
   on the page, and blink now and then. On touch screens they look at
   the last tap. Decorative (aria-hidden). Reduced motion: still.
   ================================================================== */

import { useEffect, useRef } from "react";

export default function Eyes({ className = "", white = "#ffffff", pupil = "#0f1f3d" }: { className?: string; white?: string; pupil?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pupils = el.querySelectorAll<HTMLElement>("[data-pupil]");
    const look = (e: PointerEvent) => {
      pupils.forEach((p) => {
        const r = (p.parentElement as HTMLElement).getBoundingClientRect();
        const a = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
        const d = Math.min(r.width * 0.22, Math.hypot(e.clientX - r.left, e.clientY - r.top) / 30);
        p.style.transform = `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px)`;
      });
    };
    const blink = setInterval(() => {
      el.dataset.blink = "1";
      setTimeout(() => delete el.dataset.blink, 160);
    }, 3800);
    window.addEventListener("pointermove", look);
    window.addEventListener("pointerdown", look);
    return () => { window.removeEventListener("pointermove", look); window.removeEventListener("pointerdown", look); clearInterval(blink); };
  }, []);

  return (
    <span ref={ref} aria-hidden className={`group/eyes inline-flex gap-1.5 ${className}`}>
      {[0, 1].map((k) => (
        <span key={k} className="grid size-[1.3em] place-items-center overflow-hidden rounded-full transition-transform duration-150 group-data-[blink]/eyes:scale-y-[0.1]" style={{ background: white }}>
          <span data-pupil className="block size-[0.55em] rounded-full transition-transform duration-150 ease-out" style={{ background: pupil }} />
        </span>
      ))}
    </span>
  );
}

"use client";

/* ==================================================================
   CHAT TO US (chat page)
   ------------------------------------------------------------------
   <ChatDesk />  id="contact" (the assistant steps aside over it),
   with an anchor at #book for every "Book" button on the site.

   The practice lives on WhatsApp, so its contact page is a WhatsApp
   chat. The desk asks four short questions in bubbles (what for, which
   day, your name, your number); the visitor answers with chips or a
   text box at the bottom, and every answer lands as their own green
   bubble. When all four are in, the whole booking request is shown and
   one button opens real WhatsApp with it written out. Answers can be
   changed by tapping "Start again". Nothing is stored or sent anywhere.
   Under the chat: the number to call, and the hours.
   ================================================================== */

import { useEffect, useRef, useState, type FormEvent } from "react";
import Button from "@/components/buttons/Button";
import { SITE, whatsappHref } from "@/components/ui/site";
import { nextOpenDays } from "@/lib/hours";

/* ==================================================================
   1. CONTENT
   ================================================================== */
type Step = { key: string; ask: string; chips?: string[]; input?: { type: string; mode?: "tel" | "text"; placeholder: string; check: (v: string) => string | null } };
const REASONS = ["Check-up", "Not sure, assessment please", "Toothache", "Broken tooth", "Missing teeth", "Something else"];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function ChatDesk() {
  const [days, setDays] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [draft, setDraft] = useState("");
  const [err, setErr] = useState("");
  const [typing, setTyping] = useState(false);
  const scroller = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const d = nextOpenDays(5).map((x) => x.label);
    const f = requestAnimationFrame(() => setDays(d));
    return () => cancelAnimationFrame(f);
  }, []);

  const STEPS: Step[] = [
    { key: "reason", ask: "Dumela! What can we help you with?", chips: REASONS },
    { key: "day", ask: "Which day suits you?", chips: [...days.slice(0, 4), "Any day"] },
    { key: "name", ask: "And your name?", input: { type: "text", mode: "text", placeholder: "Your name", check: (v) => (v.trim().length < 2 ? "Please type your name." : null) } },
    { key: "phone", ask: "Last one: a number we can reach you on?", input: { type: "tel", mode: "tel", placeholder: "Your number", check: (v) => (v.replace(/\D/g, "").length < 9 ? "That number looks short." : null) } },
  ];
  const at = STEPS.findIndex((s) => !answers[s.key]);
  const done = at === -1;
  const step = done ? null : STEPS[at];

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [answers, typing]);

  const answer = (v: string) => {
    if (!step) return;
    setAnswers((a) => ({ ...a, [step.key]: v }));
    setDraft("");
    setErr("");
    setTyping(true);
    setTimeout(() => setTyping(false), 650);
  };
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!step?.input) return;
    const bad = step.input.check(draft);
    if (bad) return setErr(bad);
    answer(draft.trim());
  };
  const msg = `Hi MJ Smart Dental, I'd like to request an appointment.\nFor: ${answers.reason}\nDay: ${answers.day}\nName: ${answers.name}\nNumber: ${answers.phone}`;

  return (
    <section id="contact" aria-labelledby="chat-h" className="py-section">
      <span id="book" className="block scroll-mt-28" />
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <h2 id="chat-h" className="wide text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold uppercase leading-[0.95]">
            Request a visit in four taps
          </h2>
          <p className="mt-5 max-w-md text-[18px]">Answer here and WhatsApp opens with everything typed out. Reception confirms your time in the same chat.</p>
          <a href={`tel:${SITE.phone.tel}`} className="wide mt-10 block py-2 text-[clamp(2rem,4vw,3.2rem)] font-extrabold text-brand">
            {SITE.phone.display}
          </a>
          <p className="text-[16px] font-bold">Call or WhatsApp the same number.</p>
        </div>

        <div className="mx-auto w-full max-w-md rounded-[38px] bg-header-background p-3 text-[#1b2a26]">
          <div className="flex items-center gap-3 rounded-t-[30px] bg-brand px-5 py-4 text-white">
            <span aria-hidden="true" className="wide grid size-11 place-items-center rounded-full bg-white text-[14px] font-extrabold text-brand">
              MJ
            </span>
            <span>
              <span className="block text-[16px] font-bold">MJ Smart Dental</span>
              <span className="block text-[13px] text-white/80">{typing ? "typing…" : "Reception"}</span>
            </span>
          </div>
          <div ref={scroller} className="h-[30rem] overflow-y-auto overscroll-contain bg-[#e9efe9] px-4 py-5" aria-live="polite" data-lenis-prevent>
            <div className="grid gap-2.5">
              {STEPS.map((s, n) => {
                if (n > (done ? STEPS.length - 1 : at)) return null;
                const showAsk = !(n === at && typing);
                return (
                  <div key={s.key} className="grid gap-2.5">
                    {showAsk && <p className="max-w-[80%] rounded-[14px] rounded-tl-[4px] bg-white px-4 py-2.5 text-[16px] [animation:ask-in_.4s_var(--motion-ease)]">{s.ask}</p>}
                    {answers[s.key] && <p className="ml-auto max-w-[80%] rounded-[14px] rounded-tr-[4px] bg-[#d6f5cf] px-4 py-2.5 text-[16px] [animation:ask-in_.3s_var(--motion-ease)]">{answers[s.key]}</p>}
                  </div>
                );
              })}
              {typing && (
                <p className="flex w-16 gap-1.5 rounded-[14px] bg-white px-4 py-4" aria-label="typing">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="size-2 rounded-full bg-[#8a9a96] [animation:typing_1s_infinite]" style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </p>
              )}
              {done && !typing && (
                <div className="grid gap-3 [animation:ask-in_.4s_var(--motion-ease)]">
                  <p className="max-w-[85%] rounded-[14px] rounded-tl-[4px] bg-white px-4 py-2.5 text-[16px]">Thank you, {answers.name.split(" ")[0]}. Tap below and WhatsApp opens with your request.</p>
                  <Button href={whatsappHref(msg)} external>
                    Open WhatsApp
                  </Button>
                </div>
              )}
            </div>
          </div>
          <div className="rounded-b-[30px] bg-white p-3">
            {step?.chips && !typing && (
              <div className="flex flex-wrap gap-2" role="group" aria-label={step.ask}>
                {step.chips.map((c) => (
                  <button key={c} type="button" onClick={() => answer(c)} className="min-h-11 rounded-control bg-brand-light px-3.5 text-[15px] font-bold text-brand transition-colors hover:bg-brand hover:text-white">
                    {c}
                  </button>
                ))}
              </div>
            )}
            {step?.input && !typing && (
              <form onSubmit={onSubmit} className="flex gap-2">
                <label className="sr-only" htmlFor="chat-in">
                  {step.ask}
                </label>
                <input id="chat-in" autoFocus type={step.input.type} inputMode={step.input.mode} autoComplete={step.key === "phone" ? "tel" : "name"} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={step.input.placeholder} className="min-h-12 flex-1 rounded-control bg-surface px-4 outline-none focus:ring-2 focus:ring-brand" />
                <button type="submit" className="min-h-12 rounded-control bg-brand px-5 font-bold text-white">
                  Send
                </button>
              </form>
            )}
            {err && (
              <p role="alert" className="px-1 pt-2 text-[15px] font-bold text-red-700">
                {err}
              </p>
            )}
            {(done || at > 0) && !typing && (
              <button type="button" onClick={() => setAnswers({})} className="mt-2 min-h-11 w-full text-[15px] font-bold text-brand underline underline-offset-4">
                Start again
              </button>
            )}
            <p className="px-1 pt-2 text-[13px] text-[#4d5a57]">
              Your answers stay on this page until you send them. See the{" "}
              <a href="/privacy" className="underline">
                privacy policy
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

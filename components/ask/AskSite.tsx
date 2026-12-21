"use client";

/* ==================================================================
   ASK + WHATSAPP (MJ Smart Dental)
   ------------------------------------------------------------------
   The button is a smartphone standing up from the bottom of the screen,
   for the Smart in the name. A question pops up on its screen, someone
   types, then it buzzes with a green WhatsApp message.

   The logic is in AskWidget.tsx, the answers in answers.ts and the
   look in ask.css (THEME). Only the words and the button live here.
   ================================================================== */

import { Mark } from "@/components/ui/brand/Logo";
import AskWidget, { WaGlyph, type AskConfig, type AskLang } from "./AskWidget";
import "./ask.css";

function Launcher({ lang }: { lang: AskLang }) {
  return (
    <span className="mj-phone">
      <span className="mj-screen">
        <span className="mj-bar">
          <Mark line="#ffffff" />
        </span>
        <span className="mj-msg ask">{lang === "af" ? "Vra MJ" : "Ask MJ"}</span>
        <span className="mj-msg dots">
          <i />
          <i />
          <i />
        </span>
        <span className="mj-msg wa">
          <WaGlyph />
          WhatsApp
        </span>
      </span>
    </span>
  );
}

const CONFIG: AskConfig = {
  id: "mj",
  mark: <Mark />,
  en: {
    assistant: "Ask MJ Smart",
    greet: "Hi there! Quick question? I've got our hours, address and treatments right here.",
    quick: ["When are you open?", "Where are you?"],
  },
  af: {
    assistant: "Vra MJ Smart",
    greet: "Hallo daar! Vinnige vraag? Ek het ons ure, adres en behandelings hier.",
    quick: ["Wanneer is julle oop?", "Waar is julle?"],
  },
  launcher: ({ lang }) => <Launcher lang={lang} />,
};

export default function AskSite() {
  return <AskWidget config={CONFIG} />;
}

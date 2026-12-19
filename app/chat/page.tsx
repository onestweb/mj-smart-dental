/* Chat to us: book in four questions that open WhatsApp, the hours
   board and Golden Heights on the map. Sections live in components/chat/. */

import type { Metadata } from "next";
import ChatDesk from "@/components/chat/ChatDesk";
import HoursBoard from "@/components/chat/HoursBoard";
import QuickAnswers from "@/components/fix/QuickAnswers";
import SignHero from "@/components/inner/SignHero";
import Button from "@/components/buttons/Button";
import { SITE } from "@/components/ui/site";
import { CONTACT_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "Chat to us",
  description: `Book at ${SITE.name} in four quick questions, then send on WhatsApp. Call or WhatsApp ${SITE.phone.display}. ${SITE.addressLine}.`,
};

export default function ChatPage() {
  return (
    <>
      <SignHero
        lift
        word={["Chat", "to us"]}
        label="Chat to MJ Smart Dental"
        text="One number for calls and WhatsApp. Book below in four taps, or just say hello."
        photo={{ src: "/photos/green-chair.jpg", alt: "A patient sitting in a green dental chair, waiting for the dentist", pos: "50% 45%" }}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="#book" variant="sage">Book in four taps</Button>
          <Button href={`tel:${SITE.phone.tel}`} variant="light" arrow={false}>Call {SITE.phone.display}</Button>
        </div>
      </SignHero>
      <ChatDesk />
      <HoursBoard />
      <QuickAnswers id="chat-answers" title="Booking questions" items={CONTACT_FAQ} />
    </>
  );
}

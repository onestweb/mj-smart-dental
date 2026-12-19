/* Pay & medical aid: cash or medical aid, a quote request that builds
   itself, and the money questions. Sections live in components/pay/. */

import type { Metadata } from "next";
import QuickAnswers from "@/components/fix/QuickAnswers";
import BookingBand from "@/components/home/booking/BookingBand";
import SignHero from "@/components/inner/SignHero";
import PayWays from "@/components/pay/PayWays";
import QuoteBuilder from "@/components/pay/QuoteBuilder";
import Button from "@/components/buttons/Button";
import { PAY_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "Pay with cash or medical aid",
  description: "MJ Smart Dental takes cash and medical aids. Ask for a quote on WhatsApp before you come in: 076 427 8367.",
};

export default function PayPage() {
  return (
    <>
      <SignHero
        word={["Cash or", "medical aid"]}
        label="Paying at MJ Smart Dental"
        text="Both are welcome. Ask for a quote on WhatsApp first, and the dentist explains every cost before treatment starts."
        photo={{ src: "/photos/smile-chair.jpg", alt: "A patient smiling in the dental chair", pos: "50% 35%" }}
      >
        <Button href="#quote" variant="sage">Build a quote request</Button>
      </SignHero>
      <PayWays />
      <QuoteBuilder />
      <QuickAnswers id="pay-answers" title="Money questions" items={PAY_FAQ} />
      <BookingBand />
    </>
  );
}

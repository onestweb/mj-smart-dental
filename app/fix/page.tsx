/* What we fix: every treatment as a sign-painter's list you can filter
   by what brought you in, then the treatment questions.
   Sections live in components/fix/ and components/inner/. */

import type { Metadata } from "next";
import FixIndex from "@/components/fix/FixIndex";
import QuickAnswers from "@/components/fix/QuickAnswers";
import BookingBand from "@/components/home/booking/BookingBand";
import SignHero from "@/components/inner/SignHero";
import Button from "@/components/buttons/Button";
import { TREATMENT_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "What we fix",
  description: "Check-ups, fillings, extractions, cleaning, crowns, root canals, dentures, whitening and children's dentistry at MJ Smart Dental, Golden Heights, Welkom.",
};

export default function FixPage() {
  return (
    <>
      <SignHero
        lift
        word={["What", "we fix"]}
        label="What we fix"
        text="Tell us what's wrong in one word and we'll tell you what happens next, how long it takes and roughly what it costs, before anything is done."
        photo={{ src: "/photos/expander.jpg", alt: "A patient smiling wide with a mouth guard in the dental chair", pos: "50% 30%" }}
      >
        <Button href="#index" variant="sage">Find your problem</Button>
      </SignHero>
      <FixIndex />
      <QuickAnswers id="fix-answers" title="Before you sit down" items={TREATMENT_FAQ} />
      <BookingBand />
    </>
  );
}

/* Treatments: every treatment as a sign-painter's list you can filter
   by concern, then the treatment questions. */

import type { Metadata } from "next";
import FixIndex from "@/components/fix/FixIndex";
import QuickAnswers from "@/components/fix/QuickAnswers";
import BookingBand from "@/components/home/booking/BookingBand";
import SignHero from "@/components/inner/SignHero";
import { TREATMENT_FAQ } from "@/lib/content";
import BeforeAfter from "@/components/samples/BeforeAfter";

export const metadata: Metadata = {
  title: "Treatments",
  description: "Dental treatments explained by MJ Smart Dental, Golden Heights, Welkom. Start from what is bothering you and see what each treatment involves.",
};

export default function TreatmentsPage() {
  return (
    <>
      <SignHero
        lift
        word={["Treat", "ments"]}
        label="Treatments"
        text="Start from what is bothering you, then open a treatment to see what it involves and what to ask."
        photo={{ src: "/photos/expander.jpg", alt: "A patient smiling wide with a mouth guard in the dental chair", pos: "50% 30%" }}
      />
      <FixIndex />
      <BeforeAfter start={2} />
      <QuickAnswers id="treatment-answers" title="Before you sit down" items={TREATMENT_FAQ} />
      <BookingBand />
    </>
  );
}

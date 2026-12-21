/* About Us: how a visit works, the dentist, and asking about fees. */

import type { Metadata } from "next";
import Approach from "@/components/about/Approach";
import BookingBand from "@/components/home/booking/BookingBand";
import Dentist from "@/components/home/dentist/Dentist";
import SignHero from "@/components/inner/SignHero";
import PayWays from "@/components/pay/PayWays";
import Team from "@/components/samples/Team";

export const metadata: Metadata = {
  title: "About Us",
  description: "MJ Smart Dental, a general dental practice in Golden Heights, 64 Bok Street, Welkom. How a visit works, who you will see and how to ask about fees.",
};

export default function AboutPage() {
  return (
    <>
      <SignHero
        word={["About", "us"]}
        label="About MJ Smart Dental"
        text="A general dental practice behind the SMART DENTAL sign in Golden Heights."
        photo={{ src: "/photos/green-chair.jpg", alt: "A patient sitting in a green dental chair", pos: "50% 45%" }}
      />
      <Approach />
      <Dentist />
      <Team />
      <PayWays />
      <BookingBand />
    </>
  );
}

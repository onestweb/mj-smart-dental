/* Home page: the sections in order (components/home/<name>/).
   What we fix comes straight after the hero; the hours, map and
   questions live on /chat.
   Navbar, footer, assistant and smooth scrolling come from app/layout.tsx. */

import BookingBand from "@/components/home/booking/BookingBand";
import Dentist from "@/components/home/dentist/Dentist";
import FirstVisit from "@/components/home/firstvisit/FirstVisit";
import Hero from "@/components/home/hero/Hero";
import Practice from "@/components/home/practice/Practice";
import Services from "@/components/home/services/Services";
import Why from "@/components/home/why/Why";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Why />
      <Practice />
      <Dentist />
      <FirstVisit />
      <BookingBand />
    </>
  );
}

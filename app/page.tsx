/* Home page: the sections in order (components/home/<name>/), then the
   chat request (#book), the hours board with the map (#find-us) and
   the common questions. Navbar, footer, assistant and smooth scrolling
   come from app/layout.tsx. */

import ChatDesk from "@/components/chat/ChatDesk";
import HoursBoard from "@/components/chat/HoursBoard";
import QuickAnswers from "@/components/fix/QuickAnswers";
import BookingBand from "@/components/home/booking/BookingBand";
import Concerns from "@/components/home/concerns/Concerns";
import FirstVisit from "@/components/home/firstvisit/FirstVisit";
import Hero from "@/components/home/hero/Hero";
import Practice from "@/components/home/practice/Practice";
import Services from "@/components/home/services/Services";
import Why from "@/components/home/why/Why";
import { HOME_FAQ } from "@/lib/content";
import BeforeAfter from "@/components/samples/BeforeAfter";
import Reviews from "@/components/samples/Reviews";

export default function Home() {
  return (
    <>
      <Hero />
      <Concerns />
      <Services />
      <BeforeAfter />
      <Why />
      <Practice />
      <FirstVisit />
      <Reviews />
      <ChatDesk />
      <HoursBoard />
      <QuickAnswers id="questions" title="Quick answers" items={HOME_FAQ} />
      <BookingBand />
    </>
  );
}

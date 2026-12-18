import { OpeningFrequencySection } from "@/components/sections/OpeningFrequencySection";
import { LineupShowcaseSection } from "@/components/sections/LineupShowcaseSection";
import { TimetableSection } from "@/components/sections/TimetableSection";
import { PosterLabSection } from "@/components/sections/PosterLabSection";
import { TicketPassSection } from "@/components/sections/TicketPassSection";

export default function HomePage() {
  return (
    <>
      <OpeningFrequencySection />
      <LineupShowcaseSection />
      <TimetableSection />
      <PosterLabSection />
      <TicketPassSection />
    </>
  );
}

import type { Metadata } from "next";
import { TicketPassSection } from "@/components/sections/TicketPassSection";

export const metadata: Metadata = {
  title: "Passes & Signal Allocation",
  description:
    "Claim AFTERHOURS // IX 72-hour continuous access passes, archive vinyl editions, and heated concrete chamber lockers.",
};

export default function TicketsPage() {
  return (
    <div className="bg-asphalt pt-16 text-chalk">
      <TicketPassSection />
    </div>
  );
}

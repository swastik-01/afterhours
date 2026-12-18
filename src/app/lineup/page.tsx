import type { Metadata } from "next";
import { LineupPageClient } from "@/components/sections/LineupPageClient";

export const metadata: Metadata = {
  title: "Sonic Roster & Chambers",
  description:
    "Explore the full AFTERHOURS // IX electronic music festival lineup, live A/V sets, acoustic chambers, and personalized running order.",
};

export default function LineupPage() {
  return <LineupPageClient />;
}

import type { Metadata } from "next";
import { PosterStudioClient } from "@/components/sections/PosterStudioClient";

export const metadata: Metadata = {
  title: "Generative Poster Engine",
  description:
    "Create and export animated Swiss-brutalist silkscreen posters synthesized from AFTERHOURS acoustic parameters.",
};

export default function PostersPage() {
  return <PosterStudioClient />;
}

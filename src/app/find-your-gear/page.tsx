import type { Metadata } from "next";
import GearFinder from "@/components/quiz/GearFinder";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/find-your-gear/", {
    title: "Find Your Gear | Redragon",
    description: "Answer four quick questions and get a shortlist of Redragon mice, keyboards or headsets that suit how you play and work.",
  });
}

export default function FindYourGearPage() {
  return <GearFinder />;
}

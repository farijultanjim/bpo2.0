import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { WhoWeAre } from "@/components/about/WhoWeAre";
import { WhatWeDo } from "@/components/about/WhatWeDo";
import { WhyUs } from "@/components/about/WhyUs";
import { HowWeWork } from "@/components/about/HowWeWork";
import { TransitionRoadMap } from "@/components/about/TransitionRoadMap";

export const metadata: Metadata = {
  title: "About NexG | Freight, Logistics & BPO",
  description:
    "Meet the people behind NexG’s 24/7 freight and BPO teams. See how we take over a shift, train specialists, and compare offshore costs with local hiring.",
};

export default function AboutPage() {
  return (
    <main className="overflow-x-clip">
      <AboutHero />
      <WhoWeAre />
      <WhatWeDo />
      <WhyUs />
      <HowWeWork />
      <TransitionRoadMap />
    </main>
  );
}

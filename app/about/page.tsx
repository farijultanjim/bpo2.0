import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { WhoWeAre } from "@/components/about/WhoWeAre";
import { WhatWeDo } from "@/components/about/WhatWeDo";
import { WhyUs } from "@/components/about/WhyUs";
import { HowWeWork } from "@/components/about/HowWeWork";
import { TransitionRoadMap } from "@/components/about/TransitionRoadMap";

export const metadata: Metadata = {
  title: "About Us — Logistics & Freight Forwarding BPO",
  description:
    "Grow your team without adding extra costs. 200+ logistics & freight forwarding domain experts in Bangladesh & Sri Lanka, US offices in NYC & Florida, 24/7 support" + /* ", ISO 27001 certified" + */ ".",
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

import { pageMetadata } from "@/app/lib/seo";
import { AboutHero } from "@/components/about/AboutHero";
import { WhoWeAre } from "@/components/about/WhoWeAre";
import { WhatWeDo } from "@/components/about/WhatWeDo";
import { WhyUs } from "@/components/about/WhyUs";
import { HowWeWork } from "@/components/about/HowWeWork";
import { TransitionRoadMap } from "@/components/about/TransitionRoadMap";

export const metadata = pageMetadata("/about");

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

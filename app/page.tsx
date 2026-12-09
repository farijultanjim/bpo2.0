import { Hero } from "@/components/home/Hero";
import { Craft } from "@/components/home/Craft";
import { Process } from "@/components/home/Process";
import { Metrics } from "@/components/home/Metrics";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Testimonials } from "@/components/home/Testimonials";
import { Faq } from "@/components/home/Faq";
import { ServiceStackPreview } from "@/components/home/ServiceStackPreview";

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <Craft />
      <ServiceStackPreview />
      <Process />
      <Metrics />
      <FeaturedProjects />
      <Testimonials />
      <Faq />
      {/* <Contact /> */}
    </main>
  );
}

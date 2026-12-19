import { CONTACT_EMAIL, GLOBAL_OFFICES } from "./lib/company-contact";
import { siteUrl } from "./lib/seo";
import { serviceCategories } from "./lib/services";
import { Hero } from "@/components/home/Hero";
import { Craft } from "@/components/home/Craft";
import { Process } from "@/components/home/Process";
import { Metrics } from "@/components/home/Metrics";
import { Testimonials } from "@/components/home/Testimonials";
import { Faq } from "@/components/home/Faq";
import { ServiceStackPreview } from "@/components/home/ServiceStackPreview";
import { FluidProjects } from "@/components/home/FluidProjects";

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NexG",
  url: siteUrl,
  email: CONTACT_EMAIL,
  telephone: GLOBAL_OFFICES.flatMap(({ phone }) => phone ? [phone] : []),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "NexG services",
    itemListElement: serviceCategories.map(({ id, title, services }) => ({
      "@type": "OfferCatalog",
      name: title,
      url: siteUrl + "/services#" + id,
      itemListElement: services.map(name => ({
        "@type": "Offer", itemOffered: { "@type": "Service", name },
      })),
    })),
  },
};

export default function Home() {
  return (
    <main id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
      }} />
      <Hero />
      <Craft />
      <ServiceStackPreview />
      <Process />
      <Metrics />
      <FluidProjects />
      <Testimonials />
      <Faq />
    </main>
  );
}

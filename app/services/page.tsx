import { pageMetadata } from "@/app/lib/seo";
import { ServiceCatalog } from "@/components/services/ServiceCatalog";
import { ServicesContact } from "@/components/services/ServicesContact";
import { ServicesHero } from "@/components/services/ServicesHero";

export const metadata = pageMetadata("/services");

export default function ServicesPage() {
  return (
    <main className="bg-background text-foreground">
      <ServicesHero />
      <ServiceCatalog />
      <ServicesContact />
    </main>
  );
}

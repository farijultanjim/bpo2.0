import type { Metadata } from "next";
import { ServiceCatalog } from "@/components/services/ServiceCatalog";
import { ServicesContact } from "@/components/services/ServicesContact";
import { ServicesHero } from "@/components/services/ServicesHero";

export const metadata: Metadata = {
  title: "Freight, BPO, Engineering & Creative Services | NexG",
  description:
    "Explore NexG’s freight and logistics outsourcing, business process outsourcing, specialized back-office support, digital engineering, and creative services.",
};

export default function ServicesPage() {
  return (
    <main className="bg-background text-foreground">
      <ServicesHero />
      <ServiceCatalog />
      <ServicesContact />
    </main>
  );
}

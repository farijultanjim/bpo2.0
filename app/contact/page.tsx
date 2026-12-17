import type { Metadata } from "next";
import ContactClientView from "@/components/contact/ContactClientView";

export const metadata: Metadata = {
  title: "Contact NexG | Discuss Your Team or Project",
  description:
    "Have a shift to cover or a product to launch? Tell NexG about your freight, BPO, engineering, or design needs and the hours you need covered.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-primary text-background">
      <ContactClientView />
    </main>
  );
}

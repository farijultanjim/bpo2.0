import type { Metadata } from "next";
import ContactClientView from "@/components/contact/ContactClientView";

export const metadata: Metadata = {
  title: "Contact — Logistics & Freight Forwarding BPO",
  description:
    "Let's build your offshore freight desk together. Share your workflow requirements, get a response within 24 hours, and launch with 500+ domain specialists.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-primary text-background">
      <ContactClientView />
    </main>
  );
}

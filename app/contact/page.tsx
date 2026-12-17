import { pageMetadata } from "@/app/lib/seo";
import ContactClientView from "@/components/contact/ContactClientView";

export const metadata = pageMetadata("/contact");

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-primary text-background">
      <ContactClientView />
    </main>
  );
}

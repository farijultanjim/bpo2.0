import Link from "next/link";
import { ServiceStackPreview } from "@/components/home/ServiceStackPreview";

export const metadata = {
  title: "Services Preview | Spectra",
  robots: { index: false, follow: false },
};

export default function ServicesPreviewPage() {
  return (
    <main>
      <header className="bg-primary px-5 pb-9 pt-28 text-background sm:px-8 lg:px-12">
        <Link href="/#services" className="text-sm font-bold text-accent hover:underline">
          ← Back to current services
        </Link>
        <h1 className="mt-4 font-bricolage text-4xl font-semibold tracking-tight sm:text-6xl">
          Spectra services
        </h1>
      </header>
      <ServiceStackPreview />
      <div className="bg-primary px-5 py-12 text-background sm:px-8 lg:px-12">
        <Link href="/contact" className="inline-flex rounded-full bg-accent px-6 py-3 font-bold text-primary">
          Talk to Spectra
        </Link>
      </div>
    </main>
  );
}

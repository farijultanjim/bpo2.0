import type { Metadata } from "next";
import { FluidProjects } from "@/components/home/FluidProjects";

export const metadata: Metadata = {
  title: "Work Preview | NexG",
  robots: { index: false, follow: false },
};

export default function WorkPreviewPage() {
  return (
    <main>
      <div className="h-screen">
      </div>
        <FluidProjects />
    </main>
  );
}
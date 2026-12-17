import type { Metadata } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { TextReveals } from "@/components/layout/TextReveals";
import { CustomCursor } from "@/components/ui/CustomCursor";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope-family",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage-family",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Freight & Logistics Outsourcing and BPO | NexG",
  description:
    "Extend your freight desk with 24/7 dispatch, shipment tracking, and customer support. NexG also builds digital products and manages back-office operations.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${bricolage.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        {/* Without JS the intro timeline never runs, so whatever it would have
            revealed has to stay visible on its own. */}
        <noscript>
          <style>{`.invisible{visibility:visible}canvas{opacity:1}`}</style>
        </noscript>
        {/* <CustomCursor /> */}
        <SmoothScroll>
          <TextReveals />
          <Header />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}

"use client";

import { CONTACT_EMAIL } from "@/app/lib/company-contact";

import { useState } from "react";
import { motion } from "framer-motion";
import { MOTION } from "@/app/lib/motion";
import DarkVeil from "@/components/ui/DarkVeil";
import ContactTestimonialsCarousel from "./ContactTestimonialsCarousel";
import ContactFormCard from "./ContactFormCard";
import ContactTrustBar from "./ContactTrustBar";
import ContactFAQDrawer from "./ContactFAQDrawer";

export default function ContactClientView() {
  const [isFAQOpen, setIsFAQOpen] = useState(false);

  return (
    <section className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-primary px-6 pt-28 pb-6 text-background sm:px-10 sm:pt-32 sm:pb-7 lg:h-screen lg:max-h-screen lg:px-12 lg:pt-24 xl:px-16">
      {/* DarkVeil WebGL Shader Background — Smooth Fade In */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <DarkVeil
          hueShift={0}
          noiseIntensity={0}
          scanlineIntensity={0}
          speed={0.5}
          scanlineFrequency={0}
          warpAmount={0}
          accentTint
        />
      </motion.div>

      {/* Top Left Direct Email Fallback */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.6,
          ease: MOTION.signature.framer,
          delay: 0.1,
        }}
        className="relative z-10 mb-4 flex w-full shrink-0 items-center gap-6 sm:mb-5 lg:mb-1"
      >
        <div className="text-sm leading-tight text-background/65">
          <p>Prefer to email us?</p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-sm font-semibold text-accent hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      </motion.div>

      {/* Main Split-Screen Section */}
      <div className="relative z-10 my-auto flex min-h-0 w-full flex-1 flex-col justify-center py-2">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          {/* Left Column on Desktop: Testimonials Marquee */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              ease: MOTION.signature.framer,
              delay: 0.22,
            }}
            className="relative z-0 order-2 -ml-6 flex flex-col justify-center overflow-hidden sm:-ml-10 lg:order-1 lg:col-span-7 lg:-ml-12 lg:mr-[-20px] xl:-ml-16 xl:mr-[-40px]"
          >
            <ContactTestimonialsCarousel />
          </motion.div>

          {/* Right Column on Desktop: High-Contrast Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.75,
              ease: MOTION.signature.framer,
              delay: 0.16,
            }}
            className="relative z-20 order-1 lg:order-2 lg:col-span-5"
          >
            <ContactFormCard />
          </motion.div>
        </div>
      </div>

      {/* Bottom Trust Bar: Checkmarks + FAQ Trigger */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.6,
          ease: MOTION.signature.framer,
          delay: 0.32,
        }}
        className="relative z-10 mt-4 w-full shrink-0 sm:mt-6 lg:mt-2"
      >
        <ContactTrustBar onOpenFAQ={() => setIsFAQOpen(true)} />
      </motion.div>

      {/* Slide-Over FAQ Drawer */}
      <ContactFAQDrawer
        isOpen={isFAQOpen}
        onClose={() => setIsFAQOpen(false)}
      />
    </section>
  );
}

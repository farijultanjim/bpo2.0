"use client";

import Image from "next/image";
import { Marquee } from "@/components/ui/marquee";

export interface ContactTestimonial {
  id: string;
  company: string;
  industry: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

const testimonials: ContactTestimonial[] = [
  {
    id: "atlantic-freight",
    company: "Atlantic Freight",
    industry: "Air & Ocean Forwarding • US",
    quote:
      "Our overnight pre-alerts and HAWB builds used to bottleneck every morning. Their Dhaka desk now closes every file before our New York team logs in.",
    author: "Elena Reed",
    role: "VP of Operations",
    avatar: "/images/people/elena-reed.webp",
  },
  {
    id: "meridian-3pl",
    company: "Meridian 3PL",
    industry: "Control Tower & Drayage • CA",
    quote:
      "They work directly inside our CargoWise instance with zero friction. Exception escalations dropped by half within the first 30 days.",
    author: "Daniel Cho",
    role: "Director of Logistics",
    avatar: "/images/people/daniel-cho.webp",
  },
  {
    id: "harborline",
    company: "Harborline",
    industry: "NVOCC & Customs • UK",
    quote:
      "Having vetted freight specialists aligned to GMT business hours allowed us to scale capacity by 40% without adding local office overhead.",
    author: "Grace Lim",
    role: "Head of Freight Ops",
    avatar: "/images/people/grace-lim.webp",
  },
  {
    id: "pacific-drayage",
    company: "Pacific Drayage",
    industry: "Trucking & Dispatch • AU",
    quote:
      "From carrier tendering to signed POD reconciliation and billing audits, their dispatch pod feels like an extension of our own floor.",
    author: "Tom Brennan",
    role: "Managing Director",
    avatar: "/images/people/tom-brennan.webp",
  },
  /*
  {
    id: "crescent-supply",
    company: "Crescent Supply",
    industry: "MENA Logistics Hub • UAE",
    quote:
      "Structured SOP onboarding, two live pilot runs, and strict ISO 27001 controls gave our enterprise accounts complete confidence from week one.",
    author: "Maya Thompson",
    role: "COO, Crescent Supply",
    avatar: "/images/people/maya-thompson.webp",
  },
  */
];

export default function ContactTestimonialsCarousel() {
  return (
    <div className="flex w-full select-none flex-col justify-center overflow-hidden">
      {/* Seamless edge-fade marquee */}
      <div className="relative w-full overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent_0%,black_70px,black_calc(100%-60px),transparent_100%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_70px,black_calc(100%-60px),transparent_100%)]">
        <Marquee pauseOnHover className="py-2 [--duration:36s] [--gap:1.75rem]">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="flex min-h-[320px] w-[330px] shrink-0 flex-col justify-between rounded-[28px] border border-white/15 bg-white/[0.06] p-8 backdrop-blur-md transition-colors duration-300 hover:border-accent/40 sm:min-h-[350px] sm:w-[400px] sm:p-9 lg:w-[410px] xl:w-[450px]"
            >
              {/* Header: Company + Industry */}
              <div className="mb-4">
                <h3 className="font-bricolage text-[24px] sm:text-[26px] font-bold tracking-tight text-background">
                  {item.company}
                </h3>
                <p className="mt-1 text-xs sm:text-[13px] font-semibold uppercase tracking-wider text-accent/90">
                  {item.industry}
                </p>
              </div>

              {/* Quote */}
              <p className="my-auto py-2 text-[15px] sm:text-[16px] font-normal leading-[1.65] text-background/85">
                &ldquo;{item.quote}&rdquo;
              </p>

              {/* Author Row */}
              <div className="flex items-center gap-3.5 border-t border-white/15 pt-5">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-white/20 bg-white/10">
                  <Image
                    src={item.avatar}
                    alt={item.author}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-bricolage text-[15px] font-semibold text-background">
                    {item.author}
                  </p>
                  <p className="truncate text-[12.5px] font-medium text-background/65">
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
}

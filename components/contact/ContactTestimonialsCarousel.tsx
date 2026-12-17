"use client";

import Image from "next/image";
import { Marquee } from "@/components/ui/marquee";

import { testimonials } from "@/app/lib/testimonials";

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
              {/* Header: Company + role */}
              <div className="mb-4">
                <h3 className="font-bricolage text-[24px] sm:text-[26px] font-bold tracking-tight text-background">
                  {item.company}
                </h3>
                <p className="mt-1 text-xs sm:text-[13px] font-semibold uppercase tracking-wider text-accent/90">
                  {item.role}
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
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-bricolage text-[15px] font-semibold text-background">
                    {item.name}
                  </p>
                  <p className="truncate text-[12.5px] font-medium text-background/65">
                    {item.company}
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

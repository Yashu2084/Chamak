"use client";

import Image from "next/image";
import {
  BatteryCharging,
  CalendarClock,
  Droplets,
  Receipt,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { BENTO_FEATURES } from "@/data/content";
import type { BentoFeature } from "@/types/chamak";
import { RevealOnScroll } from "@/components/RevealOnScroll";

function FeatureIcon({ name }: { name: BentoFeature["iconName"] }) {
  const cls = "h-5 w-5 text-[#D95326]";
  switch (name) {
    case "droplets":
      return <Droplets className={cls} />;
    case "battery-charging":
      return <BatteryCharging className={cls} />;
    case "shield-check":
      return <ShieldCheck className={cls} />;
    case "user-check":
      return <UserCheck className={cls} />;
    case "calendar-clock":
      return <CalendarClock className={cls} />;
    case "receipt":
      return <Receipt className={cls} />;
  }
}

export function WhyChamakSection() {
  return (
    <section
      id="why-chamak"
      className="border-b border-[#DEDAD1] bg-[#EAE7DF] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="max-w-3xl">
          <p className="text-xs font-semibold tracking-widest text-[#D95326] uppercase">
            Built For Indian Parking Bays
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold text-[#22211F] sm:text-4xl lg:text-5xl">
            Why Car Owners Switch to CHAMAK.
          </h2>
          <p className="mt-4 text-base text-[#77756F] sm:text-lg">
            No exaggerated zero-scratch claims — just disciplined detailing
            process, water-measured equipment, and upfront billing.
          </p>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {BENTO_FEATURES.map((feature, index) => {
            const isDarkHighlight = feature.number === "06";
            const hasImage = Boolean(feature.imageSrc);

            return (
              <RevealOnScroll
                key={feature.number}
                delayMs={index * 50}
                className={feature.spanClass || "md:col-span-1"}
              >
                <article
                  className={`flex h-full flex-col justify-between overflow-hidden rounded-sm border ${
                    isDarkHighlight
                      ? "border-[#161615] bg-[#161615] text-[#F6F4EF]"
                      : "border-[#DEDAD1] bg-[#FFFFFF] text-[#22211F]"
                  }`}
                >
                  {hasImage && feature.imageSrc && (
                    <div className="relative h-48 w-full overflow-hidden bg-[#161615] sm:h-52">
                      <Image
                        src={feature.imageSrc}
                        alt={feature.imageAlt || feature.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-4 rounded-sm bg-[#161615]/85 px-2.5 py-1 text-xs font-semibold tracking-widest text-[#F6F4EF]">
                        {feature.number}
                      </span>
                    </div>
                  )}

                  <div
                    className={`flex flex-1 flex-col justify-between p-6 ${
                      isDarkHighlight
                        ? "md:flex-row md:items-center md:justify-between md:gap-8"
                        : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        {!hasImage && (
                          <span
                            className={`font-display text-xs font-bold tracking-widest ${
                              isDarkHighlight
                                ? "text-[#D95326]"
                                : "text-[#77756F]"
                            }`}
                          >
                            {feature.number}
                          </span>
                        )}
                        <div
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-sm border ${
                            isDarkHighlight
                              ? "border-white/15 bg-white/5"
                              : "border-[#DEDAD1] bg-[#F6F4EF]"
                          }`}
                        >
                          <FeatureIcon name={feature.iconName} />
                        </div>
                      </div>

                      <h3 className="font-display mt-4 text-xl font-bold">
                        {feature.title}
                      </h3>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          isDarkHighlight
                            ? "max-w-2xl text-[#EAE7DF]/85"
                            : "text-[#77756F]"
                        }`}
                      >
                        {feature.description}
                      </p>
                    </div>

                    <div
                      className={`mt-5 border-t pt-3 text-xs font-semibold ${
                        isDarkHighlight
                          ? "shrink-0 border-white/15 text-[#EAE7DF] md:mt-0 md:border-t-0 md:border-l md:pl-6"
                          : "border-[#DEDAD1] text-[#22211F]"
                      }`}
                    >
                      {feature.detailNote}
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { Calendar, PackageCheck, Sparkles, Truck } from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "@/data/content";
import type { ProcessStep } from "@/types/chamak";
import { RevealOnScroll } from "@/components/RevealOnScroll";

function StepIcon({ name }: { name: ProcessStep["iconName"] }) {
  const cls = "h-5 w-5 text-[#D95326]";
  switch (name) {
    case "package-check":
      return <PackageCheck className={cls} />;
    case "calendar":
      return <Calendar className={cls} />;
    case "truck":
      return <Truck className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
  }
}

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-b border-[#DEDAD1] bg-[#161615] py-20 text-[#F6F4EF] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[#D95326] uppercase">
              How It Works
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Four Steps From Booking to Clean Paint.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#EAE7DF]/75">
            No dropping your car off at an outer-ring studio or waiting in a
            wash queue on Sunday morning.
          </p>
        </RevealOnScroll>

        <div className="relative mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {/* Desktop horizontal connector hairline */}
          <div
            className="pointer-events-none absolute top-7 right-12 left-12 hidden h-px bg-white/15 lg:block"
            aria-hidden="true"
          />

          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <RevealOnScroll key={step.number} delayMs={index * 60}>
              <div className="relative flex h-full flex-col border border-white/10 bg-[#1D1D1B] p-6 lg:border-0 lg:bg-transparent lg:px-5 lg:py-0">
                <div className="flex items-center justify-between lg:justify-start lg:gap-4">
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-sm border border-white/20 bg-[#161615]">
                    <StepIcon name={step.iconName} />
                  </div>
                  <span className="font-display text-xs font-bold tracking-widest text-[#D95326]">
                    STEP {step.number}
                  </span>
                </div>

                <h3 className="font-display mt-6 text-xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#EAE7DF]/75">
                  {step.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

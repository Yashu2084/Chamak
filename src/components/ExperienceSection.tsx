"use client";

import { Info, Quote } from "lucide-react";
import { SAMPLE_EXPERIENCES } from "@/data/content";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export function ExperienceSection() {
  return (
    <section
      id="about-us"
      className="border-b border-[#DEDAD1] bg-[#F6F4EF] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* About Us Editorial Band */}
        <RevealOnScroll className="grid grid-cols-1 gap-8 border-b border-[#DEDAD1] pb-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-widest text-[#D95326] uppercase">
              About CHAMAK
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold text-[#22211F] sm:text-4xl">
              Built Around How Indian Cities Actually Park.
            </h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-[#77756F] lg:col-span-7">
            <p>
              Most car owners in Indian metro apartments face two flawed
              choices: an unverified daily bucket-wipe that scratches clearcoat
              with dirty rags, or driving across town to lose half a weekend at
              a detailing bay.
            </p>
            <p>
              CHAMAK bridges that gap by bringing studio-grade microfibers,
              pH-neutral chemistry, upholstery extractors, and trained detailing
              crews directly to your residential society parking bay — with
              transparent rates and honest scopes of work.
            </p>
          </div>
        </RevealOnScroll>

        {/* Customer Experience (Clearly Labelled Pre-Launch Sample Content) */}
        <div className="pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest text-[#D95326] uppercase">
                Customer Experience Format
              </p>
              <h3 className="font-display mt-2 text-2xl font-bold text-[#22211F] sm:text-3xl">
                Real Feedback Structure. Zero Invented Ratings.
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 rounded-sm border border-[#DEDAD1] bg-[#EAE7DF] px-3 py-1.5 text-xs font-medium text-[#22211F]">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#D95326]" />
              <span>
                Sample development previews — verified customer reviews publish
                post-launch
              </span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SAMPLE_EXPERIENCES.map((item, idx) => (
              <RevealOnScroll key={item.id} delayMs={idx * 60}>
                <article className="flex h-full flex-col justify-between rounded-sm border border-[#DEDAD1] bg-[#FFFFFF] p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Quote className="h-5 w-5 text-[#D95326]" />
                      <span className="rounded-sm bg-[#F6F4EF] px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#77756F] uppercase">
                        {item.isSampleLabel}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#22211F] sm:text-base">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#DEDAD1] pt-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-base font-bold text-[#22211F]">
                        {item.firstName}
                      </span>
                      <span className="text-xs font-medium text-[#77756F]">
                        {item.vehicleModel}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#D95326]">
                      {item.servicePurchased}
                    </p>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

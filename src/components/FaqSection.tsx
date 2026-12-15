"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { FAQS } from "@/data/content";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="border-b border-[#DEDAD1] bg-[#EAE7DF] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="text-left sm:text-center">
          <p className="text-xs font-semibold tracking-widest text-[#D95326] uppercase">
            Common Questions
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold text-[#22211F] sm:text-4xl">
            Everything You Should Know Before Booking.
          </h2>
        </RevealOnScroll>

        <div className="mt-10 divide-y divide-[#DEDAD1] rounded-sm border border-[#DEDAD1] bg-[#FFFFFF]">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            return (
              <div key={faq.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[#F6F4EF]/60 sm:px-7"
                  >
                    <span className="font-display text-base font-semibold text-[#22211F] sm:text-lg">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-[#DEDAD1] transition-transform duration-200 ${
                        isOpen
                          ? "rotate-45 border-[#D95326] bg-[#D95326] text-white"
                          : "bg-[#F6F4EF] text-[#22211F]"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  hidden={!isOpen}
                  className="px-5 pb-5 text-sm leading-relaxed text-[#77756F] sm:px-7 sm:text-base"
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

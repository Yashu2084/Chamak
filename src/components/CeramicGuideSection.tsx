"use client";

import { useState } from "react";
import { ArrowRight, ChevronDown, Info } from "lucide-react";
import { CERAMIC_COMPARISON_ROWS } from "@/data/content";
import { RevealOnScroll } from "@/components/RevealOnScroll";

interface CeramicGuideSectionProps {
  onBookCeramic: () => void;
}

export function CeramicGuideSection({
  onBookCeramic,
}: CeramicGuideSectionProps) {
  const [showTechnicalGuide, setShowTechnicalGuide] = useState(false);

  return (
    <section
      id="ceramic-guide"
      className="border-b border-[#DEDAD1] bg-[#F6F4EF] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-[#D95326] uppercase">
              Ceramic Guide
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold text-[#22211F] sm:text-4xl lg:text-5xl">
              Wax, Polish or Ceramic? Know What You&apos;re Paying For.
            </h2>
            <p className="mt-4 text-base text-[#77756F] sm:text-lg">
              A quick wax adds temporary shine that washes away within weeks.
              Proper ceramic protection starts with paint decontamination and
              machine polishing so the protective layer bonds to clean clearcoat
              rather than sealing swirls underneath.
            </p>
          </div>
        </RevealOnScroll>

        {/* Desktop & Tablet Comparison Table */}
        <div className="mt-10 hidden overflow-hidden rounded-sm border border-[#DEDAD1] bg-[#FFFFFF] md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#DEDAD1] bg-[#EAE7DF]/60">
                <th className="w-1/4 px-6 py-4 font-display text-xs font-bold tracking-widest text-[#77756F] uppercase">
                  Comparison Point
                </th>
                <th className="w-1/4 px-6 py-4 font-display text-base font-bold text-[#22211F]">
                  Regular Car Wash
                </th>
                <th className="w-1/4 px-6 py-4 font-display text-base font-bold text-[#22211F]">
                  Wax / Teflon
                </th>
                <th className="w-1/4 bg-[#161615] px-6 py-4 font-display text-base font-bold text-[#F6F4EF]">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#D95326]" />
                    CHAMAK Ceramic
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DEDAD1]">
              {CERAMIC_COMPARISON_ROWS.map((row) => (
                <tr key={row.criterion} className="align-top">
                  <th
                    scope="row"
                    className="px-6 py-4 text-sm font-semibold text-[#22211F]"
                  >
                    {row.criterion}
                  </th>
                  <td className="px-6 py-4 text-sm text-[#77756F]">
                    {row.regularWash}
                  </td>
                  <td className="px-6 py-4 text-sm text-[#77756F]">
                    {row.waxTeflon}
                  </td>
                  <td className="bg-[#161615]/[0.03] px-6 py-4 text-sm font-medium text-[#22211F]">
                    {row.chamakCeramic}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Comparison Cards (Zero horizontal overflow) */}
        <div className="mt-8 space-y-4 md:hidden">
          {CERAMIC_COMPARISON_ROWS.map((row) => (
            <div
              key={row.criterion}
              className="rounded-sm border border-[#DEDAD1] bg-[#FFFFFF] p-4"
            >
              <h3 className="font-display text-sm font-bold tracking-wide text-[#22211F] uppercase">
                {row.criterion}
              </h3>
              <dl className="mt-3 space-y-2.5 text-sm">
                <div className="border-t border-[#DEDAD1] pt-2">
                  <dt className="text-xs font-semibold text-[#77756F]">
                    Regular Car Wash
                  </dt>
                  <dd className="mt-0.5 text-[#22211F]">{row.regularWash}</dd>
                </div>
                <div className="border-t border-[#DEDAD1] pt-2">
                  <dt className="text-xs font-semibold text-[#77756F]">
                    Wax / Teflon
                  </dt>
                  <dd className="mt-0.5 text-[#22211F]">{row.waxTeflon}</dd>
                </div>
                <div className="rounded-sm bg-[#161615] p-3 text-[#F6F4EF]">
                  <dt className="text-xs font-semibold text-[#D95326]">
                    CHAMAK Ceramic
                  </dt>
                  <dd className="mt-0.5 text-sm">{row.chamakCeramic}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>

        {/* Honest expectations & interactive guide toggle */}
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-sm border border-[#DEDAD1] bg-[#FFFFFF] p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#D95326]" />
            <p className="text-sm text-[#77756F]">
              We avoid blanket &ldquo;9H scratch-proof&rdquo; or unverified
              multi-year guarantees. Actual longevity depends on parking shade,
              wash technique, and product tier documented on your job card.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={() => setShowTechnicalGuide((prev) => !prev)}
              aria-expanded={showTechnicalGuide}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#22211F] px-4 py-2.5 text-sm font-semibold text-[#22211F] transition-colors hover:bg-[#EAE7DF]"
            >
              <span>Learn About Ceramic Coating</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  showTechnicalGuide ? "rotate-180" : ""
                }`}
              />
            </button>
            <button
              type="button"
              onClick={onBookCeramic}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#D95326] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#BF441C]"
            >
              <span>Book Ceramic Shield</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {showTechnicalGuide && (
          <div className="mt-4 grid grid-cols-1 gap-4 rounded-sm border border-[#DEDAD1] bg-[#EAE7DF] p-6 md:grid-cols-3">
            <div>
              <h4 className="font-display text-base font-bold text-[#22211F]">
                1. Why Prep Matters Most
              </h4>
              <p className="mt-1.5 text-sm text-[#77756F]">
                70% of ceramic clarity comes from iron decontamination, claying,
                and single-stage machine polishing before a single drop of
                coating touches the panel.
              </p>
            </div>
            <div>
              <h4 className="font-display text-base font-bold text-[#22211F]">
                2. Covered Bay Requirement
              </h4>
              <p className="mt-1.5 text-sm text-[#77756F]">
                For doorstep ceramic application, we work inside shaded stilt or
                basement parking away from direct noon sun and blowing dust so
                flashing and leveling stay uniform.
              </p>
            </div>
            <div>
              <h4 className="font-display text-base font-bold text-[#22211F]">
                3. Post-Coating Aftercare
              </h4>
              <p className="mt-1.5 text-sm text-[#77756F]">
                Avoid abrasive daily dry-cloth wiping by building cleaners; use
                pH-neutral foam rinses and clean microfiber drying to preserve
                hydrophobic beading.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

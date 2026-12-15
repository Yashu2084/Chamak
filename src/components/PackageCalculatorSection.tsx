"use client";

import { ArrowRight, Car, Check, Droplets, Info } from "lucide-react";
import {
  PACKAGES,
  VEHICLE_CATEGORIES,
  calculatePackagePrice,
  formatINR,
  getPackageById,
  getVehicleCategory,
} from "@/data/pricing";
import type { PackageId, VehicleCategoryId } from "@/types/chamak";
import { RevealOnScroll } from "@/components/RevealOnScroll";

interface PackageCalculatorSectionProps {
  selectedCategory: VehicleCategoryId;
  selectedPackage: PackageId;
  onSelectCategory: (category: VehicleCategoryId) => void;
  onSelectPackage: (pkgId: PackageId) => void;
  onBookPackage: (category: VehicleCategoryId, pkgId: PackageId) => void;
}

export function PackageCalculatorSection({
  selectedCategory,
  selectedPackage,
  onSelectCategory,
  onSelectPackage,
  onBookPackage,
}: PackageCalculatorSectionProps) {
  const activeCategory = getVehicleCategory(selectedCategory);
  const activePackage = getPackageById(selectedPackage);
  const activePrice = calculatePackagePrice(
    activePackage.basePrice,
    selectedCategory
  );

  return (
    <section
      id="packages"
      className="border-b border-[#DEDAD1] bg-[#F6F4EF] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[#D95326] uppercase">
              Smart Car Package Calculator
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold text-[#22211F] sm:text-4xl lg:text-5xl">
              Choose Your Car. Find Your Perfect Detail.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#77756F]">
            All rates automatically scale by vehicle size from a transparent
            base tariff and round cleanly to the nearest ₹50.
          </p>
        </RevealOnScroll>

        {/* Step 1: Select Vehicle Category */}
        <div className="mt-10">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold tracking-widest text-[#22211F] uppercase">
              Step 1 — Select Vehicle Category
            </span>
            <span className="text-xs text-[#77756F]">
              Selected: {activeCategory.name} ({activeCategory.surchargeLabel})
            </span>
          </div>

          <div
            role="radiogroup"
            aria-label="Vehicle Category"
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {VEHICLE_CATEGORIES.map((cat) => {
              const isSelected = cat.id === selectedCategory;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`flex cursor-pointer flex-col items-start rounded-sm border p-4 text-left transition-all ${
                    isSelected
                      ? "border-[#D95326] bg-[#161615] text-[#F6F4EF]"
                      : "border-[#DEDAD1] bg-[#FFFFFF] text-[#22211F] hover:border-[#22211F]/40"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-display text-base font-bold">
                      <Car
                        className={`h-4 w-4 ${
                          isSelected ? "text-[#D95326]" : "text-[#77756F]"
                        }`}
                      />
                      {cat.name}
                    </span>
                    <span
                      className={`rounded-sm px-2 py-0.5 text-[11px] font-semibold ${
                        isSelected
                          ? "bg-[#D95326] text-white"
                          : "bg-[#EAE7DF] text-[#22211F]"
                      }`}
                    >
                      {cat.surchargeLabel}
                    </span>
                  </div>
                  <p
                    className={`mt-2 text-xs font-medium ${
                      isSelected ? "text-[#EAE7DF]/85" : "text-[#77756F]"
                    }`}
                  >
                    {cat.examples}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Three Pricing Packages */}
        <div className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-semibold tracking-widest text-[#22211F] uppercase">
              Step 2 — Compare &amp; Select Detailing Package
            </span>
            <span className="text-xs text-[#77756F]">
              Doorstep visit included · Zero hidden add-ons
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PACKAGES.map((pkg) => {
              const price = calculatePackagePrice(
                pkg.basePrice,
                selectedCategory
              );
              const isSelected = pkg.id === selectedPackage;

              return (
                <article
                  key={pkg.id}
                  onClick={() => onSelectPackage(pkg.id)}
                  className={`relative flex cursor-pointer flex-col justify-between rounded-sm border p-6 transition-all sm:p-7 ${
                    isSelected
                      ? "border-[#D95326] bg-[#FFFFFF] ring-1 ring-[#D95326]"
                      : "border-[#DEDAD1] bg-[#FFFFFF] hover:border-[#22211F]/40"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold tracking-widest text-[#D95326] uppercase">
                        {pkg.code}
                      </span>
                      {pkg.recommended && (
                        <span className="rounded-sm bg-[#EAE7DF] px-2.5 py-0.5 text-[11px] font-semibold text-[#22211F]">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <h3 className="font-display mt-2 text-2xl font-bold text-[#22211F]">
                      {pkg.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#77756F]">
                      {pkg.tagline}
                    </p>

                    <div className="mt-5 flex items-baseline gap-2.5 border-y border-[#DEDAD1] py-4">
                      <span className="font-display text-3xl font-bold text-[#22211F] sm:text-4xl">
                        {formatINR(price)}
                      </span>
                      <span className="text-xs font-medium text-[#77756F]">
                        for {activeCategory.name}
                        {activeCategory.multiplier > 1
                          ? ` (Base ${formatINR(pkg.basePrice)})`
                          : ""}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#77756F]">
                      <span>Est. time: {pkg.durationLabel}</span>
                      <span className="inline-flex items-center gap-1">
                        <Droplets className="h-3.5 w-3.5 text-[#D95326]" />
                        {pkg.waterUsageLabel}
                      </span>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {pkg.includes.map((inc) => (
                        <li
                          key={inc}
                          className="flex items-start gap-2.5 text-sm text-[#22211F]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D95326]" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>

                    {pkg.disclaimer && (
                      <div className="mt-5 flex items-start gap-2 rounded-sm border border-[#DEDAD1] bg-[#F6F4EF] p-3 text-xs leading-relaxed text-[#77756F]">
                        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D95326]" />
                        <span>{pkg.disclaimer}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-7 pt-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectPackage(pkg.id);
                        onBookPackage(selectedCategory, pkg.id);
                      }}
                      className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-semibold transition-colors ${
                        isSelected
                          ? "bg-[#D95326] text-white hover:bg-[#BF441C]"
                          : "border border-[#22211F] bg-transparent text-[#22211F] hover:bg-[#161615] hover:text-white"
                      }`}
                    >
                      <span>Book {pkg.name}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Live Selection Summary Bar */}
        <div className="mt-8 rounded-sm border border-[#DEDAD1] bg-[#161615] p-5 text-[#F6F4EF] sm:p-6">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider text-[#D95326] uppercase">
                <span>Selected Configuration</span>
                <span className="text-white/30">•</span>
                <span className="text-[#EAE7DF]">
                  {activeCategory.name} ({activeCategory.examples})
                </span>
              </div>
              <div className="flex flex-wrap items-baseline gap-3">
                <h4 className="font-display text-xl font-bold text-white sm:text-2xl">
                  {activePackage.code}: {activePackage.name}
                </h4>
                <span className="font-display text-2xl font-bold text-[#D95326]">
                  {formatINR(activePrice)}
                </span>
              </div>
              <p className="text-xs text-[#EAE7DF]/75 sm:text-sm">
                Includes: {activePackage.includes.join(" · ")}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onBookPackage(selectedCategory, selectedPackage)}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#D95326] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#BF441C]"
            >
              <span>Book Selected Slot</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

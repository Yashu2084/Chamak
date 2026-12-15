"use client";

import Image from "next/image";
import { ArrowDown, ArrowRight, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { HERO_CONTENT } from "@/data/content";

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#161615] pt-20 pb-16 text-[#F6F4EF] sm:min-h-[95vh] lg:pt-24 lg:pb-20"
    >
      {/* Full-bleed cinematic automotive photograph */}
      <div className="absolute inset-0">
        <Image
          src={HERO_CONTENT.imageSrc}
          alt={HERO_CONTENT.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_55%] sm:object-[62%_58%] lg:object-center"
        />
        {/* Warm editorial dark overlay for high contrast readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(22,22,21,0.92) 0%, rgba(22,22,21,0.74) 48%, rgba(22,22,21,0.38) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(22,22,21,0.58) 0%, rgba(22,22,21,0) 28%, rgba(22,22,21,0.72) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 border border-white/15 bg-[#161615]/60 px-3 py-1.5 text-xs font-medium tracking-wider text-[#EAE7DF] uppercase">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#D95326]"
              aria-hidden="true"
            />
            {HERO_CONTENT.eyebrow}
          </div>

          <h1 className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            <span className="block">{HERO_CONTENT.headlineLine1}</span>
            <span className="mt-1 block text-[#EAE7DF]">
              {HERO_CONTENT.headlineLine2}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#EAE7DF]/90 sm:text-lg">
            {HERO_CONTENT.description}
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#packages"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#D95326] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#BF441C]"
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-sm border border-white/30 bg-[#161615]/45 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              <span>{HERO_CONTENT.secondaryCta}</span>
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 border-t border-white/15 pt-6 sm:grid-cols-3 sm:gap-6">
            <div className="flex items-center gap-2.5 text-sm text-[#EAE7DF]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#D95326]" />
              <span>{HERO_CONTENT.trustIndicators[0]}</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[#EAE7DF]">
              <MapPin className="h-4 w-4 shrink-0 text-[#D95326]" />
              <span>{HERO_CONTENT.trustIndicators[1]}</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[#EAE7DF]">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D95326]" />
              <span>{HERO_CONTENT.trustIndicators[2]}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#services"
        aria-label="Scroll to services"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-xs font-medium tracking-widest text-[#EAE7DF]/75 uppercase transition-colors hover:text-white sm:inline-flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5" />
      </a>
    </section>
  );
}

"use client";

import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { SERVICES } from "@/data/content";
import { formatINR, getPackageById } from "@/data/pricing";
import type { PackageId } from "@/types/chamak";
import { RevealOnScroll } from "@/components/RevealOnScroll";

interface ServicesSectionProps {
  onSelectServicePackage: (packageId: PackageId) => void;
}

export function ServicesSection({
  onSelectServicePackage,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="border-b border-[#DEDAD1] bg-[#F6F4EF] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="max-w-3xl">
          <p className="text-xs font-semibold tracking-widest text-[#D95326] uppercase">
            Our Detailing Craft
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold text-[#22211F] sm:text-4xl lg:text-5xl">
            Your Car Deserves Better Than a Regular Wash.
          </h2>
          <p className="mt-4 text-base text-[#77756F] sm:text-lg">
            Daily dry-cloth wiping leaves fine swirl marks and pushes grime into
            clearcoat. Every CHAMAK service uses measured products, separated
            microfibers, and bay-friendly equipment.
          </p>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {SERVICES.map((service, index) => {
            const pkg = getPackageById(service.startingPackageId);
            return (
              <RevealOnScroll key={service.id} delayMs={index * 60}>
                <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#DEDAD1] bg-[#FFFFFF] transition-colors hover:border-[#22211F]/35">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE7DF]">
                    <Image
                      src={service.imageSrc}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute top-3 left-3 border border-white/20 bg-[#161615]/85 px-2.5 py-1 text-xs font-semibold tracking-widest text-[#F6F4EF]">
                      {service.code}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-display text-2xl font-bold text-[#22211F]">
                          {service.title}
                        </h3>
                        <div className="shrink-0 text-right">
                          <span className="block text-[11px] font-medium tracking-wider text-[#77756F] uppercase">
                            Starts at
                          </span>
                          <span className="font-display text-lg font-bold text-[#22211F]">
                            {formatINR(pkg.basePrice)}
                          </span>
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#77756F] sm:text-base">
                        {service.description}
                      </p>

                      <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-[#DEDAD1] pt-5 sm:grid-cols-2">
                        {service.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-sm text-[#22211F]"
                          >
                            <Check className="h-4 w-4 shrink-0 text-[#D95326]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#DEDAD1] pt-5">
                      <span className="text-xs font-medium text-[#77756F]">
                        {pkg.durationLabel} · Hatchback base rate
                      </span>
                      <a
                        href="#packages"
                        onClick={() =>
                          onSelectServicePackage(service.targetPackageId)
                        }
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D95326] transition-colors hover:text-[#BF441C]"
                      >
                        <span>Learn More</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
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

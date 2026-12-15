"use client";

import {
  useCallback,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { RevealOnScroll } from "@/components/RevealOnScroll";

type TransformationTab = "exterior" | "interior";

const TRANSFORMATIONS: Record<
  TransformationTab,
  {
    label: string;
    title: string;
    caption: string;
    beforeSrc: string;
    afterSrc: string;
    beforeAlt: string;
    afterAlt: string;
  }
> = {
  exterior: {
    label: "Exterior Transformation",
    title: "Dusty Basement Film to Deep Paint Gloss",
    caption:
      "Same vehicle hood & front quarter photographed under identical ambient light — lifting dry parking dust and restoring clearcoat clarity.",
    beforeSrc: "/images/ba-exterior-before.webp",
    afterSrc: "/images/ba-exterior-after.webp",
    beforeAlt:
      "Dark SUV hood and fender covered in dull parking dust and road film before CHAMAK detailing",
    afterAlt:
      "Same dark SUV hood and fender after CHAMAK snow foam wash and microfiber paint finish",
  },
  interior: {
    label: "Interior Transformation",
    title: "Cabin Dust & Scuffs to Matte-Conditioned Leather",
    caption:
      "Same rear cabin upholstery and door trim — extracting embedded fine dust and restoring natural, non-greasy leather sheen.",
    beforeSrc: "/images/ba-interior-before.webp",
    afterSrc: "/images/ba-interior-after.webp",
    beforeAlt:
      "Rear car leather seat and door trim with fine dust haze before CHAMAK deep interior dry-cleaning",
    afterAlt:
      "Same rear car leather seat and quilted trim after CHAMAK shampooing and conditioning",
  },
};

export function BeforeAfterSection() {
  const [activeTab, setActiveTab] = useState<TransformationTab>("exterior");
  const [sliderPos, setSliderPos] = useState<number>(52);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = TRANSFORMATIONS[activeTab];

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(96, Math.max(4, pct));
    setSliderPos(clamped);
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 3;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSliderPos((prev) => Math.max(4, prev - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSliderPos((prev) => Math.min(96, prev + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setSliderPos(4);
    } else if (e.key === "End") {
      e.preventDefault();
      setSliderPos(96);
    }
  };

  return (
    <section
      id="before-after"
      className="border-b border-[#DEDAD1] bg-[#EAE7DF] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[#D95326] uppercase">
              Visible Difference
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold text-[#22211F] sm:text-4xl">
              Drag to Compare Before &amp; After.
            </h2>
            <p className="mt-3 text-base text-[#77756F]">
              Inspect how proper decontamination, upholstery extraction, and
              residue-free finishing restore both exterior paint and cabin trim.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Transformation Category"
            className="inline-flex w-full rounded-sm border border-[#DEDAD1] bg-[#FFFFFF] p-1 sm:w-auto"
          >
            {(["exterior", "interior"] as const).map((tabKey) => {
              const isSelected = activeTab === tabKey;
              return (
                <button
                  key={tabKey}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveTab(tabKey);
                    setSliderPos(52);
                  }}
                  className={`flex-1 cursor-pointer rounded-sm px-4 py-2.5 text-xs font-semibold transition-colors sm:flex-none sm:text-sm ${
                    isSelected
                      ? "bg-[#161615] text-[#F6F4EF]"
                      : "text-[#77756F] hover:text-[#22211F]"
                  }`}
                >
                  {TRANSFORMATIONS[tabKey].label}
                </button>
              );
            })}
          </div>
        </RevealOnScroll>

        <div className="mt-10 rounded-sm border border-[#DEDAD1] bg-[#FFFFFF] p-3 sm:p-4">
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-sm bg-[#161615] touch-pan-y"
          >
            {/* Base layer: AFTER */}
            <Image
              src={current.afterSrc}
              alt={current.afterAlt}
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="pointer-events-none object-cover"
            />

            {/* Clipped top layer: BEFORE */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <Image
                src={current.beforeSrc}
                alt={current.beforeAlt}
                fill
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="pointer-events-none object-cover"
              />
            </div>

            {/* Labels */}
            <span className="pointer-events-none absolute top-3 left-3 rounded-sm border border-white/20 bg-[#161615]/85 px-2.5 py-1 text-xs font-semibold tracking-wider text-[#F6F4EF] uppercase sm:top-4 sm:left-4">
              Before
            </span>
            <span className="pointer-events-none absolute top-3 right-3 rounded-sm border border-white/20 bg-[#D95326] px-2.5 py-1 text-xs font-semibold tracking-wider text-white uppercase sm:top-4 sm:right-4">
              After
            </span>

            {/* Vertical divider & accessible slider handle */}
            <div
              role="slider"
              tabIndex={0}
              aria-label={`${current.label} comparison slider`}
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={Math.round(sliderPos)}
              onKeyDown={handleKeyDown}
              className="absolute inset-y-0 z-20 -translate-x-1/2 cursor-ew-resize focus:outline-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="mx-auto h-full w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.45)]" />
              <div
                className={`absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#161615] text-white shadow-md transition-transform ${
                  isDragging ? "scale-105 bg-[#D95326]" : "hover:bg-[#D95326]"
                }`}
              >
                <MoveHorizontal className="h-5 w-5" />
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-2 px-1 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-lg font-bold text-[#22211F]">
                {current.title}
              </h3>
              <p className="text-sm text-[#77756F]">{current.caption}</p>
            </div>
            <p className="shrink-0 text-xs font-medium text-[#77756F]">
              Drag handle or use Left / Right arrow keys
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { formatINR } from "@/data/pricing";

interface MobileStickyBarProps {
  packageName: string;
  price: number;
  onOpenBooking: () => void;
}

export function MobileStickyBar({
  packageName,
  price,
  onOpenBooking,
}: MobileStickyBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#DEDAD1] bg-[#F6F4EF]/95 px-4 py-3 backdrop-blur-sm md:hidden">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-[#77756F]">
            {packageName}
          </p>
          <p className="font-display text-base font-bold text-[#22211F]">
            {formatINR(price)}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenBooking}
          className="shrink-0 cursor-pointer rounded-sm bg-[#D95326] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#BF441C]"
        >
          Book Slot
        </button>
      </div>
    </div>
  );
}

import type {
  DetailingPackage,
  PackageId,
  TimeSlotConfig,
  TimeSlotId,
  VehicleCategory,
  VehicleCategoryId,
} from "@/types/chamak";

export const VEHICLE_CATEGORIES: readonly VehicleCategory[] = [
  {
    id: "hatchback",
    name: "Hatchback",
    shortLabel: "Hatchback",
    examples: "Swift, Baleno, i10",
    multiplier: 1.0,
    surchargeLabel: "Base price",
    description: "Compact city hatchbacks and entry micro-SUVs.",
  },
  {
    id: "sedan",
    name: "Sedan",
    shortLabel: "Sedan",
    examples: "Honda City, Verna, Dzire",
    multiplier: 1.15,
    surchargeLabel: "+15% over base",
    description: "Compact and executive three-box sedans.",
  },
  {
    id: "compact_suv",
    name: "Compact SUV",
    shortLabel: "Compact SUV",
    examples: "Creta, Nexon, Brezza",
    multiplier: 1.25,
    surchargeLabel: "+25% over base",
    description: "Sub-4m and mid-size urban crossovers.",
  },
  {
    id: "full_suv",
    name: "Full SUV",
    shortLabel: "Full SUV",
    examples: "Fortuner, XUV700, Scorpio-N",
    multiplier: 1.45,
    surchargeLabel: "+45% over base",
    description: "Three-row SUVs, MPVs, and full-size body-on-frame vehicles.",
  },
] as const;

export const PACKAGES: readonly DetailingPackage[] = [
  {
    id: "quick_foam",
    code: "PACKAGE A",
    name: "Quick Foam & Vac",
    tagline: "Routine doorstep exterior foam wash and cabin refresh",
    basePrice: 499,
    durationLabel: "45–60 mins",
    waterUsageLabel: "~15–18 L controlled usage",
    includes: [
      "pH-neutral snow foam",
      "Exterior wash",
      "Alloy cleaning",
      "Interior vacuum",
      "Microfiber drying",
    ],
  },
  {
    id: "deep_spa",
    code: "PACKAGE B",
    name: "Deep Spa & Dry Clean",
    tagline: "Thorough upholstery shampooing and interior sanitisation",
    basePrice: 1399,
    durationLabel: "2–2.5 hours",
    waterUsageLabel: "~18–22 L controlled usage",
    recommended: true,
    includes: [
      "Seat and roof shampooing",
      "Carpet deep cleaning",
      "Dashboard conditioning",
      "Interior vacuum",
      "AC vent cleaning",
    ],
  },
  {
    id: "ceramic_shield",
    code: "PACKAGE C",
    name: "Chamak Ceramic Shield",
    tagline: "Decontamination, single-stage polish, and ceramic protection",
    basePrice: 4499,
    durationLabel: "4–5 hours",
    waterUsageLabel: "~22–28 L controlled usage",
    includes: [
      "Paint inspection",
      "Surface preparation",
      "Single-stage machine polishing",
      "Swirl-mark reduction",
      "Professional ceramic coating",
    ],
    disclaimer:
      "Actual ceramic coating performance, gloss retention, and any service warranty depend on the coating grade selected, baseline paint condition, preparation steps, and written service terms.",
  },
] as const;

export const DOORSTEP_CONVENIENCE_FEE = 0;

export const TIME_SLOTS: readonly TimeSlotConfig[] = [
  {
    id: "08:00-10:00",
    label: "8 AM – 10 AM",
    periodLabel: "Morning Slot",
    startHourIst: 8,
    maxCapacity: 4,
  },
  {
    id: "12:00-14:00",
    label: "12 PM – 2 PM",
    periodLabel: "Midday Slot",
    startHourIst: 12,
    maxCapacity: 4,
  },
  {
    id: "16:00-18:00",
    label: "4 PM – 6 PM",
    periodLabel: "Evening Slot",
    startHourIst: 16,
    maxCapacity: 4,
  },
] as const;

export function getVehicleCategory(id: VehicleCategoryId): VehicleCategory {
  const found = VEHICLE_CATEGORIES.find((cat) => cat.id === id);
  if (!found) {
    throw new Error(`Unknown vehicle category: ${id}`);
  }
  return found;
}

export function getPackageById(id: PackageId): DetailingPackage {
  const found = PACKAGES.find((pkg) => pkg.id === id);
  if (!found) {
    throw new Error(`Unknown package: ${id}`);
  }
  return found;
}

export function getTimeSlotById(id: TimeSlotId): TimeSlotConfig {
  const found = TIME_SLOTS.find((slot) => slot.id === id);
  if (!found) {
    throw new Error(`Unknown time slot: ${id}`);
  }
  return found;
}

/**
 * Computes package pricing from the single configured base price and vehicle multiplier.
 * Hatchback preserves the exact starting base price; larger categories add the configured
 * surcharge and round to the nearest ₹50.
 */
export function calculatePackagePrice(
  basePrice: number,
  categoryId: VehicleCategoryId
): number {
  const category = getVehicleCategory(categoryId);
  if (category.multiplier === 1) {
    return basePrice;
  }
  const rawPrice = basePrice * category.multiplier;
  return Math.round(rawPrice / 50) * 50;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

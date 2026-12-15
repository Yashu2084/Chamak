import { z } from "zod";

export const VEHICLE_CATEGORY_IDS = [
  "hatchback",
  "sedan",
  "compact_suv",
  "full_suv",
] as const;

export const PACKAGE_IDS = [
  "quick_foam",
  "deep_spa",
  "ceramic_shield",
] as const;

export const TIME_SLOT_IDS = [
  "08:00-10:00",
  "12:00-14:00",
  "16:00-18:00",
] as const;

/**
 * Returns today's date in YYYY-MM-DD in Asia/Kolkata (IST).
 */
export function getTodayIstDateString(): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(new Date());
}

/**
 * Returns the current hour (0-23) in Asia/Kolkata (IST).
 */
export function getCurrentIstHour(): number {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const hourPart = parts.find((p) => p.type === "hour")?.value ?? "0";
  return Number.parseInt(hourPart, 10);
}

/**
 * Adds `days` to a YYYY-MM-DD date string and returns YYYY-MM-DD.
 */
export function addDaysToDateString(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export const bookingDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Select a valid booking date (YYYY-MM-DD).")
  .refine((val) => {
    const today = getTodayIstDateString();
    const maxDate = addDaysToDateString(today, 60);
    return val >= today && val <= maxDate;
  }, "Booking date must be between today and 60 days from now.");

export const bookingCreateSchema = z.object({
  vehicleCategory: z.enum(VEHICLE_CATEGORY_IDS, {
    message: "Please select a valid car segment.",
  }),
  carBrandModel: z
    .string()
    .trim()
    .min(2, "Enter your car brand and model (e.g. Hyundai Creta).")
    .max(80, "Car brand and model must be 80 characters or fewer."),
  packageId: z.enum(PACKAGE_IDS, {
    message: "Please select a valid service package.",
  }),
  customerName: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(80, "Name must be 80 characters or fewer."),
  mobileNumber: z
    .string()
    .trim()
    .transform(normalizeIndianMobile)
    .refine((val) => /^[6-9]\d{9}$/.test(val), {
      message: "Enter a valid 10-digit Indian mobile number.",
    }),
  email: z
    .string()
    .trim()
    .optional()
    .default("")
    .refine(
      (val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      "Enter a valid email address or leave blank."
    ),
  serviceAddress: z
    .string()
    .trim()
    .min(5, "Enter your complete parking or residential address.")
    .max(220, "Address must be 220 characters or fewer."),
  societyName: z
    .string()
    .trim()
    .min(2, "Enter your society or apartment name.")
    .max(120, "Society name must be 120 characters or fewer."),
  landmark: z
    .string()
    .trim()
    .min(2, "Enter a nearby landmark for easy arrival.")
    .max(120, "Landmark must be 120 characters or fewer."),
  bookingDate: bookingDateSchema,
  timeSlot: z.enum(TIME_SLOT_IDS, {
    message: "Please choose an available time slot.",
  }),
  idempotencyKey: z
    .string()
    .trim()
    .min(8, "Missing booking submission token.")
    .max(100, "Invalid booking submission token."),
});

export type ValidatedBookingInput = z.infer<typeof bookingCreateSchema>;

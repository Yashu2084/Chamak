export type VehicleCategoryId =
  | "hatchback"
  | "sedan"
  | "compact_suv"
  | "full_suv";

export type PackageId = "quick_foam" | "deep_spa" | "ceramic_shield";

export type TimeSlotId = "08:00-10:00" | "12:00-14:00" | "16:00-18:00";

export type BookingStatus = "confirmed" | "rescheduled" | "cancelled";

export interface VehicleCategory {
  id: VehicleCategoryId;
  name: string;
  shortLabel: string;
  examples: string;
  multiplier: number;
  surchargeLabel: string;
  description: string;
}

export interface DetailingPackage {
  id: PackageId;
  code: string;
  name: string;
  tagline: string;
  basePrice: number;
  durationLabel: string;
  waterUsageLabel: string;
  recommended?: boolean;
  includes: string[];
  disclaimer?: string;
}

export interface TimeSlotConfig {
  id: TimeSlotId;
  label: string;
  periodLabel: string;
  startHourIst: number;
  maxCapacity: number;
}

export interface SlotAvailability {
  slotId: TimeSlotId;
  label: string;
  periodLabel: string;
  bookedCount: number;
  maxCapacity: number;
  remaining: number;
  available: boolean;
  reason?: string;
}

export interface BookingFormPayload {
  vehicleCategory: VehicleCategoryId;
  carBrandModel: string;
  packageId: PackageId;
  customerName: string;
  mobileNumber: string;
  email?: string;
  serviceAddress: string;
  societyName: string;
  landmark: string;
  bookingDate: string;
  timeSlot: TimeSlotId;
  idempotencyKey: string;
}

export interface BookingRecord {
  id: number;
  bookingRef: string;
  vehicleCategory: VehicleCategoryId;
  vehicleCategoryLabel: string;
  carBrandModel: string;
  packageId: PackageId;
  packageName: string;
  packagePrice: number;
  additionalCharges: number;
  finalAmount: number;
  customerName: string;
  mobileNumber: string;
  email: string | null;
  serviceAddress: string;
  societyName: string;
  landmark: string;
  bookingDate: string;
  timeSlot: TimeSlotId;
  timeSlotLabel: string;
  status: BookingStatus;
  createdAt: string;
}

export interface ServiceOffering {
  id: string;
  code: string;
  title: string;
  description: string;
  highlights: string[];
  startingPackageId: PackageId;
  imageSrc: string;
  imageAlt: string;
  targetPackageId: PackageId;
}

export interface BentoFeature {
  number: string;
  title: string;
  description: string;
  detailNote: string;
  iconName:
    | "droplets"
    | "battery-charging"
    | "shield-check"
    | "user-check"
    | "calendar-clock"
    | "receipt";
  imageSrc?: string;
  imageAlt?: string;
  spanClass?: string;
}

export interface CeramicComparisonRow {
  criterion: string;
  regularWash: string;
  waxTeflon: string;
  chamakCeramic: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  iconName: "package-check" | "calendar" | "truck" | "sparkles";
}

export interface SampleExperience {
  id: string;
  firstName: string;
  cityArea: string;
  vehicleModel: string;
  servicePurchased: string;
  quote: string;
  isSampleLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

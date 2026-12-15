"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Car,
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  User,
  X,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";
import {
  DOORSTEP_CONVENIENCE_FEE,
  PACKAGES,
  VEHICLE_CATEGORIES,
  calculatePackagePrice,
  formatINR,
  getPackageById,
  getVehicleCategory,
} from "@/data/pricing";
import {
  addDaysToDateString,
  getTodayIstDateString,
  normalizeIndianMobile,
} from "@/lib/validation/booking";
import type {
  BookingRecord,
  PackageId,
  SlotAvailability,
  TimeSlotId,
  VehicleCategoryId,
} from "@/types/chamak";

interface BookingDrawerProps {
  isOpen: boolean;
  initialCategory: VehicleCategoryId;
  initialPackage: PackageId;
  onClose: () => void;
  onVehicleModelChange?: (model: string) => void;
  onCustomerNameChange?: (name: string) => void;
  onBookingDateChange?: (date: string) => void;
}

type BookingStep = 1 | 2 | 3 | 4;

const STEP_LABELS: Record<BookingStep, string> = {
  1: "Vehicle & Package",
  2: "Address & Contact",
  3: "Date & Time Slot",
  4: "Order Summary",
};

function generateIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `chm-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function BookingDrawer({
  isOpen,
  initialCategory,
  initialPackage,
  onClose,
  onVehicleModelChange,
  onCustomerNameChange,
  onBookingDateChange,
}: BookingDrawerProps) {
  const todayIst = useMemo(() => getTodayIstDateString(), []);
  const maxDateIst = useMemo(
    () => addDaysToDateString(todayIst, 60),
    [todayIst]
  );

  const [step, setStep] = useState<BookingStep>(1);
  const [vehicleCategory, setVehicleCategory] =
    useState<VehicleCategoryId>(initialCategory);
  const [carBrandModel, setCarBrandModel] = useState("");
  const [packageId, setPackageId] = useState<PackageId>(initialPackage);

  const [customerName, setCustomerName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [serviceAddress, setServiceAddress] = useState("");
  const [societyName, setSocietyName] = useState("");
  const [landmark, setLandmark] = useState("");

  const [bookingDate, setBookingDate] = useState(todayIst);
  const [timeSlot, setTimeSlot] = useState<TimeSlotId | "">("");

  const [slots, setSlots] = useState<SlotAvailability[]>([]);
  const [loadedDate, setLoadedDate] = useState<string>("");
  const [slotsError, setSlotsError] = useState<string | null>(null);
  const [availabilityTick, setAvailabilityTick] = useState(0);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [idempotencyKey, setIdempotencyKey] = useState<string>(() =>
    generateIdempotencyKey()
  );
  const [confirmedBooking, setConfirmedBooking] =
    useState<BookingRecord | null>(null);

  const slotsLoading = isOpen && !confirmedBooking && loadedDate !== bookingDate && !slotsError;

  // Body scroll lock & Escape handler
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || confirmedBooking) return;
    if (bookingDate < todayIst || bookingDate > maxDateIst) return;

    const controller = new AbortController();
    let cancelled = false;

    fetch(`/api/availability?date=${encodeURIComponent(bookingDate)}`, {
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Unable to load slot availability.");
        }
        return (data.slots ?? []) as SlotAvailability[];
      })
      .then((slotList) => {
        if (cancelled) return;
        setSlots(slotList);
        setSlotsError(null);
        setLoadedDate(bookingDate);
        setTimeSlot((prev) => {
          if (prev && slotList.some((s) => s.slotId === prev && s.available)) {
            return prev;
          }
          const firstAvailable = slotList.find((s) => s.available);
          return firstAvailable ? firstAvailable.slotId : "";
        });
      })
      .catch((err) => {
        if (cancelled || (err instanceof Error && err.name === "AbortError")) {
          return;
        }
        setSlots([]);
        setLoadedDate(bookingDate);
        setSlotsError(
          err instanceof Error ? err.message : "Could not check slots."
        );
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [
    isOpen,
    bookingDate,
    todayIst,
    maxDateIst,
    confirmedBooking,
    availabilityTick,
  ]);

  const refreshAvailability = useCallback(() => {
    setSlotsError(null);
    setLoadedDate("");
    setAvailabilityTick((t) => t + 1);
  }, []);

  const selectedCategoryObj = getVehicleCategory(vehicleCategory);
  const selectedPackageObj = getPackageById(packageId);
  const packagePrice = calculatePackagePrice(
    selectedPackageObj.basePrice,
    vehicleCategory
  );
  const additionalCharges = DOORSTEP_CONVENIENCE_FEE;
  const finalAmount = packagePrice + additionalCharges;

  const validateStep = (targetStep: BookingStep): boolean => {
    const errors: Record<string, string> = {};

    if (targetStep === 1) {
      if (carBrandModel.trim().length < 2) {
        errors.carBrandModel =
          "Enter your car brand and model (e.g. Hyundai Creta).";
      }
    } else if (targetStep === 2) {
      if (customerName.trim().length < 2) {
        errors.customerName = "Enter your full name.";
      }
      const normalizedMobile = normalizeIndianMobile(mobileNumber);
      if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
        errors.mobileNumber = "Enter a valid 10-digit Indian mobile number.";
      }
      if (
        email.trim() !== "" &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
      ) {
        errors.email = "Enter a valid email address or leave blank.";
      }
      if (serviceAddress.trim().length < 5) {
        errors.serviceAddress =
          "Enter your flat / tower / parking bay address.";
      }
      if (societyName.trim().length < 2) {
        errors.societyName = "Enter your society or apartment name.";
      }
      if (landmark.trim().length < 2) {
        errors.landmark = "Enter a nearby landmark.";
      }
    } else if (targetStep === 3) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(bookingDate)) {
        errors.bookingDate = "Select a valid booking date.";
      } else if (bookingDate < todayIst || bookingDate > maxDateIst) {
        errors.bookingDate =
          "Booking date must be between today and 60 days ahead.";
      }
      const selectedSlotObj = slots.find((s) => s.slotId === timeSlot);
      if (!timeSlot || !selectedSlotObj || !selectedSlotObj.available) {
        errors.timeSlot = "Please choose an available time slot.";
      }
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => {
    setSubmitError(null);
    if (!validateStep(step)) return;
    setStep((prev) => (prev < 4 ? ((prev + 1) as BookingStep) : prev));
  };

  const handleBack = () => {
    setSubmitError(null);
    setFieldErrors({});
    setStep((prev) => (prev > 1 ? ((prev - 1) as BookingStep) : prev));
  };

  const handleConfirmBooking = async () => {
    if (isSubmitting) return;
    if (!validateStep(1) || !validateStep(2) || !validateStep(3)) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vehicleCategory,
          carBrandModel: carBrandModel.trim(),
          packageId,
          customerName: customerName.trim(),
          mobileNumber: mobileNumber.trim(),
          email: email.trim(),
          serviceAddress: serviceAddress.trim(),
          societyName: societyName.trim(),
          landmark: landmark.trim(),
          bookingDate,
          timeSlot,
          idempotencyKey,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 409) {
          setSubmitError(
            data.error ||
              "That slot just became unavailable. Please select another slot."
          );
          setStep(3);
          refreshAvailability();
          return;
        }
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        throw new Error(
          data.error || "Unable to complete your booking. Please try again."
        );
      }

      if (!data.booking?.bookingRef) {
        throw new Error("Booking response was incomplete. Please try again.");
      }

      setConfirmedBooking(data.booking as BookingRecord);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Network error while saving booking. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForNewBooking = () => {
    setConfirmedBooking(null);
    setStep(1);
    setCarBrandModel("");
    setFieldErrors({});
    setSubmitError(null);
    setIdempotencyKey(generateIdempotencyKey());
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#161615]/70 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Right-side drawer on desktop, full-screen modal on mobile */}
      <div className="relative z-10 flex h-full w-full flex-col bg-[#F6F4EF] text-[#22211F] shadow-2xl md:max-w-xl md:border-l md:border-[#DEDAD1]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#DEDAD1] bg-[#FFFFFF] px-4 py-4 sm:px-6">
          <div>
            <p className="text-[11px] font-semibold tracking-widest text-[#D95326] uppercase">
              {confirmedBooking ? "Booking Confirmed" : "Doorstep Reservation"}
            </p>
            <h2
              id="booking-drawer-title"
              className="font-display text-xl font-bold text-[#22211F]"
            >
              {confirmedBooking
                ? `Reference ${confirmedBooking.bookingRef}`
                : "Book Your CHAMAK Slot"}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking drawer"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[#DEDAD1] bg-[#F6F4EF] text-[#22211F] transition-colors hover:bg-[#EAE7DF]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Step Indicator (when booking in progress) */}
        {!confirmedBooking && (
          <div className="border-b border-[#DEDAD1] bg-[#EAE7DF]/70 px-4 py-3 sm:px-6">
            <div className="flex items-center justify-between gap-2">
              {([1, 2, 3, 4] as const).map((stepNum) => {
                const isActive = step === stepNum;
                const isDone = step > stepNum;
                return (
                  <button
                    key={stepNum}
                    type="button"
                    disabled={stepNum > step}
                    onClick={() => {
                      if (stepNum < step) setStep(stepNum);
                    }}
                    className={`flex flex-1 flex-col items-start gap-1 text-left ${
                      stepNum < step ? "cursor-pointer" : "cursor-default"
                    }`}
                  >
                    <div
                      className={`h-1 w-full rounded-full transition-colors ${
                        isActive
                          ? "bg-[#D95326]"
                          : isDone
                            ? "bg-[#22211F]"
                            : "bg-[#DEDAD1]"
                      }`}
                    />
                    <span
                      className={`text-[11px] font-semibold ${
                        isActive
                          ? "text-[#D95326]"
                          : isDone
                            ? "text-[#22211F]"
                            : "text-[#77756F]"
                      }`}
                    >
                      0{stepNum}
                      <span className="hidden sm:inline">
                        {" "}
                        · {STEP_LABELS[stepNum].split(" ")[0]}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2 font-display text-sm font-bold text-[#22211F]">
              Step {step} of 4: {STEP_LABELS[step]}
            </p>
          </div>
        )}

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
          {confirmedBooking ? (
            /* ================= RECEIPT VIEW ================= */
            <div className="space-y-6">
              <div className="rounded-sm border border-[#DEDAD1] bg-[#FFFFFF] p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4 border-b border-[#DEDAD1] pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#D95326]/10 text-[#D95326]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#77756F] uppercase">
                        Booking Status
                      </p>
                      <p className="font-display text-lg font-bold text-[#22211F] capitalize">
                        {confirmedBooking.status}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold tracking-wider text-[#77756F] uppercase">
                      Booking Ref
                    </p>
                    <p className="font-display text-base font-bold text-[#D95326]">
                      {confirmedBooking.bookingRef}
                    </p>
                  </div>
                </div>

                <dl className="mt-5 space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#77756F]">Customer</dt>
                    <dd className="text-right font-semibold text-[#22211F]">
                      {confirmedBooking.customerName} (
                      {confirmedBooking.mobileNumber})
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#77756F]">Vehicle</dt>
                    <dd className="text-right font-semibold text-[#22211F]">
                      {confirmedBooking.carBrandModel} ·{" "}
                      {confirmedBooking.vehicleCategoryLabel}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#77756F]">Package</dt>
                    <dd className="text-right font-semibold text-[#22211F]">
                      {confirmedBooking.packageName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#77756F]">Scheduled Slot</dt>
                    <dd className="text-right font-semibold text-[#22211F]">
                      {confirmedBooking.bookingDate} ·{" "}
                      {confirmedBooking.timeSlotLabel}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-[#DEDAD1] pt-3">
                    <dt className="text-[#77756F]">Parking Location</dt>
                    <dd className="max-w-xs text-right text-[#22211F]">
                      {confirmedBooking.societyName},{" "}
                      {confirmedBooking.serviceAddress} (Near{" "}
                      {confirmedBooking.landmark})
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-[#DEDAD1] pt-3 text-base">
                    <dt className="font-display font-bold text-[#22211F]">
                      Payable on Service
                    </dt>
                    <dd className="font-display text-xl font-bold text-[#D95326]">
                      {formatINR(confirmedBooking.finalAmount)}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-sm border border-[#DEDAD1] bg-[#EAE7DF] p-5">
                <p className="text-sm font-medium text-[#22211F]">
                  Need to share society gate entry instructions or reschedule?
                </p>
                <a
                  href={buildWhatsAppUrl({
                    bookingRef: confirmedBooking.bookingRef,
                    customerName: confirmedBooking.customerName,
                    vehicleModel: confirmedBooking.carBrandModel,
                    packageName: confirmedBooking.packageName,
                    bookingDate: `${confirmedBooking.bookingDate} (${confirmedBooking.timeSlotLabel})`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#161615] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#D95326]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Booking Details on WhatsApp</span>
                </a>
              </div>

              <button
                type="button"
                onClick={handleResetForNewBooking}
                className="w-full cursor-pointer rounded-sm border border-[#DEDAD1] bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#22211F] transition-colors hover:bg-[#EAE7DF]"
              >
                Book Another Vehicle
              </button>
            </div>
          ) : (
            /* ================= 4-STEP FORM ================= */
            <div className="space-y-6">
              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-sm border border-[#D95326] bg-[#D95326]/10 p-3.5 text-sm text-[#22211F]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D95326]" />
                  <span>{submitError}</span>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-[#22211F] uppercase">
                      1. Car Segment
                    </label>
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                      {VEHICLE_CATEGORIES.map((cat) => {
                        const active = vehicleCategory === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => setVehicleCategory(cat.id)}
                            className={`flex cursor-pointer flex-col rounded-sm border p-3 text-left transition-colors ${
                              active
                                ? "border-[#D95326] bg-[#161615] text-white"
                                : "border-[#DEDAD1] bg-[#FFFFFF] text-[#22211F] hover:border-[#22211F]/40"
                            }`}
                          >
                            <span className="font-display text-sm font-bold">
                              {cat.name}
                            </span>
                            <span
                              className={`mt-0.5 text-[11px] ${
                                active ? "text-[#EAE7DF]/80" : "text-[#77756F]"
                              }`}
                            >
                              {cat.examples}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-car-model"
                      className="block text-xs font-semibold tracking-wider text-[#22211F] uppercase"
                    >
                      2. Car Brand &amp; Model
                    </label>
                    <div className="relative mt-2">
                      <Car className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#77756F]" />
                      <input
                        id="booking-car-model"
                        type="text"
                        value={carBrandModel}
                        onChange={(e) => {
                          setCarBrandModel(e.target.value);
                          onVehicleModelChange?.(e.target.value);
                          if (fieldErrors.carBrandModel) {
                            setFieldErrors((p) => ({
                              ...p,
                              carBrandModel: "",
                            }));
                          }
                        }}
                        placeholder="e.g. Hyundai Creta, Maruti Swift, Honda City"
                        className="w-full rounded-sm border border-[#DEDAD1] bg-[#FFFFFF] py-3 pr-4 pl-10 text-sm text-[#22211F] placeholder:text-[#77756F]/70 focus:border-[#D95326] focus:outline-none"
                      />
                    </div>
                    {fieldErrors.carBrandModel && (
                      <p className="mt-1.5 text-xs font-medium text-[#D95326]">
                        {fieldErrors.carBrandModel}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-[#22211F] uppercase">
                      3. Service Package
                    </label>
                    <div className="mt-2.5 space-y-2.5">
                      {PACKAGES.map((pkg) => {
                        const active = packageId === pkg.id;
                        const computed = calculatePackagePrice(
                          pkg.basePrice,
                          vehicleCategory
                        );
                        return (
                          <button
                            key={pkg.id}
                            type="button"
                            onClick={() => setPackageId(pkg.id)}
                            className={`flex w-full cursor-pointer items-center justify-between gap-4 rounded-sm border p-4 text-left transition-colors ${
                              active
                                ? "border-[#D95326] bg-[#FFFFFF] ring-1 ring-[#D95326]"
                                : "border-[#DEDAD1] bg-[#FFFFFF] hover:border-[#22211F]/40"
                            }`}
                          >
                            <div>
                              <span className="text-[11px] font-bold tracking-wider text-[#D95326] uppercase">
                                {pkg.code}
                              </span>
                              <p className="font-display text-base font-bold text-[#22211F]">
                                {pkg.name}
                              </p>
                              <p className="mt-0.5 text-xs text-[#77756F]">
                                {pkg.durationLabel} · {pkg.includes[0]},{" "}
                                {pkg.includes[1]}
                              </p>
                            </div>
                            <span className="font-display shrink-0 text-lg font-bold text-[#22211F]">
                              {formatINR(computed)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold tracking-wider text-[#22211F] uppercase"
                    >
                      Full Name *
                    </label>
                    <div className="relative mt-1.5">
                      <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#77756F]" />
                      <input
                        id="booking-name"
                        type="text"
                        autoComplete="name"
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          onCustomerNameChange?.(e.target.value);
                          if (fieldErrors.customerName) {
                            setFieldErrors((p) => ({ ...p, customerName: "" }));
                          }
                        }}
                        placeholder="Enter your full name"
                        className="w-full rounded-sm border border-[#DEDAD1] bg-[#FFFFFF] py-2.5 pr-4 pl-10 text-sm focus:border-[#D95326] focus:outline-none"
                      />
                    </div>
                    {fieldErrors.customerName && (
                      <p className="mt-1 text-xs font-medium text-[#D95326]">
                        {fieldErrors.customerName}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-mobile"
                        className="block text-xs font-semibold tracking-wider text-[#22211F] uppercase"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="booking-mobile"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        value={mobileNumber}
                        onChange={(e) => {
                          setMobileNumber(e.target.value);
                          if (fieldErrors.mobileNumber) {
                            setFieldErrors((p) => ({ ...p, mobileNumber: "" }));
                          }
                        }}
                        placeholder="10-digit mobile number"
                        className="mt-1.5 w-full rounded-sm border border-[#DEDAD1] bg-[#FFFFFF] px-3.5 py-2.5 text-sm focus:border-[#D95326] focus:outline-none"
                      />
                      {fieldErrors.mobileNumber && (
                        <p className="mt-1 text-xs font-medium text-[#D95326]">
                          {fieldErrors.mobileNumber}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-semibold tracking-wider text-[#22211F] uppercase"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (fieldErrors.email) {
                            setFieldErrors((p) => ({ ...p, email: "" }));
                          }
                        }}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-sm border border-[#DEDAD1] bg-[#FFFFFF] px-3.5 py-2.5 text-sm focus:border-[#D95326] focus:outline-none"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1 text-xs font-medium text-[#D95326]">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-society"
                      className="block text-xs font-semibold tracking-wider text-[#22211F] uppercase"
                    >
                      Society / Apartment Name *
                    </label>
                    <input
                      id="booking-society"
                      type="text"
                      value={societyName}
                      onChange={(e) => {
                        setSocietyName(e.target.value);
                        if (fieldErrors.societyName) {
                          setFieldErrors((p) => ({ ...p, societyName: "" }));
                        }
                      }}
                      placeholder="e.g. Prestige Lakeside Habitat, Tower C"
                      className="mt-1.5 w-full rounded-sm border border-[#DEDAD1] bg-[#FFFFFF] px-3.5 py-2.5 text-sm focus:border-[#D95326] focus:outline-none"
                    />
                    {fieldErrors.societyName && (
                      <p className="mt-1 text-xs font-medium text-[#D95326]">
                        {fieldErrors.societyName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-address"
                      className="block text-xs font-semibold tracking-wider text-[#22211F] uppercase"
                    >
                      Full Service Address &amp; Parking Bay *
                    </label>
                    <div className="relative mt-1.5">
                      <MapPin className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-[#77756F]" />
                      <textarea
                        id="booking-address"
                        rows={2}
                        value={serviceAddress}
                        onChange={(e) => {
                          setServiceAddress(e.target.value);
                          if (fieldErrors.serviceAddress) {
                            setFieldErrors((p) => ({
                              ...p,
                              serviceAddress: "",
                            }));
                          }
                        }}
                        placeholder="Flat no., basement/stilt bay number, street & area"
                        className="w-full rounded-sm border border-[#DEDAD1] bg-[#FFFFFF] py-2.5 pr-3.5 pl-10 text-sm focus:border-[#D95326] focus:outline-none"
                      />
                    </div>
                    {fieldErrors.serviceAddress && (
                      <p className="mt-1 text-xs font-medium text-[#D95326]">
                        {fieldErrors.serviceAddress}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-landmark"
                      className="block text-xs font-semibold tracking-wider text-[#22211F] uppercase"
                    >
                      Nearby Landmark *
                    </label>
                    <input
                      id="booking-landmark"
                      type="text"
                      value={landmark}
                      onChange={(e) => {
                        setLandmark(e.target.value);
                        if (fieldErrors.landmark) {
                          setFieldErrors((p) => ({ ...p, landmark: "" }));
                        }
                      }}
                      placeholder="e.g. Opposite Gate 2 / Near Metro Pillar 45"
                      className="mt-1.5 w-full rounded-sm border border-[#DEDAD1] bg-[#FFFFFF] px-3.5 py-2.5 text-sm focus:border-[#D95326] focus:outline-none"
                    />
                    {fieldErrors.landmark && (
                      <p className="mt-1 text-xs font-medium text-[#D95326]">
                        {fieldErrors.landmark}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-semibold tracking-wider text-[#22211F] uppercase"
                    >
                      Select Booking Date *
                    </label>
                    <div className="relative mt-2">
                      <Calendar className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#77756F]" />
                      <input
                        id="booking-date"
                        type="date"
                        min={todayIst}
                        max={maxDateIst}
                        value={bookingDate}
                        onChange={(e) => {
                          setBookingDate(e.target.value);
                          onBookingDateChange?.(e.target.value);
                          if (fieldErrors.bookingDate) {
                            setFieldErrors((p) => ({ ...p, bookingDate: "" }));
                          }
                        }}
                        className="w-full rounded-sm border border-[#DEDAD1] bg-[#FFFFFF] py-3 pr-4 pl-10 text-sm text-[#22211F] focus:border-[#D95326] focus:outline-none"
                      />
                    </div>
                    {fieldErrors.bookingDate && (
                      <p className="mt-1.5 text-xs font-medium text-[#D95326]">
                        {fieldErrors.bookingDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold tracking-wider text-[#22211F] uppercase">
                        Select Available Time Slot *
                      </span>
                      <span className="text-xs text-[#77756F]">
                        Live slot availability
                      </span>
                    </div>

                    {slotsLoading ? (
                      <div className="mt-3 space-y-2.5">
                        {[1, 2, 3].map((n) => (
                          <div
                            key={n}
                            className="h-20 animate-pulse rounded-sm border border-[#DEDAD1] bg-[#EAE7DF]"
                          />
                        ))}
                      </div>
                    ) : slotsError ? (
                      <div className="mt-3 rounded-sm border border-[#D95326] bg-[#FFFFFF] p-4 text-sm text-[#22211F]">
                        <p>{slotsError}</p>
                        <button
                          type="button"
                          onClick={refreshAvailability}
                          className="mt-2 cursor-pointer text-xs font-semibold text-[#D95326] underline"
                        >
                          Retry availability check
                        </button>
                      </div>
                    ) : (
                      <div className="mt-3 space-y-2.5">
                        {slots.map((slot) => {
                          const isSelected = timeSlot === slot.slotId;
                          return (
                            <button
                              key={slot.slotId}
                              type="button"
                              disabled={!slot.available}
                              onClick={() => {
                                setTimeSlot(slot.slotId);
                                if (fieldErrors.timeSlot) {
                                  setFieldErrors((p) => ({
                                    ...p,
                                    timeSlot: "",
                                  }));
                                }
                              }}
                              className={`flex w-full items-center justify-between gap-4 rounded-sm border p-4 text-left transition-colors ${
                                !slot.available
                                  ? "cursor-not-allowed border-[#DEDAD1] bg-[#EAE7DF]/60 opacity-60"
                                  : isSelected
                                    ? "cursor-pointer border-[#D95326] bg-[#161615] text-white"
                                    : "cursor-pointer border-[#DEDAD1] bg-[#FFFFFF] text-[#22211F] hover:border-[#22211F]/40"
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <Clock
                                  className={`h-4 w-4 ${
                                    isSelected
                                      ? "text-[#D95326]"
                                      : "text-[#77756F]"
                                  }`}
                                />
                                <div>
                                  <p className="font-display text-base font-bold">
                                    {slot.label}
                                  </p>
                                  <p
                                    className={`text-xs ${
                                      isSelected
                                        ? "text-[#EAE7DF]/80"
                                        : "text-[#77756F]"
                                    }`}
                                  >
                                    {slot.periodLabel}
                                  </p>
                                </div>
                              </div>
                              <span
                                className={`rounded-sm px-2.5 py-1 text-xs font-semibold ${
                                  !slot.available
                                    ? "bg-[#DEDAD1] text-[#77756F]"
                                    : isSelected
                                      ? "bg-[#D95326] text-white"
                                      : "bg-[#EAE7DF] text-[#22211F]"
                                }`}
                              >
                                {slot.available
                                  ? `${slot.remaining} ${
                                      slot.remaining === 1 ? "slot" : "slots"
                                    } left`
                                  : slot.reason || "Unavailable"}
                              </span>
                            </button>
                          );
                        })}

                        {slots.length > 0 &&
                          slots.every((slot) => !slot.available) && (
                            <p className="text-xs font-medium text-[#D95326]">
                              No slots left on {bookingDate}. Please choose
                              tomorrow or a later date.
                            </p>
                          )}
                      </div>
                    )}

                    {fieldErrors.timeSlot && (
                      <p className="mt-2 text-xs font-medium text-[#D95326]">
                        {fieldErrors.timeSlot}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-5">
                  <div className="rounded-sm border border-[#DEDAD1] bg-[#FFFFFF] p-5">
                    <h3 className="font-display text-base font-bold text-[#22211F]">
                      Order Summary
                    </h3>
                    <dl className="mt-4 space-y-2.5 text-sm">
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#77756F]">Vehicle</dt>
                        <dd className="text-right font-semibold text-[#22211F]">
                          {carBrandModel} ({selectedCategoryObj.name})
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#77756F]">Service Package</dt>
                        <dd className="text-right font-semibold text-[#22211F]">
                          {selectedPackageObj.code}: {selectedPackageObj.name}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#77756F]">Appointment</dt>
                        <dd className="text-right font-semibold text-[#22211F]">
                          {bookingDate} ·{" "}
                          {slots.find((s) => s.slotId === timeSlot)?.label ||
                            timeSlot}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 border-t border-[#DEDAD1] pt-2.5">
                        <dt className="text-[#77756F]">Location</dt>
                        <dd className="max-w-xs text-right text-[#22211F]">
                          {societyName}, {serviceAddress} (Landmark:{" "}
                          {landmark})
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="rounded-sm border border-[#DEDAD1] bg-[#FFFFFF] p-5">
                    <h3 className="font-display text-base font-bold text-[#22211F]">
                      Price Breakdown
                    </h3>
                    <dl className="mt-4 space-y-2.5 text-sm">
                      <div className="flex justify-between">
                        <dt className="text-[#77756F]">
                          Package Price ({selectedCategoryObj.name})
                        </dt>
                        <dd className="font-semibold text-[#22211F]">
                          {formatINR(packagePrice)}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-[#77756F]">
                          Doorstep Visit &amp; Setup Charges
                        </dt>
                        <dd className="font-semibold text-[#22211F]">
                          {additionalCharges === 0
                            ? "₹0 (Included)"
                            : formatINR(additionalCharges)}
                        </dd>
                      </div>
                      <div className="flex justify-between border-t border-[#DEDAD1] pt-3 text-base">
                        <dt className="font-display font-bold text-[#22211F]">
                          Final Payable Amount
                        </dt>
                        <dd className="font-display text-2xl font-bold text-[#D95326]">
                          {formatINR(finalAmount)}
                        </dd>
                      </div>
                    </dl>
                    <p className="mt-3 text-xs text-[#77756F]">
                      Payment is collected after your in-person detailing
                      walkaround via UPI or card.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Action Bar */}
        {!confirmedBooking && (
          <div className="border-t border-[#DEDAD1] bg-[#FFFFFF] px-4 py-4 sm:px-6">
            <div className="flex items-center justify-between gap-3">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={isSubmitting}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-[#DEDAD1] bg-[#F6F4EF] px-4 py-3 text-sm font-semibold text-[#22211F] transition-colors hover:bg-[#EAE7DF] disabled:opacity-50"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back</span>
                </button>
              ) : (
                <div>
                  <span className="block text-[11px] font-semibold tracking-wider text-[#77756F] uppercase">
                    Estimated Total
                  </span>
                  <span className="font-display text-lg font-bold text-[#22211F]">
                    {formatINR(finalAmount)}
                  </span>
                </div>
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#D95326] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#BF441C] sm:flex-none"
                >
                  <span>Continue</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleConfirmBooking}
                  disabled={isSubmitting}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#D95326] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#BF441C] disabled:cursor-wait disabled:opacity-70 sm:flex-none"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Confirming Slot...</span>
                    </>
                  ) : (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Confirm Booking</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

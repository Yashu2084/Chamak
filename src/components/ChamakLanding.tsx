"use client";

import { useState } from "react";
import { calculatePackagePrice, getPackageById } from "@/data/pricing";
import type { PackageId, VehicleCategoryId } from "@/types/chamak";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { BeforeAfterSection } from "@/components/BeforeAfterSection";
import { PackageCalculatorSection } from "@/components/PackageCalculatorSection";
import { WhyChamakSection } from "@/components/WhyChamakSection";
import { CeramicGuideSection } from "@/components/CeramicGuideSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { BookingDrawer } from "@/components/BookingDrawer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { PrivacyNotice } from "@/components/PrivacyNotice";

export function ChamakLanding() {
  const [selectedCategory, setSelectedCategory] =
    useState<VehicleCategoryId>("compact_suv");
  const [selectedPackage, setSelectedPackage] =
    useState<PackageId>("deep_spa");
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSessionId, setBookingSessionId] = useState(0);

  // Live fields mirrored into WhatsApp pre-fill
  const [customerName, setCustomerName] = useState("");
  const [vehicleModel, setVehicleModel] = useState("");
  const [bookingDate, setBookingDate] = useState("");

  const activePackage = getPackageById(selectedPackage);
  const activePrice = calculatePackagePrice(
    activePackage.basePrice,
    selectedCategory
  );

  const handleOpenBooking = (
    category?: VehicleCategoryId,
    pkgId?: PackageId
  ) => {
    if (category) setSelectedCategory(category);
    if (pkgId) setSelectedPackage(pkgId);
    setBookingSessionId((n) => n + 1);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F6F4EF] pb-16 md:pb-0">
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      <main>
        <HeroSection onOpenBooking={() => handleOpenBooking()} />

        <ServicesSection
          onSelectServicePackage={(pkgId) => setSelectedPackage(pkgId)}
        />

        <BeforeAfterSection />

        <PackageCalculatorSection
          selectedCategory={selectedCategory}
          selectedPackage={selectedPackage}
          onSelectCategory={setSelectedCategory}
          onSelectPackage={setSelectedPackage}
          onBookPackage={(cat, pkg) => handleOpenBooking(cat, pkg)}
        />

        <WhyChamakSection />

        <CeramicGuideSection
          onBookCeramic={() =>
            handleOpenBooking(selectedCategory, "ceramic_shield")
          }
        />

        <HowItWorksSection />

        <ExperienceSection />

        <FaqSection />
      </main>

      <Footer />

      <BookingDrawer
        key={bookingSessionId}
        isOpen={bookingOpen}
        initialCategory={selectedCategory}
        initialPackage={selectedPackage}
        onClose={() => setBookingOpen(false)}
        onVehicleModelChange={setVehicleModel}
        onCustomerNameChange={setCustomerName}
        onBookingDateChange={setBookingDate}
      />

      <WhatsAppFloat
        customerName={customerName}
        vehicleModel={vehicleModel}
        packageName={`${activePackage.code}: ${activePackage.name}`}
        bookingDate={bookingDate}
      />

      <MobileStickyBar
        packageName={activePackage.name}
        price={activePrice}
        onOpenBooking={() => handleOpenBooking()}
      />

      <PrivacyNotice />
    </div>
  );
}

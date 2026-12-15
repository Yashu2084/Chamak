export const SITE_CONFIG = {
  brandName: "CHAMAK",
  tagline: "Showroom Wali Chamak. Seedha Aapke Parking Mein.",
  footerTagline: "Better care. Better shine. Right at your doorstep.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  businessPhone: process.env.NEXT_PUBLIC_BUSINESS_PHONE?.trim() || "",
  businessEmail: process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim() || "",
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(
    /[^\d]/g,
    ""
  ),
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() || "",
  instagramHandle: process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE?.trim() || "",
  serviceLocation:
    process.env.NEXT_PUBLIC_SERVICE_LOCATION?.trim() ||
    "Residential societies & private parking bays (serviceable urban zones)",
} as const;

export interface WhatsAppMessageParams {
  customerName?: string;
  vehicleModel?: string;
  packageName?: string;
  bookingDate?: string;
  bookingRef?: string;
}

export function buildWhatsAppUrl(params: WhatsAppMessageParams = {}): string {
  const lines = [
    "Hello CHAMAK team, I would like to enquire about doorstep car detailing.",
  ];

  if (params.bookingRef) {
    lines.push(`Booking Reference: ${params.bookingRef}`);
  }
  if (params.customerName) {
    lines.push(`Name: ${params.customerName}`);
  }
  if (params.vehicleModel) {
    lines.push(`Vehicle Model: ${params.vehicleModel}`);
  }
  if (params.packageName) {
    lines.push(`Selected Package: ${params.packageName}`);
  }
  if (params.bookingDate) {
    lines.push(`Preferred Booking Date: ${params.bookingDate}`);
  }

  const encoded = encodeURIComponent(lines.join("\n"));
  if (SITE_CONFIG.whatsappNumber) {
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
  }
  return `https://api.whatsapp.com/send?text=${encoded}`;
}

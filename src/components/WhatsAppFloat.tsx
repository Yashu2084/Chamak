"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";

interface WhatsAppFloatProps {
  customerName?: string;
  vehicleModel?: string;
  packageName: string;
  bookingDate?: string;
}

export function WhatsAppFloat({
  customerName,
  vehicleModel,
  packageName,
  bookingDate,
}: WhatsAppFloatProps) {
  const href = buildWhatsAppUrl({
    customerName,
    vehicleModel,
    packageName,
    bookingDate,
  });

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with CHAMAK on WhatsApp"
      className="fixed right-4 bottom-20 z-30 inline-flex items-center gap-2 rounded-full border border-[#22211F]/15 bg-[#161615] px-4 py-3 text-xs font-semibold text-[#F6F4EF] shadow-lg transition-colors hover:bg-[#D95326] sm:right-6 sm:bottom-6 sm:text-sm"
    >
      <MessageCircle className="h-4 w-4 text-[#D95326] transition-colors group-hover:text-white" />
      <span>WhatsApp</span>
    </a>
  );
}

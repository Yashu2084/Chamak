"use client";

import { useState } from "react";
import { Mail, MapPin, MessageCircle, Phone, X } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

type PolicyKey = "privacy" | "terms" | "cancellation";

const POLICIES: Record<PolicyKey, { title: string; body: string[] }> = {
  privacy: {
    title: "Privacy Policy",
    body: [
      "CHAMAK collects only the details required to schedule and perform your doorstep car detailing booking: your name, mobile number, optional email address, vehicle model, and society parking address.",
      "Your booking details are used strictly for slot coordination, technician dispatch, and service communication. We do not sell customer contact information to third-party marketers.",
    ],
  },
  terms: {
    title: "Terms & Conditions",
    body: [
      "Vehicle pricing follows the selected body segment tariff shown at booking time. Any heavy tar, tree-sap, or bio-stain add-on outside the selected package is quoted on-site and requires your explicit approval before work begins.",
      "For apartment society bookings, customers are requested to help confirm visitor bay permissions at the society gate if required by their RWA.",
    ],
  },
  cancellation: {
    title: "Cancellation & Reschedule Policy",
    body: [
      "Bookings can be rescheduled or cancelled prior to technician dispatch at zero charge by sharing your booking reference via our WhatsApp desk.",
      "In the event of rain at uncovered open-air parking bays, CHAMAK proactively contacts you to move the slot or switch to covered-bay interior detailing.",
    ],
  },
};

export function Footer() {
  const [openPolicy, setOpenPolicy] = useState<PolicyKey | null>(null);

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#161615] pt-20 pb-10 text-[#F6F4EF]"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 pb-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Left Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="font-display inline-flex items-baseline text-2xl font-bold tracking-tight text-white"
            >
              <span>CHAMAK</span>
              <span
                className="ml-0.5 inline-block h-2 w-2 rounded-full bg-[#D95326]"
                aria-hidden="true"
              />
            </a>
            <p className="mt-4 max-w-xs text-base leading-relaxed text-[#EAE7DF]/80">
              {SITE_CONFIG.footerTagline}
            </p>
            <p className="mt-4 text-xs tracking-wider text-[#77756F] uppercase">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          {/* Middle Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-widest text-[#D95326] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#EAE7DF]/80">
              <li>
                <a href="#home" className="transition-colors hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="transition-colors hover:text-white"
                >
                  Our Services
                </a>
              </li>
              <li>
                <a
                  href="#packages"
                  className="transition-colors hover:text-white"
                >
                  Packages
                </a>
              </li>
              <li>
                <a
                  href="#ceramic-guide"
                  className="transition-colors hover:text-white"
                >
                  Ceramic Guide
                </a>
              </li>
              <li>
                <a
                  href="#about-us"
                  className="transition-colors hover:text-white"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="transition-colors hover:text-white"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-widest text-[#D95326] uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#EAE7DF]/80">
              <li>
                <a
                  href="#services"
                  className="transition-colors hover:text-white"
                >
                  Exterior Detailing
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="transition-colors hover:text-white"
                >
                  Interior Deep Cleaning
                </a>
              </li>
              <li>
                <a
                  href="#ceramic-guide"
                  className="transition-colors hover:text-white"
                >
                  Ceramic Coating
                </a>
              </li>
              <li>
                <a
                  href="#packages"
                  className="transition-colors hover:text-white"
                >
                  Maintenance Wash
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-widest text-[#D95326] uppercase">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#EAE7DF]/80">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D95326]" />
                {SITE_CONFIG.businessPhone ? (
                  <a
                    href={`tel:${SITE_CONFIG.businessPhone}`}
                    className="hover:text-white"
                  >
                    {SITE_CONFIG.businessPhone}
                  </a>
                ) : (
                  <span className="text-[#EAE7DF]/65">
                    Phone line configurable in environment
                  </span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D95326]" />
                {SITE_CONFIG.businessEmail ? (
                  <a
                    href={`mailto:${SITE_CONFIG.businessEmail}`}
                    className="hover:text-white"
                  >
                    {SITE_CONFIG.businessEmail}
                  </a>
                ) : (
                  <span className="text-[#EAE7DF]/65">
                    Email configurable in environment
                  </span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D95326]" />
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp Concierge
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <InstagramIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#D95326]" />
                {SITE_CONFIG.instagramUrl ? (
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    {SITE_CONFIG.instagramHandle || "Instagram"}
                  </a>
                ) : (
                  <span className="text-[#EAE7DF]/65">
                    {SITE_CONFIG.instagramHandle ||
                      "Instagram configurable in environment"}
                  </span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D95326]" />
                <span>{SITE_CONFIG.serviceLocation}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar with hairline border */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/15 pt-8 text-xs text-[#77756F] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setOpenPolicy("privacy")}
              className="cursor-pointer transition-colors hover:text-[#EAE7DF]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setOpenPolicy("terms")}
              className="cursor-pointer transition-colors hover:text-[#EAE7DF]"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => setOpenPolicy("cancellation")}
              className="cursor-pointer transition-colors hover:text-[#EAE7DF]"
            >
              Cancellation Policy
            </button>
          </div>
          <p>© {new Date().getFullYear()} CHAMAK. All rights reserved.</p>
        </div>
      </div>

      {/* Subtle oversized background wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden pt-6 text-center font-display text-[17vw] leading-[0.82] font-bold tracking-tighter text-white/[0.03]"
      >
        CHAMAK
      </div>

      {/* Policy Dialog */}
      {openPolicy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setOpenPolicy(null)}
        >
          <div
            className="w-full max-w-lg rounded-sm border border-[#DEDAD1] bg-[#F6F4EF] p-6 text-[#22211F]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#DEDAD1] pb-3">
              <h4
                id="policy-modal-title"
                className="font-display text-lg font-bold"
              >
                {POLICIES[openPolicy].title}
              </h4>
              <button
                type="button"
                onClick={() => setOpenPolicy(null)}
                aria-label="Close policy dialog"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm border border-[#DEDAD1] bg-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#77756F]">
              {POLICIES[openPolicy].body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}

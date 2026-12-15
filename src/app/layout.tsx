import type { Metadata, Viewport } from "next";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import { SITE_CONFIG } from "@/config/site";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#161615",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "CHAMAK. — Doorstep Car Detailing & Ceramic Coating",
    template: "%s | CHAMAK.",
  },
  description:
    "Showroom Wali Chamak. Seedha Aapke Parking Mein. Professional doorstep car washing, deep interior dry-cleaning, and ceramic protection inside your Indian apartment or society parking.",
  keywords: [
    "doorstep car detailing",
    "car cleaning at home",
    "interior car dry cleaning",
    "ceramic coating doorstep",
    "apartment society car wash",
    "CHAMAK car care",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: "CHAMAK.",
    title: "CHAMAK. — Showroom Wali Chamak. Seedha Aapke Parking Mein.",
    description:
      "Professional exterior detailing, deep interior dry-cleaning, and ceramic protection delivered directly to your parking bay. Transparent pricing, no hidden charges.",
    images: [
      {
        url: "/images/og-chamak.jpg",
        width: 1200,
        height: 630,
        alt: "CHAMAK Doorstep Car Detailing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CHAMAK. — Doorstep Car Detailing & Ceramic Coating",
    description:
      "Showroom Wali Chamak. Seedha Aapke Parking Mein. Transparent vehicle-based pricing at your society parking.",
    images: ["/images/og-chamak.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className="scroll-smooth">
      <body className="min-h-screen bg-[#F6F4EF] text-[#22211F] antialiased selection:bg-[#D95326] selection:text-white">
        {children}
      </body>
    </html>
  );
}

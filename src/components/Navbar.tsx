"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "services", label: "Services", href: "#services" },
  { id: "packages", label: "Packages", href: "#packages" },
  { id: "how-it-works", label: "How It Works", href: "#how-it-works" },
  { id: "ceramic-guide", label: "Ceramic Guide", href: "#ceramic-guide" },
  { id: "about-us", label: "About Us", href: "#about-us" },
] as const;

interface NavbarProps {
  onOpenBooking: () => void;
}

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    for (const el of elements) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? "border-b border-[#DEDAD1] bg-[#F6F4EF]/95 text-[#22211F] backdrop-blur-sm"
            : "border-b border-white/10 bg-transparent text-[#F6F4EF]"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
          <a
            href="#home"
            className="font-display inline-flex items-baseline text-xl font-bold tracking-tight sm:text-2xl"
            aria-label="CHAMAK Home"
          >
            <span>CHAMAK</span>
            <span
              className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-[#D95326] sm:h-2 sm:w-2"
              aria-hidden="true"
            />
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    scrolled
                      ? isActive
                        ? "text-[#D95326]"
                        : "text-[#22211F]/80 hover:text-[#22211F]"
                      : isActive
                        ? "text-white"
                        : "text-[#F6F4EF]/80 hover:text-white"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#D95326]"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenBooking}
              className="hidden cursor-pointer items-center justify-center rounded-sm bg-[#D95326] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#BF441C] lg:inline-flex"
            >
              Book a Slot
            </button>

            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex cursor-pointer items-center justify-center rounded-sm bg-[#D95326] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#BF441C] lg:hidden"
            >
              Book Now
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border transition-colors lg:hidden ${
                scrolled
                  ? "border-[#DEDAD1] text-[#22211F] hover:bg-[#EAE7DF]"
                  : "border-white/25 text-white hover:bg-white/10"
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-height Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 flex flex-col bg-[#161615] text-[#F6F4EF] transition-all duration-300 lg:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-4 sm:px-6">
          <a
            href="#home"
            onClick={handleNavClick}
            className="font-display inline-flex items-baseline text-xl font-bold tracking-tight"
          >
            <span>CHAMAK</span>
            <span
              className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-[#D95326]"
              aria-hidden="true"
            />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-white/20 text-[#F6F4EF] hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav
          aria-label="Mobile Navigation"
          className="flex flex-1 flex-col justify-between px-6 py-8"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link, index) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={handleNavClick}
                    className={`flex items-center justify-between border-b border-white/10 py-4 font-display text-2xl font-semibold transition-colors ${
                      isActive ? "text-[#D95326]" : "text-[#F6F4EF] hover:text-[#D95326]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="text-xs font-medium tracking-widest text-[#77756F]">
                      0{index + 1}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="space-y-4 pt-6">
            <p className="text-sm text-[#EAE7DF]/70">
              Showroom Wali Chamak. Seedha Aapke Parking Mein.
            </p>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="w-full cursor-pointer rounded-sm bg-[#D95326] px-6 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#BF441C]"
            >
              Book Your Detailing Slot
            </button>
          </div>
        </nav>
      </div>
    </>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Sparkles } from "lucide-react";
import { useEnquiryModal } from "./EnquiryModalProvider";

interface NavbarProps {
  companyName: string;
  mobilePrimary: string;
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/events", label: "Events" },
  { href: "/services", label: "Our Services" },
  { href: "/vendors", label: "Vendors" },
  { href: "/gallery", label: "Gallery" },
  { href: "/owners", label: "Owners" },
  { href: "/contact", label: "Contact Us" },
];

export function Navbar({ companyName, mobilePrimary }: NavbarProps) {
  const pathname = usePathname();
  const { openModal } = useEnquiryModal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0A0908]/95 backdrop-blur-md border-b border-[#C9A962]/25 shadow-2xl shadow-black/50"
          : "bg-gradient-to-b from-[#0A0908]/90 via-[#0A0908]/65 to-transparent border-b border-white/5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:rounded-md"
          aria-label={`${companyName} Home`}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A962]/60 bg-[#141210] shadow-inner transition-transform duration-300 group-hover:scale-105">
            <svg
              width="24"
              height="24"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 9L11.5 23L16 13L20.5 23L27 9"
                stroke="#D4AF37"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 6H20"
                stroke="#E8D08B"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <div className="leading-tight">
            <span className="font-display block text-lg font-semibold tracking-wide text-[#FAF8F5] sm:text-xl">
              V Vibes
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.26em] text-[#C9A962]">
              Events &amp; Services
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-[#E8D08B] bg-[#C9A962]/10"
                    : "text-[#FAF8F5]/85 hover:text-[#E8D08B] hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <a
            href={`tel:${mobilePrimary.replace(/[^+\d]/g, "")}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 py-2 text-xs font-medium tracking-wider text-[#E8D08B] transition hover:bg-white/5"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{mobilePrimary}</span>
          </a>
          <button
            type="button"
            onClick={() => openModal({ sourcePage: pathname })}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B68928] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0908] shadow-lg shadow-[#D4AF37]/20 transition hover:brightness-110"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Plan Your Event</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-[#C9A962]/30 bg-[#141210]/90 text-[#FAF8F5] xl:hidden"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#C9A962]/20 bg-[#0A0908]/98 px-4 pb-6 pt-4 backdrop-blur-xl xl:hidden">
          <nav className="grid gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex min-h-11 items-center rounded-lg px-4 py-2.5 text-base font-medium transition-colors ${
                    active
                      ? "bg-[#C9A962]/15 text-[#E8D08B]"
                      : "text-[#FAF8F5]/90 hover:bg-white/5 hover:text-[#E8D08B]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-3 border-t border-[#C9A962]/20 pt-4 sm:flex-row">
            <a
              href={`tel:${mobilePrimary.replace(/[^+\d]/g, "")}`}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border border-[#C9A962]/40 px-4 py-2.5 text-sm font-medium text-[#E8D08B]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {mobilePrimary}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openModal({ sourcePage: pathname });
              }}
              className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B68928] px-5 py-2.5 text-sm font-semibold text-[#0A0908]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Plan Your Event</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

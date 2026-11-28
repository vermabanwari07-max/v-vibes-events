"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";

interface WhatsAppFloatProps {
  whatsappNumber: string;
}

export function WhatsAppFloat({ whatsappNumber }: WhatsAppFloatProps) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  const cleanNumber = whatsappNumber.replace(/[^\d]/g, "") || "919314429277";
  const href = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    "Hello V Vibes Events & Services, I would like to enquire about planning an event."
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with V Vibes Events & Services"
      className="fixed bottom-5 right-5 z-40 inline-flex h-13 items-center gap-2.5 rounded-full border border-[#E8D08B]/40 bg-[#141210]/95 px-4 text-sm font-semibold text-[#FAF8F5] shadow-2xl shadow-black/70 backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[#D4AF37] hover:bg-[#1C1917]"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-[#0A0908]">
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}

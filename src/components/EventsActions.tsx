"use client";

import React from "react";
import { MessageSquare, FileText } from "lucide-react";
import { useEnquiryModal } from "./EnquiryModalProvider";

export function EventCategoryActions({
  categoryTitle,
  services,
}: {
  categoryTitle: string;
  services: string[];
}) {
  const { openModal } = useEnquiryModal();

  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <button
        type="button"
        onClick={() =>
          openModal({
            eventType: categoryTitle,
            services: services.slice(0, 3).join(", "),
            title: `Enquiry — ${categoryTitle}`,
            sourcePage: "events-page",
          })
        }
        className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C9A962] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0908] transition hover:brightness-105"
      >
        <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Enquiry</span>
      </button>

      <button
        type="button"
        onClick={() =>
          openModal({
            eventType: categoryTitle,
            services: `Custom Quotation Request: ${categoryTitle}`,
            title: `Request a Quote — ${categoryTitle}`,
            sourcePage: "events-quote",
          })
        }
        className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[#C9A962]/50 bg-[#141210] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E8D08B] transition hover:border-[#D4AF37] hover:bg-[#1C1917]"
      >
        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Request a Quote</span>
      </button>
    </div>
  );
}

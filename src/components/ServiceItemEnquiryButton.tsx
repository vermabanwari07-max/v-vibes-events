"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useEnquiryModal } from "./EnquiryModalProvider";

export function ServiceItemEnquiryButton({
  groupTitle,
  itemName,
}: {
  groupTitle: string;
  itemName: string;
}) {
  const { openModal } = useEnquiryModal();
  return (
    <button
      type="button"
      onClick={() =>
        openModal({
          eventType: "Individual Event Service",
          services: `${groupTitle} — ${itemName}`,
          title: `Enquire: ${itemName}`,
          sourcePage: "our-event-services",
        })
      }
      className="mt-4 inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#C9A962]/45 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#E8D08B] transition hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A0908]"
    >
      <span>Enquire</span>
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  );
}

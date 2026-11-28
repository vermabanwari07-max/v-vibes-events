"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { X } from "lucide-react";
import { EnquiryForm } from "./EnquiryForm";

interface ModalOptions {
  eventType?: string;
  services?: string;
  title?: string;
  sourcePage?: string;
}

interface EnquiryModalContextValue {
  openModal: (opts?: ModalOptions) => void;
  closeModal: () => void;
}

const EnquiryModalContext = createContext<EnquiryModalContextValue>({
  openModal: () => {},
  closeModal: () => {},
});

export function useEnquiryModal() {
  return useContext(EnquiryModalContext);
}

export function EnquiryModalProvider({
  children,
  whatsappNumber,
}: {
  children: React.ReactNode;
  whatsappNumber: string;
}) {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<ModalOptions>({});

  const openModal = (opts: ModalOptions = {}) => {
    setOptions(opts);
    setOpen(true);
  };

  const closeModal = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <EnquiryModalContext.Provider value={{ openModal, closeModal }}>
      {children}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#C9A962]/40 bg-[#141210] p-6 text-[#FAF8F5] shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close booking enquiry modal"
              className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C9A962]/30 text-[#E8D08B] transition hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A962]">
              V Vibes Concierge Desk
            </p>
            <h2 id="enquiry-modal-title" className="font-display mt-1 text-3xl font-semibold">
              {options.title || "Plan Your Extraordinary Event"}
            </h2>
            <p className="mt-1.5 text-sm text-[#D6D3D1]">
              Share your occasion details and our Jaipur coordination team will craft a tailored proposal.
            </p>
            <div className="mt-6">
              <EnquiryForm
                defaultEventType={options.eventType}
                defaultServices={options.services}
                sourcePage={options.sourcePage || "modal"}
                whatsappNumber={whatsappNumber}
              />
            </div>
          </div>
        </div>
      )}
    </EnquiryModalContext.Provider>
  );
}

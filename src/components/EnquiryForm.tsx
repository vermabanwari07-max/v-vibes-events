"use client";

import React, { useState, useEffect, useRef } from "react";
import { CheckCircle2, Loader2, Send, MessageCircle, AlertCircle } from "lucide-react";

const EVENT_TYPE_OPTIONS = [
  "Wedding Events",
  "Birthday Parties",
  "Corporate Events",
  "Private Parties",
  "Musical & Entertainment Events (Ghazal / Live Band / DJ)",
  "Social & Cultural Events",
  "Individual Event Service",
];

const SERVICE_CHIPS = [
  "Venue & Location",
  "Catering & Food",
  "Decoration & Designing",
  "Music & Entertainment",
  "Photography & Videography",
  "Sound, LED & Stage",
  "Artist / Ghazal Show",
  "Guest Hospitality & Transport",
];

const BUDGET_OPTIONS = [
  "Under ₹2 Lakhs",
  "₹2 Lakhs – ₹5 Lakhs",
  "₹5 Lakhs – ₹15 Lakhs",
  "₹15 Lakhs – ₹35 Lakhs",
  "₹35 Lakhs+",
  "Custom / To Be Discussed",
];

interface EnquiryFormProps {
  defaultEventType?: string;
  defaultServices?: string;
  sourcePage?: string;
  whatsappNumber?: string;
  variant?: "dark" | "light";
  onSuccess?: () => void;
}

export function EnquiryForm({
  defaultEventType = "",
  defaultServices = "",
  sourcePage = "website",
  whatsappNumber = "919314429277",
  variant = "dark",
  onSuccess,
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [eventType, setEventType] = useState(defaultEventType || EVENT_TYPE_OPTIONS[0]);
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [eventLocation, setEventLocation] = useState("Jaipur, Rajasthan");
  const [selectedChips, setSelectedChips] = useState<string[]>(() =>
    defaultServices ? [defaultServices] : []
  );
  const [customServices, setCustomServices] = useState(defaultServices);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [result, setResult] = useState<{
    referenceCode: string;
    emailAckStatus: string;
  } | null>(null);

  const errorSummaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (defaultEventType) setEventType(defaultEventType);
  }, [defaultEventType]);

  useEffect(() => {
    if (defaultServices) {
      setCustomServices(defaultServices);
      setSelectedChips((prev) =>
        prev.includes(defaultServices) ? prev : [defaultServices, ...prev]
      );
    }
  }, [defaultServices]);

  const toggleChip = (chip: string) => {
    setSelectedChips((prev) => {
      const next = prev.includes(chip)
        ? prev.filter((c) => c !== chip)
        : [...prev, chip];
      setCustomServices(next.join(", "));
      return next;
    });
    if (errors.requiredServices) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy.requiredServices;
        return copy;
      });
    }
  };

  const clearFieldError = (field: string) => {
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) nextErrors.name = "Please enter your full name.";
    if (mobile.trim().length < 8) nextErrors.mobile = "Please enter a valid mobile number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    const combinedServices = customServices.trim() || selectedChips.join(", ");
    if (combinedServices.length < 2) {
      nextErrors.requiredServices = "Please select or enter at least one required service.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setTimeout(() => errorSummaryRef.current?.focus(), 0);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          mobile: mobile.trim(),
          email: email.trim(),
          eventType,
          eventDate,
          guestCount,
          eventLocation: eventLocation.trim() || "Jaipur, Rajasthan",
          requiredServices: combinedServices,
          budget,
          message: message.trim(),
          sourcePage,
        }),
      });
      if (res.status === 404 || res.status === 405) {
        const waText = `Hello V Vibes Events & Services, I would like to enquire for ${eventType}.\nName: ${name}\nMobile: ${mobile}\nEmail: ${email}\nDate: ${eventDate || "Flexible"}\nGuests: ${guestCount || "TBD"}\nLocation: ${eventLocation}\nServices: ${combinedServices}\nBudget: ${budget}\nNotes: ${message}`;
        window.open(
          `https://wa.me/${whatsappNumber.replace(/[^\d]/g, "")}?text=${encodeURIComponent(waText)}`,
          "_blank",
          "noopener,noreferrer"
        );
        setResult({
          referenceCode: "WHATSAPP-DIRECT",
          emailAckStatus: "forwarded via WhatsApp",
        });
        setErrors({});
        setSubmitting(false);
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || "Unable to submit enquiry. Please check your entries.");
        setSubmitting(false);
        return;
      }

      setResult({
        referenceCode: data.referenceCode,
        emailAckStatus: data.emailAckStatus || "",
      });
      setErrors({});
      if (onSuccess) onSuccess();
    } catch {
      setFormError("Network error while submitting your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const isLight = variant === "light";
  const labelClass = isLight
    ? "block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-1.5"
    : "block text-xs font-semibold uppercase tracking-wider text-[#E8D08B] mb-1.5";
  const inputClass = isLight
    ? "w-full min-h-11 rounded-lg border border-[#D6D3D1] bg-white px-3.5 py-2.5 text-sm text-[#0C0A09] placeholder:text-[#78716C] focus:border-[#A16207] focus:outline-none"
    : "w-full min-h-11 rounded-lg border border-[#C9A962]/30 bg-[#0A0908]/80 px-3.5 py-2.5 text-sm text-[#FAF8F5] placeholder:text-[#A8A29E] focus:border-[#D4AF37] focus:outline-none";

  if (result) {
    const waText = `Hello V Vibes Events & Services, I just submitted an event enquiry (Ref: ${result.referenceCode}) for ${eventType} (${name}).`;
    const waHref = `https://wa.me/${whatsappNumber.replace(/[^\d]/g, "")}?text=${encodeURIComponent(
      waText
    )}`;
    return (
      <div
        role="status"
        className={`rounded-2xl border p-6 sm:p-8 ${
          isLight
            ? "border-[#A16207]/40 bg-[#FAF8F5] text-[#0C0A09]"
            : "border-[#C9A962]/40 bg-[#141210] text-[#FAF8F5]"
        }`}
      >
        <div className="flex items-start gap-4">
          <CheckCircle2 className="mt-0.5 h-8 w-8 shrink-0 text-[#22C55E]" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A962]">
              Enquiry Confirmed
            </p>
            <h3 className="font-display mt-1 text-2xl font-semibold">
              Thank You, {name}!
            </h3>
            <p className={`mt-2 text-sm leading-relaxed ${isLight ? "text-[#44403C]" : "text-[#D6D3D1]"}`}>
              Your event requirement has been saved in our coordination system under reference{" "}
              <span className="font-mono font-semibold text-[#D4AF37]">
                {result.referenceCode}
              </span>
              . Our Jaipur event desk will reach out shortly.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-[#0A0908] transition hover:brightness-105"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send Ref on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  setMessage("");
                }}
                className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-5 py-2.5 text-sm font-medium ${
                  isLight
                    ? "border-[#1C1917]/30 text-[#1C1917] hover:bg-black/5"
                    : "border-[#C9A962]/40 text-[#E8D08B] hover:bg-white/5"
                }`}
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const errorEntries = Object.entries(errors);

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {errorEntries.length > 0 && (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          className="rounded-xl border border-red-500/50 bg-red-950/30 p-4 text-sm text-red-200"
        >
          <p className="flex items-center gap-2 font-semibold">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            Please fix the following before submitting:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
            {errorEntries.map(([field, msg]) => (
              <li key={field}>
                <a href={`#enquiry-${field}`} className="underline">
                  {msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {formError && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/50 bg-red-950/30 p-3.5 text-sm text-red-200"
        >
          {formError}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className={labelClass}>
            Full Name <span className="text-red-400">*</span>
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearFieldError("name");
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "enquiry-name-err" : undefined}
            placeholder="Your full name"
            className={inputClass}
          />
          {errors.name && (
            <p id="enquiry-name-err" className="mt-1 text-xs text-red-400">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-mobile" className={labelClass}>
            Mobile Number <span className="text-red-400">*</span>
          </label>
          <input
            id="enquiry-mobile"
            type="tel"
            required
            autoComplete="tel"
            value={mobile}
            onChange={(e) => {
              setMobile(e.target.value);
              clearFieldError("mobile");
            }}
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? "enquiry-mobile-err" : undefined}
            placeholder="+91 98XXX XXXXX"
            className={inputClass}
          />
          {errors.mobile && (
            <p id="enquiry-mobile-err" className="mt-1 text-xs text-red-400">
              {errors.mobile}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-email" className={labelClass}>
            Email Address <span className="text-red-400">*</span>
          </label>
          <input
            id="enquiry-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError("email");
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "enquiry-email-err" : undefined}
            placeholder="you@example.com"
            className={inputClass}
          />
          {errors.email && (
            <p id="enquiry-email-err" className="mt-1 text-xs text-red-400">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-eventType" className={labelClass}>
            Event Type <span className="text-red-400">*</span>
          </label>
          <select
            id="enquiry-eventType"
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            className={inputClass}
          >
            {EVENT_TYPE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#141210] text-[#FAF8F5]">
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enquiry-eventDate" className={labelClass}>
            Preferred Event Date
          </label>
          <input
            id="enquiry-eventDate"
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="enquiry-guestCount" className={labelClass}>
            Expected Guest Count
          </label>
          <input
            id="enquiry-guestCount"
            type="text"
            value={guestCount}
            onChange={(e) => setGuestCount(e.target.value)}
            placeholder="e.g., 250 - 300 guests"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="enquiry-location" className={labelClass}>
            Event Location / City
          </label>
          <input
            id="enquiry-location"
            type="text"
            value={eventLocation}
            onChange={(e) => setEventLocation(e.target.value)}
            placeholder="Jaipur, Rajasthan"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="enquiry-budget" className={labelClass}>
            Estimated Budget
          </label>
          <select
            id="enquiry-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={inputClass}
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#141210] text-[#FAF8F5]">
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <span className={labelClass}>
          Required Services <span className="text-red-400">*</span>
        </span>
        <div className="mb-2.5 flex flex-wrap gap-2">
          {SERVICE_CHIPS.map((chip) => {
            const active = selectedChips.includes(chip);
            return (
              <button
                key={chip}
                type="button"
                aria-pressed={active}
                onClick={() => toggleChip(chip)}
                className={`min-h-9 cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? "border-[#D4AF37] bg-[#D4AF37] text-[#0A0908]"
                    : isLight
                      ? "border-[#D6D3D1] bg-white text-[#44403C] hover:border-[#A16207]"
                      : "border-[#C9A962]/30 bg-[#141210] text-[#D6D3D1] hover:border-[#D4AF37]"
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>
        <input
          id="enquiry-requiredServices"
          type="text"
          value={customServices}
          onChange={(e) => {
            setCustomServices(e.target.value);
            clearFieldError("requiredServices");
          }}
          aria-invalid={Boolean(errors.requiredServices)}
          aria-describedby={errors.requiredServices ? "enquiry-services-err" : undefined}
          placeholder="Or type specific services (e.g., Palace Venue, Ghazal Night, Catering)"
          className={inputClass}
        />
        {errors.requiredServices && (
          <p id="enquiry-services-err" className="mt-1 text-xs text-red-400">
            {errors.requiredServices}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="enquiry-message" className={labelClass}>
          Event Vision &amp; Notes
        </label>
        <textarea
          id="enquiry-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your occasion, venue preferences, theme ideas, or artist requests..."
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E8D08B] to-[#C9A962] px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#0A0908] shadow-lg shadow-[#D4AF37]/20 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Submitting Enquiry...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Submit Event Enquiry</span>
          </>
        )}
      </button>
    </form>
  );
}

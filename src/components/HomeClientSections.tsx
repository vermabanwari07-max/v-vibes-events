"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Play,
  Pause,
  Sparkles,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Star,
  X,
  Check,
  MapPin,
} from "lucide-react";
import { useEnquiryModal } from "./EnquiryModalProvider";
import { COMPLETE_EVENT_SERVICES, HOME_FAQS } from "@/lib/catalog";
import type { GalleryItemRecord, TestimonialRecord } from "@/lib/db";

export function HeroBanner({
  headline,
  subheading,
  hasVideo,
}: {
  headline: string;
  subheading: string;
  hasVideo: boolean;
}) {
  const { openModal } = useEnquiryModal();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches && videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  const togglePlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      aria-label="Hero Banner"
      className="relative flex min-h-[92dvh] items-center overflow-hidden bg-[#0A0908] pt-24 pb-16"
    >
      <div className="absolute inset-0 z-0">
        {hasVideo ? (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            poster="/images/event-wedding.jpg"
            className="h-full w-full object-cover opacity-55"
          >
            <source src="/videos/hero-events.mp4" type="video/mp4" />
          </video>
        ) : (
          <img
            src="/images/event-wedding.jpg"
            alt="Royal Jaipur palace wedding mandap illuminated with chandeliers and florals"
            className="animate-ken-burns h-full w-full object-cover opacity-55"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0908]/85 via-[#0A0908]/60 to-[#0A0908]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.18),transparent_55%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A962]/40 bg-[#141210]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#E8D08B] backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
            <span>Jaipur, Rajasthan · Complete Event Solutions Under One Roof</span>
          </div>

          <h1 className="font-display mt-6 text-4xl font-semibold leading-[1.06] tracking-tight text-[#FAF8F5] sm:text-6xl lg:text-7xl">
            {headline}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#E7E5E4] sm:text-xl">
            {subheading}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => openModal({ sourcePage: "hero" })}
              className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E8D08B] to-[#C9A962] px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.15em] text-[#0A0908] shadow-xl shadow-[#D4AF37]/25 transition hover:-translate-y-0.5 hover:brightness-105"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Plan Your Event</span>
            </button>

            <Link
              href="/services"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-[#C9A962]/55 bg-[#141210]/70 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.15em] text-[#FAF8F5] backdrop-blur-md transition hover:border-[#E8D08B] hover:bg-[#1C1917]"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4 text-[#E8D08B]" aria-hidden="true" />
            </Link>

            {hasVideo && (
              <button
                type="button"
                onClick={togglePlayback}
                aria-label={isPlaying ? "Pause background video" : "Play background video"}
                className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-black/40 px-4 py-3 text-xs font-medium text-[#D6D3D1] backdrop-blur-sm transition hover:border-[#C9A962]/60 hover:text-[#FAF8F5]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pause Reel</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Play Reel</span>
                  </>
                )}
              </button>
            )}
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-[#C9A962]/20 pt-8 sm:grid-cols-4">
            {[
              { value: "100%", label: "Under One Roof" },
              { value: "21+", label: "Vendor Categories" },
              { value: "6", label: "Signature Event Verticals" },
              { value: "Jaipur+", label: "Rajasthan & Pan-India" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-mono text-2xl font-semibold text-[#E8D08B] sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#A8A29E]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function UnderOneRoofShowcase() {
  const [activeId, setActiveId] = useState(COMPLETE_EVENT_SERVICES[0].id);
  const { openModal } = useEnquiryModal();
  const active =
    COMPLETE_EVENT_SERVICES.find((g) => g.id === activeId) ||
    COMPLETE_EVENT_SERVICES[0];

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-12">
      <div className="flex flex-col gap-2.5 lg:col-span-5" role="tablist" aria-label="Complete Event Solutions">
        {COMPLETE_EVENT_SERVICES.map((group) => {
          const selected = group.id === active.id;
          return (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(group.id)}
              className={`flex min-h-14 cursor-pointer items-center justify-between rounded-xl border px-5 py-3.5 text-left transition ${
                selected
                  ? "border-[#D4AF37] bg-[#1C1917] text-[#FAF8F5] shadow-lg shadow-black/40"
                  : "border-[#C9A962]/20 bg-[#141210]/70 text-[#D6D3D1] hover:border-[#C9A962]/45 hover:text-[#FAF8F5]"
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs font-semibold text-[#C9A962]">
                  {group.number}
                </span>
                <div>
                  <p className="font-display text-xl font-semibold">{group.title}</p>
                  <p className="text-xs text-[#A8A29E]">{group.subtitle}</p>
                </div>
              </div>
              <ArrowRight
                className={`h-4 w-4 shrink-0 transition-transform ${
                  selected ? "translate-x-0.5 text-[#E8D08B]" : "text-[#78716C]"
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="luxury-card-dark overflow-hidden rounded-2xl lg:col-span-7"
      >
        <div className="relative h-56 w-full overflow-hidden sm:h-64">
          <img
            src={active.image}
            alt={active.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-[#141210]/30 to-transparent" />
          <div className="absolute bottom-4 left-6 right-6">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E8D08B]">
              Vertical {active.number}
            </span>
            <h3 className="font-display text-3xl font-semibold text-[#FAF8F5]">
              {active.title}
            </h3>
          </div>
        </div>
        <div className="p-6 sm:p-8">
          <p className="text-sm leading-relaxed text-[#D6D3D1]">
            {active.description}
          </p>
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {active.items.map((item) => (
              <li
                key={item.name}
                className="flex items-start gap-2.5 text-sm text-[#FAF8F5]"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                  aria-hidden="true"
                />
                <span>{item.name}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3 border-t border-[#C9A962]/20 pt-5">
            <button
              type="button"
              onClick={() =>
                openModal({
                  eventType: "Individual Event Service",
                  services: active.title,
                  title: `Enquire: ${active.title}`,
                  sourcePage: "home-solutions",
                })
              }
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C9A962] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0A0908]"
            >
              <span>Enquire for {active.title}</span>
            </button>
            <Link
              href={`/services#${active.id}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#C9A962]/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#E8D08B] hover:bg-white/5"
            >
              <span>View All Details</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FeaturedGallerySection({ items }: { items: GalleryItemRecord[] }) {
  const [lightboxItem, setLightboxItem] = useState<GalleryItemRecord | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxItem]);

  return (
    <>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.slice(0, 6).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxItem(item)}
            className="group luxury-card-dark relative cursor-pointer overflow-hidden rounded-2xl text-left transition duration-300 hover:-translate-y-1"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={item.media_type === "image" ? item.media_url : item.thumbnail_url || "/images/event-wedding.jpg"}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908] via-black/20 to-transparent" />
              {item.media_type === "video" && (
                <span className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37] text-[#0A0908] shadow-lg">
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                </span>
              )}
              <span className="absolute left-3 top-3 rounded-full border border-[#C9A962]/40 bg-[#0A0908]/80 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[#E8D08B] backdrop-blur-sm">
                {item.category}
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-display text-xl font-semibold text-[#FAF8F5]">
                {item.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#A8A29E]">
                {item.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxItem(null);
          }}
        >
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#C9A962]/40 bg-[#141210]">
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close media preview"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/70 text-[#FAF8F5] hover:bg-[#D4AF37] hover:text-[#0A0908]"
            >
              <X className="h-5 w-5" />
            </button>
            {lightboxItem.media_type === "video" ? (
              <video
                controls
                autoPlay
                playsInline
                poster={lightboxItem.thumbnail_url || "/images/event-wedding.jpg"}
                className="max-h-[70dvh] w-full bg-black object-contain"
              >
                <source src={lightboxItem.media_url} type="video/mp4" />
              </video>
            ) : (
              <img
                src={lightboxItem.media_url}
                alt={lightboxItem.title}
                className="max-h-[70dvh] w-full bg-black object-contain"
              />
            )}
            <div className="p-5 sm:p-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#C9A962]">
                {lightboxItem.category} · {lightboxItem.event_location}
              </span>
              <h3 className="font-display mt-1 text-2xl font-semibold text-[#FAF8F5]">
                {lightboxItem.title}
              </h3>
              <p className="mt-1 text-sm text-[#D6D3D1]">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function TestimonialsCarousel({
  testimonials,
}: {
  testimonials: TestimonialRecord[];
}) {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;

  if (total === 0) return null;
  const current = testimonials[index % total];

  return (
    <div className="mt-10 rounded-2xl border border-[#C9A962]/30 bg-[#141210] p-6 sm:p-10">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-3xl">
          <div className="flex items-center gap-1 text-[#D4AF37]" aria-label={`${current.rating} out of 5 stars`}>
            {Array.from({ length: current.rating }).map((_, idx) => (
              <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
            ))}
          </div>
          <blockquote className="font-display mt-4 text-2xl font-normal italic leading-relaxed text-[#FAF8F5] sm:text-3xl">
            &ldquo;{current.quote}&rdquo;
          </blockquote>
          <div className="mt-6">
            <p className="text-base font-semibold text-[#E8D08B]">
              {current.client_name}
            </p>
            <p className="text-xs uppercase tracking-wider text-[#A8A29E]">
              {current.event_type} · {current.event_location}
            </p>
          </div>
        </div>

        {total > 1 && (
          <div className="flex items-center gap-3 self-start lg:self-end">
            <button
              type="button"
              onClick={() => setIndex((prev) => (prev - 1 + total) % total)}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C9A962]/40 text-[#E8D08B] transition hover:bg-[#D4AF37] hover:text-[#0A0908]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="font-mono text-xs text-[#A8A29E]" aria-live="polite">
              {index + 1} / {total}
            </span>
            <button
              type="button"
              onClick={() => setIndex((prev) => (prev + 1) % total)}
              aria-label="Next testimonial"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C9A962]/40 text-[#E8D08B] transition hover:bg-[#D4AF37] hover:text-[#0A0908]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="mt-10 space-y-3">
      {HOME_FAQS.map((faq, idx) => {
        const open = openIdx === idx;
        return (
          <div
            key={faq.question}
            className="overflow-hidden rounded-xl border border-[#C9A962]/25 bg-[#141210]"
          >
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenIdx(open ? null : idx)}
              className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-base font-medium text-[#FAF8F5] transition hover:text-[#E8D08B]"
            >
              <span>{faq.question}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#C9A962] transition-transform duration-200 ${
                  open ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {open && (
              <div className="border-t border-[#C9A962]/15 px-5 py-4 text-sm leading-relaxed text-[#D6D3D1]">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function PlanEventTriggerButton({
  label = "Plan Your Event",
  eventType,
  services,
}: {
  label?: string;
  eventType?: string;
  services?: string;
}) {
  const { openModal } = useEnquiryModal();
  return (
    <button
      type="button"
      onClick={() => openModal({ eventType, services, sourcePage: "cta-button" })}
      className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C9A962] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0908] transition hover:brightness-105"
    >
      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Play, X, Image as ImageIcon, Film } from "lucide-react";
import { GALLERY_CATEGORIES } from "@/lib/catalog";
import type { GalleryItemRecord } from "@/lib/db";

export function GalleryClient({ items }: { items: GalleryItemRecord[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [mediaFilter, setMediaFilter] = useState<"all" | "image" | "video">("all");
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const filtered = items.filter((item) => {
    const catMatch = selectedCategory === "All" || item.category === selectedCategory;
    const typeMatch = mediaFilter === "all" || item.media_type === mediaFilter;
    return catMatch && typeMatch;
  });

  const activeItem = activeIdx !== null ? filtered[activeIdx] ?? null : null;

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight") {
        setActiveIdx((prev) =>
          prev === null || filtered.length === 0 ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIdx((prev) =>
          prev === null || filtered.length === 0
            ? null
            : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIdx, filtered.length]);

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col gap-4 border-b border-[#C9A962]/20 pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setActiveIdx(null);
            }}
            className={`min-h-10 cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
              selectedCategory === "All"
                ? "border-[#D4AF37] bg-[#D4AF37] text-[#0A0908]"
                : "border-[#C9A962]/30 bg-[#141210] text-[#D6D3D1] hover:border-[#D4AF37]"
            }`}
          >
            All Categories
          </button>
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setActiveIdx(null);
              }}
              className={`min-h-10 cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                selectedCategory === cat
                  ? "border-[#D4AF37] bg-[#D4AF37] text-[#0A0908]"
                  : "border-[#C9A962]/30 bg-[#141210] text-[#D6D3D1] hover:border-[#D4AF37]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {[
            { id: "all", label: "All Media", icon: null },
            { id: "image", label: "Photos", icon: ImageIcon },
            { id: "video", label: "Videos", icon: Film },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = mediaFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setMediaFilter(tab.id as "all" | "image" | "video");
                  setActiveIdx(null);
                }}
                className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium ${
                  active
                    ? "border-[#E8D08B] bg-[#C9A962]/20 text-[#E8D08B]"
                    : "border-white/10 bg-[#141210] text-[#A8A29E] hover:text-[#FAF8F5]"
                }`}
              >
                {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{tab.label}</span>
              </button>
            );
          })}
          <span className="ml-auto font-mono text-xs text-[#A8A29E]">
            {filtered.length} {filtered.length === 1 ? "item" : "items"}
          </span>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#C9A962]/20 bg-[#141210] p-10 text-center text-sm text-[#A8A29E]">
          No gallery media in this filter yet. Administrators can upload new
          photos and videos from the Admin Dashboard.
        </div>
      ) : (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className="group luxury-card-dark cursor-pointer overflow-hidden rounded-2xl text-left transition duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                {item.media_type === "video" ? (
                  <img
                    src={item.thumbnail_url || "/images/event-wedding.jpg"}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <img
                    src={item.media_url}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908] via-black/15 to-transparent" />
                <span className="absolute left-3 top-3 rounded-full border border-[#C9A962]/40 bg-[#0A0908]/85 px-3 py-1 text-[11px] font-medium text-[#E8D08B]">
                  {item.category}
                </span>
                {item.media_type === "video" && (
                  <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37] text-[#0A0908] shadow-lg">
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  </span>
                )}
              </div>
              <div className="p-5">
                <h2 className="font-display text-xl font-semibold text-[#FAF8F5]">
                  {item.title}
                </h2>
                <p className="mt-1 line-clamp-2 text-xs text-[#A8A29E]">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIdx(null);
          }}
        >
          <div className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-[#C9A962]/45 bg-[#141210]">
            <button
              type="button"
              onClick={() => setActiveIdx(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/75 text-[#FAF8F5] hover:bg-[#D4AF37] hover:text-[#0A0908]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative bg-black">
              {activeItem.media_type === "video" ? (
                <video
                  key={activeItem.media_url}
                  controls
                  autoPlay
                  playsInline
                  poster={activeItem.thumbnail_url || "/images/event-wedding.jpg"}
                  className="max-h-[72dvh] w-full object-contain"
                >
                  <source src={activeItem.media_url} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={activeItem.media_url}
                  alt={activeItem.title}
                  className="max-h-[72dvh] w-full object-contain"
                />
              )}

              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous gallery item"
                    onClick={() =>
                      setActiveIdx((prev) =>
                        prev === null ? 0 : (prev - 1 + filtered.length) % filtered.length
                      )
                    }
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/70 text-[#FAF8F5] hover:bg-[#D4AF37] hover:text-[#0A0908]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next gallery item"
                    onClick={() =>
                      setActiveIdx((prev) =>
                        prev === null ? 0 : (prev + 1) % filtered.length
                      )
                    }
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/70 text-[#FAF8F5] hover:bg-[#D4AF37] hover:text-[#0A0908]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A962]">
                  {activeItem.category} · {activeItem.event_location}
                </p>
                <h3 className="font-display mt-1 text-2xl font-semibold text-[#FAF8F5]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#D6D3D1]">{activeItem.caption}</p>
              </div>
              <span className="font-mono text-xs text-[#A8A29E]">
                {(activeIdx ?? 0) + 1} / {filtered.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

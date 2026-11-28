import type { Metadata } from "next";
import { queryAll, type GalleryItemRecord } from "@/lib/db";
import { GalleryClient } from "@/components/GalleryClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Event Gallery | Weddings, Ghazal Shows & Stage Productions",
  description:
    "Browse V Vibes Events & Services photography and video gallery across Weddings, Birthday Parties, Corporate Events, Ghazal Shows, Live Music, DJ Nights, Decorations, and Catering.",
};

export default function GalleryPage() {
  const items = queryAll<GalleryItemRecord>(
    "SELECT * FROM gallery_items ORDER BY featured DESC, id DESC"
  );

  return (
    <div className="bg-[#0A0908] pt-24 text-[#FAF8F5]">
      <section className="border-b border-[#C9A962]/20 bg-[#11100F] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A962]">
            Event Portfolio &amp; Reels
          </p>
          <h1 className="font-display mt-3 text-4xl font-semibold sm:text-6xl">
            Event Gallery
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#D6D3D1]">
            Explore curated photography and cinematic highlights across weddings,
            birthday celebrations, corporate summits, Ghazal evenings, and custom
            stage productions.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryClient items={items} />
        </div>
      </section>
    </div>
  );
}

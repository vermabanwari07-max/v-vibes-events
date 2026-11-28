import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { EVENT_CATEGORIES } from "@/lib/catalog";
import { EventCategoryActions } from "@/components/EventsActions";

export const metadata: Metadata = {
  title: "Our Event Management Services | Wedding, Corporate & Musical Events Jaipur",
  description:
    "Explore V Vibes Events & Services categories in Jaipur: Wedding Events, Birthday Parties, Corporate Events, Private Parties, Musical & Ghazal Shows, and Social & Cultural Events.",
};

export default function EventsPage() {
  return (
    <div className="bg-[#0A0908] pt-24 text-[#FAF8F5]">
      <section className="border-b border-[#C9A962]/20 bg-[#11100F] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A962]">
            Our Event Management Services
          </p>
          <h1 className="font-display mt-3 text-4xl font-semibold sm:text-6xl">
            Every Celebration, Orchestrated to Perfection
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#D6D3D1]">
            From royal Jaipur destination weddings and high-profile corporate summits
            to intimate Ghazal nights and joyful birthday celebrations—explore our six
            specialized event categories below.
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {EVENT_CATEGORIES.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="rounded-full border border-[#C9A962]/30 bg-[#141210] px-4 py-2 text-xs font-medium text-[#E8D08B] transition hover:border-[#D4AF37] hover:bg-[#1C1917]"
              >
                {cat.code}. {cat.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {EVENT_CATEGORIES.map((cat, idx) => (
            <article
              key={cat.id}
              id={cat.id}
              className="luxury-card-dark scroll-mt-24 overflow-hidden rounded-3xl"
            >
              <div className="grid lg:grid-cols-12">
                <div
                  className={`relative min-h-72 lg:col-span-5 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={`${cat.title} — V Vibes Events & Services Jaipur`}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908]/80 via-transparent to-transparent" />
                  <span className="font-mono absolute left-5 top-5 rounded-full border border-[#C9A962]/50 bg-[#0A0908]/85 px-3.5 py-1 text-xs font-semibold text-[#E8D08B]">
                    Category {cat.code}
                  </span>
                </div>

                <div className="p-6 sm:p-10 lg:col-span-7">
                  <h2 className="font-display text-3xl font-semibold text-[#FAF8F5] sm:text-4xl">
                    {cat.code}. {cat.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#D6D3D1] sm:text-base">
                    {cat.description}
                  </p>

                  <div className="mt-6">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A962]">
                      Included Celebrations &amp; Formats
                    </h3>
                    <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {cat.services.map((service) => (
                        <li
                          key={service}
                          className="flex items-center gap-2.5 rounded-lg border border-[#C9A962]/15 bg-[#0A0908]/60 px-3.5 py-2.5 text-sm text-[#FAF8F5]"
                        >
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[#D4AF37]"
                            aria-hidden="true"
                          />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 space-y-1.5 border-t border-[#C9A962]/15 pt-4">
                    {cat.highlights.map((h) => (
                      <p key={h} className="text-xs text-[#A8A29E]">
                        • {h}
                      </p>
                    ))}
                  </div>

                  <EventCategoryActions
                    categoryTitle={cat.title}
                    services={cat.services}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

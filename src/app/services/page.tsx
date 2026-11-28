import type { Metadata } from "next";
import { COMPLETE_EVENT_SERVICES } from "@/lib/catalog";
import { ServiceItemEnquiryButton } from "@/components/ServiceItemEnquiryButton";
import { PlanEventTriggerButton } from "@/components/HomeClientSections";

export const metadata: Metadata = {
  title: "Our Event Services | Venue, Catering, Decor, Entertainment & Production Jaipur",
  description:
    "Complete event-related services under one roof in Jaipur through V Vibes Events & Services' verified vendor network: Banquet halls, catering, wedding decor, Ghazal artists, photography, sound, LED & logistics.",
};

export default function ServicesPage() {
  return (
    <div className="bg-[#0A0908] pt-24 text-[#FAF8F5]">
      <section className="border-b border-[#C9A962]/20 bg-[#11100F] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A962]">
            Complete Event-Related Services Under One Roof
          </p>
          <h1 className="font-display mt-3 text-4xl font-semibold sm:text-6xl">
            Our Event Services
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#D6D3D1]">
            V Vibes Events &amp; Services delivers every event-related arrangement
            through our trusted, vetted vendor network. Whether you need a single
            specialist or turnkey coordination across all six verticals, you never
            have to coordinate multiple separate suppliers.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {COMPLETE_EVENT_SERVICES.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="rounded-full border border-[#C9A962]/30 bg-[#141210] px-4 py-2 text-xs font-medium text-[#E8D08B] transition hover:border-[#D4AF37]"
              >
                {group.number}. {group.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          {COMPLETE_EVENT_SERVICES.map((group) => (
            <div key={group.id} id={group.id} className="scroll-mt-24">
              <div className="grid items-center gap-8 rounded-3xl border border-[#C9A962]/25 bg-[#141210] p-6 sm:p-8 lg:grid-cols-12">
                <div className="overflow-hidden rounded-2xl lg:col-span-5">
                  <img
                    src={group.image}
                    alt={`${group.title} services by V Vibes Events & Services`}
                    className="h-60 w-full object-cover sm:h-72"
                  />
                </div>
                <div className="lg:col-span-7">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A962]">
                    Service Vertical {group.number}
                  </span>
                  <h2 className="font-display mt-1 text-3xl font-semibold sm:text-4xl">
                    {group.number}. {group.title}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#E8D08B]">
                    {group.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#D6D3D1]">
                    {group.description}
                  </p>
                  <div className="mt-5">
                    <PlanEventTriggerButton
                      label={`Book ${group.title}`}
                      eventType="Individual Event Service"
                      services={group.title}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {group.items.map((item) => (
                  <article
                    key={item.name}
                    className="luxury-card-dark flex flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-0.5"
                  >
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#FAF8F5]">
                        {item.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#D6D3D1]">
                        {item.detail}
                      </p>
                    </div>
                    <div>
                      <ServiceItemEnquiryButton
                        groupTitle={group.title}
                        itemName={item.name}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

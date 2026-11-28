import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageCircle, Phone, Shield } from "lucide-react";
import { queryAll, type OwnerRecord } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Meet Our Owners | Our Leadership",
  description:
    "Meet the leadership team behind V Vibes Events & Services in Jaipur, Rajasthan.",
};

export default function OwnersPage() {
  const owners = queryAll<OwnerRecord>(
    "SELECT * FROM owners WHERE is_active = 1 ORDER BY display_order ASC, id ASC"
  );

  return (
    <div className="bg-[#0A0908] pt-24 text-[#FAF8F5]">
      <section className="border-b border-[#C9A962]/20 bg-[#11100F] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A962]">
            Our Leadership
          </p>
          <h1 className="font-display mt-3 text-4xl font-semibold sm:text-6xl">
            Meet Our Owners
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#D6D3D1]">
            Dedicated leadership overseeing client hospitality, creative planning,
            and our multi-city vendor network. Owner profiles can be updated
            anytime from the Admin Dashboard.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {owners.length === 0 ? (
            <div className="luxury-card-dark rounded-2xl p-10 text-center">
              <p className="text-base text-[#D6D3D1]">
                Leadership profiles have not been published yet. Add or update
                owner details from the Admin Dashboard.
              </p>
              <Link
                href="/admin"
                className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0A0908]"
              >
                <Shield className="h-4 w-4" aria-hidden="true" />
                <span>Manage in Admin Dashboard</span>
              </Link>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {owners.map((owner) => {
                const cleanWa = owner.whatsapp.replace(/[^\d]/g, "");
                const waUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
                  `Hello ${owner.full_name}, I would like to connect regarding an event with V Vibes Events & Services.`
                )}`;
                return (
                  <article
                    key={owner.id}
                    className="luxury-card-dark flex flex-col overflow-hidden rounded-3xl"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#141210]">
                      <img
                        src={owner.photo_url || "/images/owner-placeholder.svg"}
                        alt={owner.full_name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A962]">
                        {owner.designation}
                      </p>
                      <h2 className="font-display mt-1.5 text-3xl font-semibold text-[#FAF8F5]">
                        {owner.full_name}
                      </h2>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-[#D6D3D1]">
                        {owner.bio}
                      </p>

                      <div className="mt-6 space-y-2.5 border-t border-[#C9A962]/20 pt-5 text-sm">
                        <a
                          href={`tel:${owner.phone.replace(/[^+\d]/g, "")}`}
                          className="flex items-center gap-2.5 text-[#FAF8F5] hover:text-[#E8D08B]"
                        >
                          <Phone className="h-4 w-4 text-[#C9A962]" aria-hidden="true" />
                          <span>{owner.phone}</span>
                        </a>
                        <a
                          href={`mailto:${owner.email}`}
                          className="flex items-center gap-2.5 text-[#FAF8F5] hover:text-[#E8D08B]"
                        >
                          <Mail className="h-4 w-4 text-[#C9A962]" aria-hidden="true" />
                          <span className="break-all">{owner.email}</span>
                        </a>
                      </div>

                      <div className="mt-5">
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0A0908] transition hover:brightness-105"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>WhatsApp Connect</span>
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

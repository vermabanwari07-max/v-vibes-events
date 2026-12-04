import type { Metadata } from "next";
import {
  Phone,
  Smartphone,
  Mail,
  MapPin,
  MessageCircle,
  Instagram,
  Facebook,
  Youtube,
  Linkedin,
} from "lucide-react";
import { getSiteSettings } from "@/lib/db";
import { EnquiryForm } from "@/components/EnquiryForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us | Book Event Management Services in Jaipur",
  description:
    "Contact V Vibes Events & Services in Jaipur, Rajasthan. Call 0141-4014373, 9314429277, or 8696948897, enquire on WhatsApp, or submit your event booking requirements.",
};

export default function ContactPage() {
  const settings = getSiteSettings();
  const officePhone = settings.office_phone || "0141-4014373";
  const mobile1 = settings.mobile_primary || "9314429277";
  const mobile2 = settings.mobile_secondary || "8696948897";
  const email = settings.email || "myvelvetvibes01@gmail.com";
  const location = settings.location || "Jaipur, Rajasthan, India.";
  const whatsapp = settings.whatsapp_number || "919314429277";
  const mapUrl =
    settings.google_maps_embed_url ||
    "https://www.google.com/maps?q=Jaipur,Rajasthan,India&output=embed";

  const waHref = `https://wa.me/${whatsapp.replace(/[^\d]/g, "")}?text=${encodeURIComponent(
    "Hello V Vibes Events & Services, I would like to enquire about booking an event."
  )}`;

  return (
    <div className="bg-[#0A0908] pt-24 text-[#FAF8F5]">
      <section className="border-b border-[#C9A962]/20 bg-[#11100F] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A962]">
            Contact &amp; Booking Concierge
          </p>
          <h1 className="font-display mt-3 text-4xl font-semibold sm:text-6xl">
            Contact Us
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#D6D3D1]">
            Reach out to V Vibes Events &amp; Services in Jaipur for weddings,
            birthday celebrations, corporate conferences, Ghazal evenings, or
            individual vendor arrangements.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Details + Map */}
          <div className="space-y-6 lg:col-span-5">
            <div className="luxury-card-dark rounded-2xl p-6 sm:p-8">
              <h2 className="font-display text-3xl font-semibold text-[#FAF8F5]">
                {settings.company_name || "V Vibes Events & Services"}
              </h2>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#C9A962]">
                {location}
              </p>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#A8A29E]">
                      Office Number
                    </p>
                    <a
                      href={`tel:${officePhone.replace(/[^+\d]/g, "")}`}
                      className="text-base font-semibold text-[#FAF8F5] hover:text-[#E8D08B]"
                    >
                      {officePhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#A8A29E]">
                      Mobile Numbers (Click to Call)
                    </p>
                    <div className="mt-1 flex flex-col gap-1">
                      <a
                        href={`tel:${mobile1.replace(/[^+\d]/g, "")}`}
                        className="text-base font-semibold text-[#FAF8F5] hover:text-[#E8D08B]"
                      >
                        {mobile1}
                      </a>
                      <a
                        href={`tel:${mobile2.replace(/[^+\d]/g, "")}`}
                        className="text-base font-semibold text-[#FAF8F5] hover:text-[#E8D08B]"
                      >
                        {mobile2}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-[#A8A29E]">
                      Email Enquiry
                    </p>
                    <a
                      href={`mailto:${email}`}
                      className="inline-block break-all py-1 text-base font-semibold text-[#FAF8F5] hover:text-[#E8D08B]"
                    >
                      {email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#A8A29E]">
                      Location
                    </p>
                    <p className="text-base text-[#FAF8F5]">{location}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0A0908] transition hover:brightness-105"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <a
                  href={`mailto:${email}?subject=${encodeURIComponent("Event Enquiry — V Vibes Events & Services")}`}
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border border-[#C9A962]/45 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#E8D08B] hover:bg-white/5"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Us</span>
                </a>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-[#C9A962]/20 pt-5">
                <span className="text-xs uppercase tracking-wider text-[#A8A29E]">
                  Connect:
                </span>
                {[
                  { url: settings.instagram_url, label: "Instagram", icon: Instagram },
                  { url: settings.facebook_url, label: "Facebook", icon: Facebook },
                  { url: settings.youtube_url, label: "YouTube", icon: Youtube },
                  { url: settings.linkedin_url, label: "LinkedIn", icon: Linkedin },
                ].map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A962]/30 text-[#E8D08B] hover:bg-[#D4AF37] hover:text-[#0A0908]"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#C9A962]/30 bg-[#141210]">
              <iframe
                title="V Vibes Events & Services Location — Jaipur, Rajasthan"
                src={mapUrl}
                loading="lazy"
                className="h-72 w-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Full Event Booking & Enquiry Form */}
          <div className="luxury-card-dark rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A962]">
              Event Booking &amp; Enquiry System
            </p>
            <h2 className="font-display mt-1 text-3xl font-semibold text-[#FAF8F5]">
              Tell Us About Your Event
            </h2>
            <p className="mt-2 text-sm text-[#D6D3D1]">
              Submit your requirements below. Every enquiry receives a unique
              reference code and is tracked by our Jaipur coordination team.
            </p>
            <div className="mt-6">
              <EnquiryForm
                sourcePage="contact-page"
                whatsappNumber={whatsapp}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

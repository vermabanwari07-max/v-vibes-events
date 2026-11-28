import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Headphones,
  Layers,
  MapPin,
  Palette,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Users,
} from "lucide-react";
import {
  EVENT_CATEGORIES,
  PROCESS_STEPS,
  WHY_CHOOSE_PILLARS,
} from "@/lib/catalog";
import {
  getSiteSettings,
  queryAll,
  type GalleryItemRecord,
  type TestimonialRecord,
  type VendorRecord,
} from "@/lib/db";
import {
  FaqAccordion,
  FeaturedGallerySection,
  HeroBanner,
  PlanEventTriggerButton,
  TestimonialsCarousel,
  UnderOneRoofShowcase,
} from "@/components/HomeClientSections";
import { EnquiryForm } from "@/components/EnquiryForm";

export const dynamic = "force-dynamic";

const ICON_MAP = {
  Layers,
  ClipboardCheck,
  ShieldCheck,
  Sparkles,
  Palette,
  Award,
  SlidersHorizontal,
  Headphones,
  MapPin,
} as const;

export default function HomePage() {
  const settings = getSiteSettings();

  const galleryItems = queryAll<GalleryItemRecord>(
    "SELECT * FROM gallery_items ORDER BY featured DESC, id DESC LIMIT 6"
  );

  const testimonials = queryAll<TestimonialRecord>(
    "SELECT * FROM testimonials WHERE is_published = 1 ORDER BY id DESC"
  );

  const approvedVendors = queryAll<
    Pick<VendorRecord, "id" | "business_name" | "city" | "category" | "services_offered" | "experience">
  >(
    "SELECT id, business_name, city, category, services_offered, experience FROM vendors WHERE status = 'approved' ORDER BY featured DESC, id DESC LIMIT 3"
  );

  const hasVideo = fs.existsSync(
    path.join(process.cwd(), "public", "videos", "hero-events.mp4")
  );

  const whatsappNumber = settings.whatsapp_number || "919314429277";

  return (
    <div>
      {/* 1. Hero banner with event video background */}
      <HeroBanner
        headline={
          settings.hero_headline || "WE CREATE MOMENTS. YOU CREATE MEMORIES."
        }
        subheading={
          settings.hero_subheading ||
          "From Dream Weddings to Grand Celebrations, Corporate Events to Private Parties – We Make Every Occasion Extraordinary."
        }
        hasVideo={hasVideo}
      />

      {/* 2. Introduction to V Vibes Events & Services */}
      <section className="bg-[#FAF8F5] py-20 text-[#0C0A09]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8A5A00]">
              Welcome to {settings.company_name || "V Vibes Events & Services"}
            </p>
            <h2 className="font-display mt-3 text-4xl font-semibold leading-tight text-[#0C0A09] sm:text-5xl">
              One Company, Every Event Solution — Crafted in Jaipur.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#44403C]">
              At V Vibes Events &amp; Services, we believe every celebration
              deserves to be extraordinary. Headquartered in Jaipur, Rajasthan, we
              specialise in planning, designing, and executing weddings, birthday
              parties, corporate summits, private soirées, Ghazal evenings, and
              grand cultural celebrations.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#44403C]">
              Instead of coordinating with dozens of separate suppliers, you work
              with one dedicated team connected to our vetted network of venues,
              caterers, decorators, musicians, photographers, and production
              specialists.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1C1917] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F5] transition hover:bg-[#0A0908]"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="h-4 w-4 text-[#E8D08B]" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#8A5A00]/40 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#8A5A00] transition hover:bg-[#F2ECE1]"
              >
                <span>Speak With Our Desk</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#D6D3D1] shadow-lg">
              <img
                src="/images/service-venue.jpg"
                alt="Luxury Jaipur palace heritage venue illuminated at twilight"
                className="h-64 w-full object-cover sm:h-72"
              />
            </div>
            <div className="mt-6 overflow-hidden rounded-2xl border border-[#D6D3D1] shadow-lg">
              <img
                src="/images/service-decor.jpg"
                alt="Opulent floral arch and chandelier wedding decoration"
                className="h-64 w-full object-cover sm:h-72"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Event Management Services */}
      <section className="bg-[#0A0908] py-20 text-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A962]">
                Our Event Management Services
              </p>
              <h2 className="font-display mt-2 text-4xl font-semibold sm:text-5xl">
                Curated Experiences Across Every Occasion
              </h2>
            </div>
            <Link
              href="/events"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#E8D08B] hover:underline"
            >
              <span>Explore All Event Categories</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {EVENT_CATEGORIES.map((cat) => (
              <article
                key={cat.id}
                className="luxury-card-dark group flex flex-col overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={cat.image}
                    alt={`${cat.title} by V Vibes Events & Services Jaipur`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-black/20 to-transparent" />
                  <span className="font-mono absolute left-4 top-4 rounded-full border border-[#C9A962]/40 bg-[#0A0908]/80 px-3 py-1 text-[11px] font-semibold text-[#E8D08B]">
                    Category {cat.code}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-semibold text-[#FAF8F5]">
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#D6D3D1]">
                    {cat.shortDescription}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {cat.services.slice(0, 4).map((srv) => (
                      <li
                        key={srv}
                        className="rounded-full border border-[#C9A962]/20 bg-[#0A0908]/70 px-2.5 py-1 text-[11px] text-[#E8D08B]"
                      >
                        {srv}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex items-center justify-between border-t border-[#C9A962]/15 pt-4">
                    <Link
                      href={`/events#${cat.id}`}
                      className="text-xs font-semibold uppercase tracking-wider text-[#E8D08B] hover:underline"
                    >
                      View Details →
                    </Link>
                    <PlanEventTriggerButton
                      label="Request Quote"
                      eventType={cat.title}
                      services={cat.services.slice(0, 3).join(", ")}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Complete Event Solutions Under One Roof */}
      <section className="border-t border-[#C9A962]/15 bg-[#11100F] py-20 text-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A962]">
              Complete Event Solutions Under One Roof
            </p>
            <h2 className="font-display mt-2 text-4xl font-semibold sm:text-5xl">
              Every Vendor Vertical, Seamlessly Orchestrated
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#D6D3D1] sm:text-base">
              From heritage banquet halls and multi-cuisine live catering to
              Ghazal maestros, drone cinematography, LED walls, and VIP
              hospitality—explore our six turnkey service verticals.
            </p>
          </div>
          <UnderOneRoofShowcase />
        </div>
      </section>

      {/* 5. Our Vendor Network */}
      <section className="bg-[#FAF8F5] py-20 text-[#0C0A09]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8A5A00]">
                Our Vendor Network
              </p>
              <h2 className="font-display mt-2 text-4xl font-semibold sm:text-5xl">
                Trusted Specialists Across 21+ Event Disciplines
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#44403C] sm:text-base">
                Our curated vendor network brings together verified banquet halls,
                decorators, master caterers, Ghazal artists, live bands,
                cinematographers, and technical production crews—screened and
                approved by V Vibes Events &amp; Services.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/vendors"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1C1917] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F5] transition hover:bg-[#0A0908]"
                >
                  <Users className="h-4 w-4 text-[#E8D08B]" aria-hidden="true" />
                  <span>Join Our Vendor Network</span>
                </Link>
                <Link
                  href="/vendors#directory"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#8A5A00]/40 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#8A5A00] hover:bg-[#F2ECE1]"
                >
                  <span>Approved Partners</span>
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              {approvedVendors.map((v) => (
                <div
                  key={v.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#D6D3D1] bg-white p-5 shadow-sm"
                >
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F2ECE1] px-2.5 py-1 text-[11px] font-semibold text-[#8A5A00]">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      {v.category}
                    </span>
                    <h3 className="font-display mt-3 text-xl font-semibold text-[#0C0A09]">
                      {v.business_name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                      {v.services_offered}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-[#E7E5E4] pt-3 text-xs font-medium text-[#78716C]">
                    {v.city} · {v.experience}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Featured Events Gallery */}
      <section className="bg-[#0A0908] py-20 text-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A962]">
                Featured Events Gallery
              </p>
              <h2 className="font-display mt-2 text-4xl font-semibold sm:text-5xl">
                Signature Moments &amp; Stagecraft
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#E8D08B] hover:underline"
            >
              <span>Open Full Photo &amp; Video Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <FeaturedGallerySection items={galleryItems} />
        </div>
      </section>

      {/* 7. Why Choose V Vibes? */}
      <section className="border-t border-[#C9A962]/15 bg-[#11100F] py-20 text-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A962]">
              Why Choose V Vibes?
            </p>
            <h2 className="font-display mt-2 text-4xl font-semibold sm:text-5xl">
              Nine Pillars of Extraordinary Execution
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_PILLARS.map((pillar) => {
              const Icon = ICON_MAP[pillar.icon];
              return (
                <div
                  key={pillar.title}
                  className="luxury-card-dark rounded-2xl p-6 transition duration-300 hover:-translate-y-0.5"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C9A962]/35 bg-[#0A0908] text-[#E8D08B]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-4 text-2xl font-semibold text-[#FAF8F5]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#D6D3D1]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Our Work and Event Highlights */}
      <section className="bg-[#FAF8F5] py-20 text-[#0C0A09]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8A5A00]">
              Our Work &amp; Event Highlights
            </p>
            <h2 className="font-display mt-2 text-4xl font-semibold sm:text-5xl">
              Crafted to Perfection, Remembered for Generations
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              {
                tag: "Royal Jaipur Wedding",
                title: "3-Day Heritage Palace Celebration",
                detail:
                  "Complete mandap architecture, Haldi courtyard styling, live Sufi Sangeet production, and multi-cuisine hospitality for 600+ guests.",
                image: "/images/event-wedding.jpg",
              },
              {
                tag: "Corporate Excellence",
                title: "Annual Leadership Summit & Awards",
                detail:
                  "Seamless panoramic LED wall stage, delegate check-in management, gala dinner catering, and live orchestral entertainment.",
                image: "/images/service-production.jpg",
              },
              {
                tag: "Musical Soirée",
                title: "Candlelit Ghazal & Live Band Mehfil",
                detail:
                  "Acoustic-tuned outdoor courtyard, curated seating lounges, and acclaimed Ghazal vocalists under warm chandelier glow.",
                image: "/images/event-musical.jpg",
              },
            ].map((highlight) => (
              <div
                key={highlight.title}
                className="overflow-hidden rounded-2xl border border-[#D6D3D1] bg-white shadow-sm"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={highlight.image}
                    alt={highlight.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#8A5A00]">
                    {highlight.tag}
                  </p>
                  <h3 className="font-display mt-1.5 text-2xl font-semibold text-[#0C0A09]">
                    {highlight.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
                    {highlight.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. How We Work – 4 Simple Steps */}
      <section className="bg-[#0A0908] py-20 text-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A962]">
              How We Work
            </p>
            <h2 className="font-display mt-2 text-4xl font-semibold sm:text-5xl">
              4 Simple Steps to a Flawless Celebration
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="luxury-card-dark relative rounded-2xl p-6"
              >
                <span className="font-mono text-3xl font-semibold text-[#D4AF37]">
                  {item.step}
                </span>
                <h3 className="font-display mt-4 text-2xl font-semibold text-[#FAF8F5]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D6D3D1]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Customer Testimonials */}
      <section className="border-t border-[#C9A962]/15 bg-[#11100F] py-20 text-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A962]">
            Customer Testimonials
          </p>
          <h2 className="font-display mt-2 text-4xl font-semibold sm:text-5xl">
            Words From Our Celebrated Hosts
          </h2>
          <TestimonialsCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* 11. Frequently Asked Questions */}
      <section className="bg-[#0A0908] py-20 text-[#FAF8F5]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A962]">
              Frequently Asked Questions
            </p>
            <h2 className="font-display mt-2 text-4xl font-semibold sm:text-5xl">
              Everything You Need to Know
            </h2>
          </div>
          <FaqAccordion />
        </div>
      </section>

      {/* 12. Contact and Booking Enquiry */}
      <section
        id="enquiry"
        className="border-t border-[#C9A962]/20 bg-gradient-to-b from-[#141210] to-[#0A0908] py-20 text-[#FAF8F5]"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A962]">
              Contact &amp; Booking Enquiry
            </p>
            <h2 className="font-display mt-2 text-4xl font-semibold sm:text-5xl">
              Let&apos;s Design Your Upcoming Celebration
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#D6D3D1] sm:text-base">
              Share your event date, guest count, and requirements. Our Jaipur
              event coordinators will respond promptly with venue ideas, concept
              direction, and a custom quotation.
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-[#C9A962]/25 bg-[#0A0908]/80 p-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#C9A962]">
                  Office Telephone
                </p>
                <a
                  href={`tel:${(settings.office_phone || "0141-4014373").replace(/[^+\d]/g, "")}`}
                  className="mt-1 inline-flex items-center gap-2 text-lg font-semibold text-[#FAF8F5] hover:text-[#E8D08B]"
                >
                  <Phone className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>{settings.office_phone || "0141-4014373"}</span>
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-[#C9A962]">
                  Direct Mobile Lines
                </p>
                <div className="mt-1 flex flex-wrap gap-4 text-lg font-semibold">
                  <a
                    href={`tel:${(settings.mobile_primary || "9314429277").replace(/[^+\d]/g, "")}`}
                    className="text-[#FAF8F5] hover:text-[#E8D08B]"
                  >
                    {settings.mobile_primary || "9314429277"}
                  </a>
                  <a
                    href={`tel:${(settings.mobile_secondary || "8696948897").replace(/[^+\d]/g, "")}`}
                    className="text-[#FAF8F5] hover:text-[#E8D08B]"
                  >
                    {settings.mobile_secondary || "8696948897"}
                  </a>
                </div>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-[#C9A962]">
                  Location
                </p>
                <p className="mt-1 text-sm text-[#D6D3D1]">
                  {settings.location || "Jaipur, Rajasthan, India."}
                </p>
              </div>
            </div>
          </div>

          <div className="luxury-card-dark rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <EnquiryForm
              sourcePage="homepage"
              whatsappNumber={whatsappNumber}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

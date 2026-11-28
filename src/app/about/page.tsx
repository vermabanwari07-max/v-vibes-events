import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Network,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { getSiteSettings } from "@/lib/db";
import { PlanEventTriggerButton } from "@/components/HomeClientSections";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us | Event Management Company in Jaipur",
  description:
    "Learn about V Vibes Events & Services in Jaipur — our vision, mission, values, trusted vendor network, and One Company, Every Event Solution philosophy.",
};

export default function AboutPage() {
  const settings = getSiteSettings();
  const introParagraphs = (
    settings.about_intro ||
    "At V Vibes Events & Services, we believe every celebration deserves to be extraordinary."
  )
    .split(/\n\s*\n/)
    .filter(Boolean);

  return (
    <div className="bg-[#0A0908] pt-24 text-[#FAF8F5]">
      {/* Page Hero */}
      <section className="relative border-b border-[#C9A962]/20 bg-[#11100F] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A962]">
              About V Vibes Events &amp; Services · Jaipur
            </p>
            <h1 className="font-display mt-3 text-4xl font-semibold leading-tight sm:text-6xl">
              One Company, Every Event Solution.
            </h1>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#D6D3D1]">
              {introParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <PlanEventTriggerButton label="Plan Your Event With Us" />
              <Link
                href="/vendors"
                className="inline-flex min-h-11 items-center rounded-full border border-[#C9A962]/45 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#E8D08B] hover:bg-white/5"
              >
                Explore Our Vendor Network
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#C9A962]/30 lg:col-span-5">
            <img
              src="/images/event-wedding.jpg"
              alt="Royal wedding celebration designed by V Vibes Events & Services in Jaipur"
              className="h-80 w-full object-cover sm:h-96"
            />
          </div>
        </div>
      </section>

      {/* Vision, Mission, Values */}
      <section className="bg-[#FAF8F5] py-20 text-[#0C0A09]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-[#D6D3D1] bg-white p-8 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1C1917] text-[#E8D08B]">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="font-display mt-5 text-3xl font-semibold">Our Vision</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
                To be Jaipur&apos;s and India&apos;s most trusted single-window event
                management house—recognized internationally for architectural
                grandeur, soulful cultural hospitality, and effortless execution.
              </p>
            </div>

            <div className="rounded-2xl border border-[#D6D3D1] bg-white p-8 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1C1917] text-[#E8D08B]">
                <Target className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="font-display mt-5 text-3xl font-semibold">Our Mission</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
                To remove the stress of fragmented vendor hunting by coordinating
                venues, catering, decor, entertainment, photography, and production
                under one accountable roof—tailored to every client&apos;s budget and
                occasion.
              </p>
            </div>

            <div className="rounded-2xl border border-[#D6D3D1] bg-white p-8 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1C1917] text-[#E8D08B]">
                <Sparkles className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="font-display mt-5 text-3xl font-semibold">Our Values</h2>
              <ul className="mt-3 space-y-2 text-sm text-[#44403C]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#8A5A00]" aria-hidden="true" />
                  <span>Transparent pricing &amp; honest commitments</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#8A5A00]" aria-hidden="true" />
                  <span>Punctuality &amp; precision show-calling</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#8A5A00]" aria-hidden="true" />
                  <span>Respect for cultural traditions &amp; personal taste</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#8A5A00]" aria-hidden="true" />
                  <span>Safety, hygiene &amp; uncompromised hospitality</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Approach, Quality, Vendor Network, Customer Satisfaction */}
      <section className="bg-[#0A0908] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                icon: Award,
                title: "Our Event Management Approach",
                body: "Every event starts with active listening. We map your guest flow, cultural rituals or corporate objectives, and aesthetic preferences into a structured blueprint. From site recce and 3D stage concepts to cue-by-cue production schedules, every department operates in sync.",
              },
              {
                icon: ShieldCheck,
                title: "Our Commitment to Quality",
                body: "Whether managing an intimate 60-guest Ghazal evening or a 1,500-guest royal wedding, we enforce rigorous quality checkpoints—menu tastings, sound-check acoustics, structural truss safety, backup power, and uniformed on-site hospitality teams.",
              },
              {
                icon: Network,
                title: "Our Vendor Network",
                body: "Our strength lies in deep, verified partnerships across Jaipur and Rajasthan: heritage palaces, banquet halls, master caterers, floral designers, Ghazal maestros, live bands, celebrity managers, cinematographers, and security teams.",
              },
              {
                icon: HeartHandshake,
                title: "Customer Satisfaction First",
                body: "We measure success by the peace of mind our clients feel during their own celebration. When hosts can relax and enjoy every moment with their guests while V Vibes handles every detail behind the scenes, our mission is fulfilled.",
              },
            ].map((block) => {
              const Icon = block.icon;
              return (
                <article key={block.title} className="luxury-card-dark rounded-2xl p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C9A962]/35 bg-[#0A0908] text-[#E8D08B]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="font-display mt-5 text-3xl font-semibold text-[#FAF8F5]">
                    {block.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#D6D3D1]">
                    {block.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import { VENDOR_CATEGORIES } from "@/lib/catalog";
import { getSiteSettings, queryAll } from "@/lib/db";
import {
  VendorPortalClient,
  type PublicVendorCard,
} from "@/components/VendorPortalClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Join Our Vendor Network | Event Vendors Registration Jaipur",
  description:
    "Grow your business with V Vibes Events & Services. Register as a venue, caterer, decorator, Ghazal artist, DJ, photographer, or event supplier in Jaipur.",
};

export default function VendorsPage() {
  const settings = getSiteSettings();
  const directoryEnabled = settings.public_vendor_directory_enabled !== "false";

  const approvedVendors = directoryEnabled
    ? queryAll<PublicVendorCard>(
        `SELECT id, business_name, city, category, services_offered, experience, social_link, portfolio_url, description, featured
         FROM vendors WHERE status = 'approved' ORDER BY featured DESC, id DESC`
      )
    : [];

  return (
    <div className="bg-[#0A0908] pt-24 text-[#FAF8F5]">
      <section className="border-b border-[#C9A962]/20 bg-[#11100F] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A962]">
            Grow Your Business With V Vibes Events &amp; Services.
          </p>
          <h1 className="font-display mt-3 text-4xl font-semibold sm:text-6xl">
            JOIN OUR VENDOR NETWORK
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#D6D3D1]">
            Become a part of our growing vendor network and explore opportunities
            to work on exciting events with V Vibes Events &amp; Services.
          </p>

          <div className="mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D08B]">
              Open Vendor Categories
            </p>
            <div className="flex flex-wrap gap-2">
              {VENDOR_CATEGORIES.map((cat) => (
                <span
                  key={cat}
                  className="rounded-full border border-[#C9A962]/25 bg-[#141210] px-3 py-1.5 text-xs text-[#D6D3D1]"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <VendorPortalClient
            approvedVendors={approvedVendors}
            directoryEnabled={directoryEnabled}
          />
        </div>
      </section>
    </div>
  );
}

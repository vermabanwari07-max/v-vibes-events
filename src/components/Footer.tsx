import Link from "next/link";
import {
  Phone,
  Smartphone,
  MapPin,
  Mail,
  Instagram,
  Facebook,
  Youtube,
  Linkedin,
  Lock,
} from "lucide-react";
import type { SiteSettingsMap } from "@/lib/db";

interface FooterProps {
  settings: SiteSettingsMap;
}

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/events", label: "Events" },
  { href: "/services", label: "Our Services" },
  { href: "/vendors", label: "Vendors" },
  { href: "/gallery", label: "Gallery" },
  { href: "/owners", label: "Owners" },
  { href: "/contact", label: "Contact Us" },
];

export function Footer({ settings }: FooterProps) {
  const companyName = settings.company_name || "V Vibes Events & Services";
  const tagline = settings.tagline || "Creating Experiences. Building Memories.";
  const officePhone = settings.office_phone || "0141-4014373";
  const mobile1 = settings.mobile_primary || "9314429277";
  const mobile2 = settings.mobile_secondary || "8696948897";
  const email = settings.email || "myvelvetvibes01@gmail.com";
  const location = settings.location || "Jaipur, Rajasthan, India.";

  return (
    <footer className="border-t border-[#C9A962]/25 bg-[#070605] text-[#FAF8F5]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="font-display text-2xl font-semibold text-[#FAF8F5]">
              {companyName}
            </p>
            <p className="mt-2 text-sm italic text-[#E8D08B]">
              &ldquo;{tagline}&rdquo;
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#D6D3D1]">
              One Company, Every Event Solution — turnkey event management, royal
              weddings, corporate summits, private soirées, and live musical
              experiences across Jaipur and beyond.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={settings.instagram_url || "https://instagram.com"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A962]/30 bg-[#141210] text-[#E8D08B] transition hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A0908]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={settings.facebook_url || "https://facebook.com"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A962]/30 bg-[#141210] text-[#E8D08B] transition hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A0908]"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={settings.youtube_url || "https://youtube.com"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A962]/30 bg-[#141210] text-[#E8D08B] transition hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A0908]"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={settings.linkedin_url || "https://linkedin.com"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A962]/30 bg-[#141210] text-[#E8D08B] transition hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A0908]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold uppercase tracking-[0.14em] text-[#E8D08B]">
              Quick Links
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-1 text-[#D6D3D1] transition hover:text-[#E8D08B]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold uppercase tracking-[0.14em] text-[#E8D08B]">
              Contact Numbers
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#D6D3D1]">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#C9A962]" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#A8A29E]">
                    Office
                  </span>
                  <a
                    href={`tel:${officePhone.replace(/[^+\d]/g, "")}`}
                    className="font-medium text-[#FAF8F5] hover:text-[#E8D08B]"
                  >
                    {officePhone}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Smartphone className="h-4 w-4 shrink-0 text-[#C9A962]" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#A8A29E]">
                    Mobile Desk
                  </span>
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    <a
                      href={`tel:${mobile1.replace(/[^+\d]/g, "")}`}
                      className="font-medium text-[#FAF8F5] hover:text-[#E8D08B]"
                    >
                      {mobile1}
                    </a>
                    <span aria-hidden="true" className="text-[#C9A962]/50">
                      /
                    </span>
                    <a
                      href={`tel:${mobile2.replace(/[^+\d]/g, "")}`}
                      className="font-medium text-[#FAF8F5] hover:text-[#E8D08B]"
                    >
                      {mobile2}
                    </a>
                  </div>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#C9A962]" aria-hidden="true" />
                <a
                  href={`mailto:${email}`}
                  className="min-w-0 break-all py-1 font-medium text-[#FAF8F5] hover:text-[#E8D08B]"
                >
                  {email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold uppercase tracking-[0.14em] text-[#E8D08B]">
              Location &amp; Portal
            </h2>
            <div className="mt-4 flex items-start gap-3 text-sm text-[#D6D3D1]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A962]" aria-hidden="true" />
              <p>{location}</p>
            </div>
            <div className="mt-5 rounded-xl border border-[#C9A962]/20 bg-[#141210] p-4">
              <p className="text-xs font-medium uppercase tracking-widest text-[#C9A962]">
                Partner With Us
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#D6D3D1]">
                Are you a venue, caterer, artist, or event supplier?
              </p>
              <Link
                href="/vendors"
                className="mt-3 inline-flex items-center text-xs font-semibold uppercase tracking-wider text-[#E8D08B] hover:underline"
              >
                Join Our Vendor Network →
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#C9A962]/20 pt-8 text-xs text-[#A8A29E] sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {companyName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-[#E8D08B]">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-[#E8D08B]">
              Terms &amp; Conditions
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-[#C9A962]/80 hover:text-[#E8D08B]"
            >
              <Lock className="h-3 w-3" aria-hidden="true" />
              <span>Admin Dashboard</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

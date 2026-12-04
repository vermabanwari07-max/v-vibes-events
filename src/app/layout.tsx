import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { getSiteSettings } from "@/lib/db";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { EnquiryModalProvider } from "@/components/EnquiryModalProvider";
import { Analytics } from "@/components/Analytics";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

const OG_TITLE = "V Vibes Events & Services";
const OG_DESCRIPTION =
  "We bring your celebrations to life! From stunning event planning and management to unforgettable experiences, we make every occasion special with creativity, elegance, and perfection. Let's make your moments memorable!";
const OG_IMAGE_URL = `${SITE_URL}/images/service-venue.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: "V Vibes Events & Services | Event Management Company in Jaipur",
    template: "%s | V Vibes Events & Services",
  },
  description:
    "V Vibes Events & Services is a premier Event Management Company in Jaipur offering complete event solutions under one roof — destination weddings, birthday parties, corporate events, private parties, Ghazal shows, catering, decor & banquet halls.",
  keywords: [
    "Event Management Company in Jaipur",
    "Wedding Planner in Jaipur",
    "Birthday Party Organiser in Jaipur",
    "Corporate Event Management Jaipur",
    "Private Party Organiser Jaipur",
    "Ghazal Show Organiser",
    "Live Band Events Jaipur",
    "Wedding Decoration Services Jaipur",
    "Event Catering Services Jaipur",
    "Banquet Hall Booking Jaipur",
    "Complete Event Management Services",
  ],
  alternates: {
    canonical: "./",
  },
  openGraph: {
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    url: `${SITE_URL}/`,
    type: "website",
    locale: "en_IN",
    siteName: "V Vibes Events & Services",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1376,
        height: 768,
        alt: "V Vibes Events & Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [OG_IMAGE_URL],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = getSiteSettings();
  const companyName = settings.company_name || "V Vibes Events & Services";
  const mobilePrimary = settings.mobile_primary || "9314429277";
  const whatsappNumber = settings.whatsapp_number || "919314429277";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "EventPlanner",
    name: companyName,
    description:
      "Complete Event Management & Event-Related Services under one roof in Jaipur, Rajasthan, India.",
    url: SITE_URL,
    telephone: [
      settings.office_phone || "0141-4014373",
      settings.mobile_primary || "9314429277",
      settings.mobile_secondary || "8696948897",
    ],
    email: settings.email || "myvelvetvibes01@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      addressCountry: "IN",
    },
    areaServed: ["Jaipur", "Rajasthan", "India"],
    sameAs: [
      settings.instagram_url,
      settings.facebook_url,
      settings.youtube_url,
      settings.linkedin_url,
    ].filter(Boolean),
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-dvh bg-[#0A0908] text-[#FAF8F5] antialiased selection:bg-[#D4AF37] selection:text-[#0A0908]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-[#D4AF37] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0A0908]"
        >
          Skip to main content
        </a>
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <EnquiryModalProvider whatsappNumber={whatsappNumber}>
          <Navbar companyName={companyName} mobilePrimary={mobilePrimary} />
          <main id="main-content">{children}</main>
          <Footer settings={settings} />
          <WhatsAppFloat whatsappNumber={whatsappNumber} />
        </EnquiryModalProvider>
      </body>
    </html>
  );
}

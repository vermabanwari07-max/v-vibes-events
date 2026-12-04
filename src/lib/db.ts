import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { hashPassword, type AdminRole } from "./auth";

export interface EnquiryRecord {
  id: number;
  reference_code: string;
  name: string;
  mobile: string;
  email: string;
  event_type: string;
  event_date: string;
  guest_count: string;
  event_location: string;
  required_services: string;
  budget: string;
  message: string;
  source_page: string;
  status: string;
  admin_notes: string;
  email_ack_status: string;
  created_at: string;
  updated_at: string;
}

export interface VendorRecord {
  id: number;
  business_name: string;
  owner_name: string;
  contact_person: string;
  mobile: string;
  whatsapp: string;
  email: string;
  city: string;
  business_address: string;
  category: string;
  services_offered: string;
  experience: string;
  social_link: string;
  portfolio_url: string;
  description: string;
  status: "pending" | "approved" | "rejected";
  featured: number;
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

export interface OwnerRecord {
  id: number;
  full_name: string;
  designation: string;
  bio: string;
  photo_url: string;
  phone: string;
  email: string;
  whatsapp: string;
  display_order: number;
  is_active: number;
  updated_at: string;
}

export interface GalleryItemRecord {
  id: number;
  title: string;
  category: string;
  media_type: "image" | "video";
  media_url: string;
  thumbnail_url: string;
  caption: string;
  event_location: string;
  featured: number;
  created_at: string;
}

export interface TestimonialRecord {
  id: number;
  client_name: string;
  event_type: string;
  event_location: string;
  rating: number;
  quote: string;
  is_published: number;
  created_at: string;
}

export interface AdminUserRecord {
  id: number;
  email: string;
  name: string;
  role: AdminRole;
  password_hash: string;
  created_at: string;
}

export type SiteSettingsMap = Record<string, string>;

const DEFAULT_SITE_SETTINGS: SiteSettingsMap = {
  company_name: "V Vibes Events & Services",
  tagline: "Creating Experiences. Building Memories.",
  office_phone: "0141-4014373",
  mobile_primary: "9314429277",
  mobile_secondary: "8696948897",
  whatsapp_number: "919314429277",
  email: "myvelvetvibes01@gmail.com",
  location: "Jaipur, Rajasthan, India.",
  address: "Jaipur, Rajasthan, India",
  hero_headline: "WE CREATE MOMENTS. YOU CREATE MEMORIES.",
  hero_subheading:
    "From Dream Weddings to Grand Celebrations, Corporate Events to Private Parties – We Make Every Occasion Extraordinary.",
  about_intro:
    "At V Vibes Events & Services, we believe every celebration deserves to be extraordinary. We are a professional event management and event solutions company dedicated to planning, organising, and managing memorable experiences.\n\nFrom weddings and birthday celebrations to corporate events, private parties, musical evenings, and Ghazal shows, we provide complete event solutions through our trusted network of professional vendors.\n\nOur goal is simple: One Company, Every Event Solution.",
  public_vendor_directory_enabled: "true",
  instagram_url: "https://instagram.com",
  facebook_url: "https://facebook.com",
  youtube_url: "https://youtube.com",
  linkedin_url: "https://linkedin.com",
  google_maps_embed_url:
    "https://www.google.com/maps?q=Jaipur,Rajasthan,India&output=embed",
};

let dbInstance: DatabaseSync | null = null;

export function getDb(): DatabaseSync {
  if (dbInstance) return dbInstance;

  const dataDir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const dbPath = path.join(dataDir, "vvibes.db");
  const db = new DatabaseSync(dbPath);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA foreign_keys = ON;");

  initSchema(db);
  seedInitialData(db);

  dbInstance = db;
  return db;
}

function initSchema(db: DatabaseSync) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('super_admin', 'manager', 'editor')),
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference_code TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      mobile TEXT NOT NULL,
      email TEXT NOT NULL,
      event_type TEXT NOT NULL,
      event_date TEXT NOT NULL DEFAULT '',
      guest_count TEXT NOT NULL DEFAULT '',
      event_location TEXT NOT NULL DEFAULT 'Jaipur, Rajasthan',
      required_services TEXT NOT NULL,
      budget TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL DEFAULT '',
      source_page TEXT NOT NULL DEFAULT 'website',
      status TEXT NOT NULL DEFAULT 'New Enquiry',
      admin_notes TEXT NOT NULL DEFAULT '',
      email_ack_status TEXT NOT NULL DEFAULT 'pending',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS vendors (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      business_name TEXT NOT NULL,
      owner_name TEXT NOT NULL,
      contact_person TEXT NOT NULL,
      mobile TEXT NOT NULL,
      whatsapp TEXT NOT NULL,
      email TEXT NOT NULL,
      city TEXT NOT NULL,
      business_address TEXT NOT NULL,
      category TEXT NOT NULL,
      services_offered TEXT NOT NULL,
      experience TEXT NOT NULL,
      social_link TEXT NOT NULL DEFAULT '',
      portfolio_url TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
      featured INTEGER NOT NULL DEFAULT 0,
      admin_notes TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS owners (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      designation TEXT NOT NULL,
      bio TEXT NOT NULL,
      photo_url TEXT NOT NULL DEFAULT '/images/owner-placeholder.svg',
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      whatsapp TEXT NOT NULL,
      display_order INTEGER NOT NULL DEFAULT 1,
      is_active INTEGER NOT NULL DEFAULT 1,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS gallery_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      media_type TEXT NOT NULL CHECK (media_type IN ('image', 'video')),
      media_url TEXT NOT NULL,
      thumbnail_url TEXT NOT NULL DEFAULT '',
      caption TEXT NOT NULL DEFAULT '',
      event_location TEXT NOT NULL DEFAULT 'Jaipur, Rajasthan',
      featured INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      client_name TEXT NOT NULL,
      event_type TEXT NOT NULL,
      event_location TEXT NOT NULL DEFAULT 'Jaipur',
      rating INTEGER NOT NULL DEFAULT 5,
      quote TEXT NOT NULL,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

function seedInitialData(db: DatabaseSync) {
  const adminCount = (db.prepare("SELECT COUNT(*) as c FROM admin_users").get() as { c: number }).c;
  if (adminCount === 0) {
    const defaultEmail = (process.env.ADMIN_DEFAULT_EMAIL || "myvelvetvibes01@gmail.com").trim().toLowerCase();
    const defaultPassword = process.env.ADMIN_DEFAULT_PASSWORD || "VVibes@2026!Admin";
    db.prepare(
      "INSERT INTO admin_users (email, name, role, password_hash) VALUES (?, ?, ?, ?)"
    ).run(defaultEmail, "V Vibes Super Admin", "super_admin", hashPassword(defaultPassword));
  }

  const upsertSetting = db.prepare(
    "INSERT OR IGNORE INTO site_settings (key, value) VALUES (?, ?)"
  );
  for (const [k, v] of Object.entries(DEFAULT_SITE_SETTINGS)) {
    upsertSetting.run(k, v);
  }

  const ownerCount = (db.prepare("SELECT COUNT(*) as c FROM owners").get() as { c: number }).c;
  if (ownerCount === 0) {
    const insertOwner = db.prepare(
      `INSERT INTO owners (full_name, designation, bio, photo_url, phone, email, whatsapp, display_order, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)`
    );
    insertOwner.run(
      "Founder & Managing Director (Placeholder)",
      "Co-Founder & Principal Event Director",
      "Placeholder profile — update via the Admin Dashboard with the owner's actual name, photograph, biography, and direct contact details.",
      "/images/owner-placeholder.svg",
      "0141-4014373",
      "myvelvetvibes01@gmail.com",
      "919314429277",
      1
    );
    insertOwner.run(
      "Co-Founder & Operations Head (Placeholder)",
      "Co-Founder & Vendor Network Head",
      "Placeholder profile — update via the Admin Dashboard with the partner's actual name, photograph, designation, and direct contact details.",
      "/images/owner-placeholder.svg",
      "9314429277",
      "myvelvetvibes01@gmail.com",
      "918696948897",
      2
    );
  }

  const galleryCount = (db.prepare("SELECT COUNT(*) as c FROM gallery_items").get() as { c: number }).c;
  if (galleryCount === 0) {
    const insertGallery = db.prepare(
      `INSERT INTO gallery_items (title, category, media_type, media_url, thumbnail_url, caption, event_location, featured)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    );
    const items: Array<[string, string, "image" | "video", string, string, string, string, number]> = [
      [
        "Royal Heritage Mandap & Floral Canopy",
        "Weddings",
        "image",
        "/images/event-wedding.jpg",
        "/images/event-wedding.jpg",
        "Bespoke outdoor heritage wedding stage with warm chandelier illumination and fresh marigold-rose florals.",
        "Jaipur, Rajasthan",
        1,
      ],
      [
        "Cinematic Wedding & Celebration Reel",
        "Weddings",
        "video",
        "/videos/hero-events.mp4",
        "/images/event-wedding.jpg",
        "Atmospheric celebration highlights from grand receptions and illuminated courtyard evenings.",
        "Jaipur, Rajasthan",
        1,
      ],
      [
        "Candlelit Ghazal & Sufi Mehfil",
        "Ghazal Shows",
        "image",
        "/images/event-musical.jpg",
        "/images/event-musical.jpg",
        "Intimate acoustic stage styling for live Ghazal evenings and Sufi vocalists.",
        "Jaipur, Rajasthan",
        1,
      ],
      [
        "Annual Corporate Summit & Gala",
        "Corporate Events",
        "image",
        "/images/event-corporate.jpg",
        "/images/event-corporate.jpg",
        "Wide LED backdrop, balanced auditorium audio, and executive hospitality coordination.",
        "Jaipur, Rajasthan",
        1,
      ],
      [
        "Golden Milestone Birthday Soirée",
        "Birthday Parties",
        "image",
        "/images/event-birthday.jpg",
        "/images/event-birthday.jpg",
        "Custom black-and-champagne theme decor, artisanal dessert bar, and live acoustic entertainment.",
        "Jaipur, Rajasthan",
        1,
      ],
      [
        "Private Farmhouse Cocktail Lounge",
        "Private Parties",
        "image",
        "/images/event-private.jpg",
        "/images/event-private.jpg",
        "Ambient fairy-light canopies, velvet lounge clusters, and signature beverage service.",
        "Jaipur, Rajasthan",
        1,
      ],
      [
        "Concert Stage & Dynamic DMX Lighting",
        "Stage & Lighting",
        "image",
        "/images/service-production.jpg",
        "/images/service-production.jpg",
        "Engineered truss rigging, sharp beam arrays, and concert-grade line-array acoustics.",
        "Jaipur, Rajasthan",
        0,
      ],
      [
        "High-Energy DJ & Sangeet Night",
        "DJ Nights",
        "image",
        "/images/service-music.jpg",
        "/images/service-music.jpg",
        "Synchronized LED dancefloor, cold pyro effects, and live percussionists.",
        "Jaipur, Rajasthan",
        0,
      ],
      [
        "Royal Reception Floral & Chandelier Decor",
        "Decorations",
        "image",
        "/images/service-decor.jpg",
        "/images/service-decor.jpg",
        "Architectural floral arches, crystal chandeliers, and velvet banquet tablescapes.",
        "Jaipur, Rajasthan",
        1,
      ],
      [
        "Gourmet Live Counters & Banquet Spread",
        "Catering",
        "image",
        "/images/service-catering.jpg",
        "/images/service-catering.jpg",
        "Multi-cuisine live culinary stations presented with white-glove banquet hospitality.",
        "Jaipur, Rajasthan",
        0,
      ],
      [
        "Acoustic Band & Cultural Showcase",
        "Live Music",
        "image",
        "/images/event-cultural.jpg",
        "/images/event-cultural.jpg",
        "Live fusion orchestra and cultural performers curated for gala evenings.",
        "Jaipur, Rajasthan",
        0,
      ],
    ];
    for (const item of items) {
      insertGallery.run(...item);
    }
  }

  const testimonialCount = (db.prepare("SELECT COUNT(*) as c FROM testimonials").get() as { c: number }).c;
  if (testimonialCount === 0) {
    const insertTest = db.prepare(
      `INSERT INTO testimonials (client_name, event_type, event_location, rating, quote, is_published)
       VALUES (?, ?, ?, ?, ?, 1)`
    );
    insertTest.run(
      "Raghavendra & Meera Rathore",
      "Royal Destination Wedding",
      "Jaipur, Rajasthan",
      5,
      "Having one team coordinate our venue, floral mandap, catering, and Sangeet artist lineup saved our family months of stress. Every transition felt effortless and deeply regal."
    );
    insertTest.run(
      "Ananya Malhotra",
      "Annual Corporate Gala & Awards",
      "Jaipur",
      5,
      "V Vibes delivered our 450-guest conference and awards night with crisp AV, disciplined timing, and warm hospitality. Our leadership team did not have to chase a single vendor."
    );
    insertTest.run(
      "Dr. Vikramaditya Sharma",
      "Private Ghazal Evening & 50th Anniversary",
      "Vaishali Nagar, Jaipur",
      5,
      "The candlelit Ghazal setup, live acoustics, and gourmet dining exceeded every expectation. Guests are still talking about the atmosphere weeks later."
    );
  }

  const vendorCount = (db.prepare("SELECT COUNT(*) as c FROM vendors").get() as { c: number }).c;
  if (vendorCount === 0) {
    const insertVendor = db.prepare(
      `INSERT INTO vendors (business_name, owner_name, contact_person, mobile, whatsapp, email, city, business_address, category, services_offered, experience, social_link, portfolio_url, description, status, featured)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    insertVendor.run(
      "Rajputana Heritage Lawns & Banquets",
      "Sample Partner (Editable in Admin)",
      "Booking Desk",
      "9314429277",
      "919314429277",
      "myvelvetvibes01@gmail.com",
      "Jaipur",
      "Amer Road, Jaipur, Rajasthan",
      "Banquet Halls & Hotels",
      "Luxury banquet halls, heritage lawns, valet parking, bridal suites",
      "12+ Years",
      "",
      "",
      "Sample approved venue partner demonstrating the V Vibes verified vendor directory.",
      "approved",
      1
    );
    insertVendor.run(
      "Swar Mehfil Ghazal & Sufi Collective",
      "Sample Artist Collective",
      "Ensemble Coordinator",
      "8696948897",
      "918696948897",
      "myvelvetvibes01@gmail.com",
      "Jaipur",
      "C-Scheme, Jaipur, Rajasthan",
      "Ghazal Artists",
      "Ghazal nights, Sufi mehfils, classical instrumentalists, acoustic ensembles",
      "10+ Years",
      "",
      "",
      "Sample approved musical partner available for private soirées, receptions, and cultural evenings.",
      "approved",
      1
    );
    insertVendor.run(
      "Jaipur Royal Floral & Scenography Studio",
      "Sample Design Partner",
      "Lead Production",
      "0141-4014373",
      "919314429277",
      "myvelvetvibes01@gmail.com",
      "Jaipur",
      "Mansarovar, Jaipur, Rajasthan",
      "Decorators",
      "Wedding mandaps, stage fabrication, exotic floral arches, architectural lighting",
      "9+ Years",
      "",
      "",
      "Sample approved decoration partner specializing in royal mandaps and contemporary black-and-gold themes.",
      "approved",
      1
    );
  }
}

export function queryAll<T>(sql: string, ...params: Array<string | number | null>): T[] {
  const db = getDb();
  const rows = db.prepare(sql).all(...params) as Array<Record<string, unknown>>;
  return rows.map((row) => ({ ...row }) as T);
}

export function queryOne<T>(sql: string, ...params: Array<string | number | null>): T | undefined {
  const db = getDb();
  const row = db.prepare(sql).get(...params) as Record<string, unknown> | undefined;
  return row ? ({ ...row } as T) : undefined;
}

export function getSiteSettings(): SiteSettingsMap {
  const db = getDb();
  const rows = db.prepare("SELECT key, value FROM site_settings").all() as Array<{
    key: string;
    value: string;
  }>;
  const map: SiteSettingsMap = { ...DEFAULT_SITE_SETTINGS };
  for (const r of rows) {
    map[r.key] = r.value;
  }
  return map;
}

export function updateSiteSettings(updates: Record<string, string>) {
  const db = getDb();
  const stmt = db.prepare(
    `INSERT INTO site_settings (key, value, updated_at) VALUES (?, ?, datetime('now'))
     ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')`
  );
  for (const [k, v] of Object.entries(updates)) {
    if (typeof v === "string") {
      stmt.run(k, v);
    }
  }
}

export function generateReferenceCode(): string {
  const random = Math.floor(1000 + Math.random() * 9000);
  const stamp = new Date().toISOString().slice(2, 10).replaceAll("-", "");
  return `VV-${stamp}-${random}`;
}

import { NextResponse } from "next/server";
import { getAdminSession, hasPermission } from "@/lib/auth";
import { getSiteSettings, updateSiteSettings } from "@/lib/db";

const ALLOWED_SETTING_KEYS = new Set([
  "company_name",
  "tagline",
  "office_phone",
  "mobile_primary",
  "mobile_secondary",
  "whatsapp_number",
  "email",
  "location",
  "address",
  "hero_headline",
  "hero_subheading",
  "about_intro",
  "public_vendor_directory_enabled",
  "instagram_url",
  "facebook_url",
  "youtube_url",
  "linkedin_url",
  "google_maps_embed_url",
]);

export async function GET() {
  const settings = getSiteSettings();
  return NextResponse.json({ settings });
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session || !hasPermission(session.role, "settings:manage")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as Record<string, unknown>;
  const cleanUpdates: Record<string, string> = {};
  for (const [key, value] of Object.entries(body)) {
    if (ALLOWED_SETTING_KEYS.has(key) && typeof value === "string") {
      cleanUpdates[key] = value.trim();
    }
  }

  updateSiteSettings(cleanUpdates);
  return NextResponse.json({ settings: getSiteSettings() });
}

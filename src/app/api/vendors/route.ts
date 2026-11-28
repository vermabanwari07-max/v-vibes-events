import { NextResponse } from "next/server";
import { getAdminSession, hasPermission } from "@/lib/auth";
import { getDb, getSiteSettings, type VendorRecord } from "@/lib/db";
import { sendVendorAcknowledgement } from "@/lib/email";
import { getSupabaseServerClient } from "@/lib/supabase";
import { vendorRegistrationSchema } from "@/lib/validation";

export async function GET(request: Request) {
  const session = await getAdminSession();
  const isAdmin = Boolean(session && hasPermission(session.role, "vendors:manage"));
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category")?.trim();
  const statusParam = searchParams.get("status")?.trim();

  const db = getDb();
  const settings = getSiteSettings();
  const directoryEnabled = settings.public_vendor_directory_enabled !== "false";

  if (!isAdmin) {
    if (!directoryEnabled) {
      return NextResponse.json({ vendors: [], directoryEnabled: false });
    }

    const clauses = ["status = 'approved'"];
    const params: string[] = [];
    if (category && category !== "All") {
      clauses.push("category = ?");
      params.push(category);
    }
    const rows = db
      .prepare(
        `SELECT id, business_name, city, category, services_offered, experience, social_link, portfolio_url, description, featured, created_at
         FROM vendors WHERE ${clauses.join(" AND ")} ORDER BY featured DESC, id DESC`
      )
      .all(...params);
    return NextResponse.json({ vendors: rows, directoryEnabled: true });
  }

  const clauses: string[] = [];
  const params: string[] = [];
  if (statusParam && statusParam !== "All") {
    clauses.push("status = ?");
    params.push(statusParam);
  }
  if (category && category !== "All") {
    clauses.push("category = ?");
    params.push(category);
  }
  const where = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";
  const rows = db
    .prepare(`SELECT * FROM vendors ${where} ORDER BY datetime(created_at) DESC, id DESC`)
    .all(...params) as unknown as VendorRecord[];

  return NextResponse.json({ vendors: rows, directoryEnabled });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = vendorRegistrationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const db = getDb();

    const result = db
      .prepare(
        `INSERT INTO vendors (
          business_name, owner_name, contact_person, mobile, whatsapp, email,
          city, business_address, category, services_offered, experience,
          social_link, portfolio_url, description, status, featured
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', 0)`
      )
      .run(
        d.businessName,
        d.ownerName,
        d.contactPerson,
        d.mobile,
        d.whatsapp,
        d.email,
        d.city,
        d.businessAddress,
        d.category,
        d.servicesOffered,
        d.experience,
        d.socialLink,
        d.portfolioUrl,
        d.description
      );

    const emailResult = await sendVendorAcknowledgement({
      to: d.email,
      businessName: d.businessName,
      category: d.category,
    });

    const supabase = getSupabaseServerClient();
    if (supabase) {
      await supabase.from("vendors").insert({
        business_name: d.businessName,
        owner_name: d.ownerName,
        contact_person: d.contactPerson,
        mobile: d.mobile,
        whatsapp: d.whatsapp,
        email: d.email,
        city: d.city,
        business_address: d.businessAddress,
        category: d.category,
        services_offered: d.servicesOffered,
        experience: d.experience,
        social_link: d.socialLink,
        portfolio_url: d.portfolioUrl,
        description: d.description,
        status: "pending",
      });
    }

    return NextResponse.json(
      {
        success: true,
        id: Number(result.lastInsertRowid),
        emailAckStatus: emailResult.status,
        message:
          "Your vendor registration has been received and queued for verification by V Vibes Events & Services.",
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to submit registration" },
      { status: 500 }
    );
  }
}

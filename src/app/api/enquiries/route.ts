import { NextResponse } from "next/server";
import { getAdminSession, hasPermission } from "@/lib/auth";
import { generateReferenceCode, getDb, type EnquiryRecord } from "@/lib/db";
import { sendEnquiryAcknowledgement } from "@/lib/email";
import { getSupabaseServerClient } from "@/lib/supabase";
import { enquirySchema } from "@/lib/validation";

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session || !hasPermission(session.role, "enquiries:manage")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status")?.trim();
  const q = searchParams.get("q")?.trim();

  const db = getDb();
  const clauses: string[] = [];
  const params: string[] = [];

  if (status && status !== "All") {
    clauses.push("status = ?");
    params.push(status);
  }
  if (q) {
    clauses.push("(name LIKE ? OR email LIKE ? OR mobile LIKE ? OR event_type LIKE ? OR reference_code LIKE ?)");
    const like = `%${q}%`;
    params.push(like, like, like, like, like);
  }

  const where = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";
  const rows = db
    .prepare(`SELECT * FROM enquiries ${where} ORDER BY datetime(created_at) DESC, id DESC`)
    .all(...params) as unknown as EnquiryRecord[];

  return NextResponse.json({ enquiries: rows });
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = enquirySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const referenceCode = generateReferenceCode();
    const emailResult = await sendEnquiryAcknowledgement({
      to: data.email,
      name: data.name,
      referenceCode,
      eventType: data.eventType,
      eventDate: data.eventDate,
    });

    const db = getDb();
    const result = db
      .prepare(
        `INSERT INTO enquiries (
          reference_code, name, mobile, email, event_type, event_date,
          guest_count, event_location, required_services, budget, message,
          source_page, status, email_ack_status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New Enquiry', ?)`
      )
      .run(
        referenceCode,
        data.name,
        data.mobile,
        data.email,
        data.eventType,
        data.eventDate,
        data.guestCount,
        data.eventLocation,
        data.requiredServices,
        data.budget,
        data.message,
        data.sourcePage,
        emailResult.status
      );

    // Optional Supabase sync if configured
    const supabase = getSupabaseServerClient();
    if (supabase) {
      await supabase.from("enquiries").insert({
        reference_code: referenceCode,
        name: data.name,
        mobile: data.mobile,
        email: data.email,
        event_type: data.eventType,
        event_date: data.eventDate,
        guest_count: data.guestCount,
        event_location: data.eventLocation,
        required_services: data.requiredServices,
        budget: data.budget,
        message: data.message,
        source_page: data.sourcePage,
        status: "New Enquiry",
        email_ack_status: emailResult.status,
      });
    }

    return NextResponse.json(
      {
        success: true,
        id: Number(result.lastInsertRowid),
        referenceCode,
        emailAckStatus: emailResult.status,
        message: "Thank you! Your event enquiry has been submitted successfully.",
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to submit enquiry" },
      { status: 500 }
    );
  }
}

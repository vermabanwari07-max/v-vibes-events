import { NextResponse } from "next/server";
import { getAdminSession, hasPermission } from "@/lib/auth";
import { getDb, type TestimonialRecord } from "@/lib/db";
import { testimonialSchema } from "@/lib/validation";

export async function GET() {
  const session = await getAdminSession();
  const isAdmin = Boolean(session && hasPermission(session.role, "testimonials:manage"));
  const db = getDb();
  const rows = isAdmin
    ? (db.prepare("SELECT * FROM testimonials ORDER BY id DESC").all() as unknown as TestimonialRecord[])
    : (db
        .prepare("SELECT * FROM testimonials WHERE is_published = 1 ORDER BY id DESC")
        .all() as unknown as TestimonialRecord[]);

  return NextResponse.json({ testimonials: rows });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session || !hasPermission(session.role, "testimonials:manage")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = testimonialSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const db = getDb();
  const res = db
    .prepare(
      `INSERT INTO testimonials (client_name, event_type, event_location, rating, quote, is_published)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .run(d.clientName, d.eventType, d.eventLocation, d.rating, d.quote, d.isPublished ? 1 : 0);

  const created = db
    .prepare("SELECT * FROM testimonials WHERE id = ?")
    .get(Number(res.lastInsertRowid)) as unknown as TestimonialRecord;

  return NextResponse.json({ testimonial: created }, { status: 201 });
}

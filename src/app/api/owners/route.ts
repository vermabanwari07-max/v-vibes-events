import { NextResponse } from "next/server";
import { getAdminSession, hasPermission } from "@/lib/auth";
import { getDb, type OwnerRecord } from "@/lib/db";
import { ownerSchema } from "@/lib/validation";

export async function GET() {
  const session = await getAdminSession();
  const isAdmin = Boolean(session && hasPermission(session.role, "owners:manage"));
  const db = getDb();
  const rows = isAdmin
    ? (db.prepare("SELECT * FROM owners ORDER BY display_order ASC, id ASC").all() as unknown as OwnerRecord[])
    : (db
        .prepare("SELECT * FROM owners WHERE is_active = 1 ORDER BY display_order ASC, id ASC")
        .all() as unknown as OwnerRecord[]);

  return NextResponse.json({ owners: rows });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session || !hasPermission(session.role, "owners:manage")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = ownerSchema.safeParse(body);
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
      `INSERT INTO owners (full_name, designation, bio, photo_url, phone, email, whatsapp, display_order, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      d.fullName,
      d.designation,
      d.bio,
      d.photoUrl || "/images/owner-placeholder.svg",
      d.phone,
      d.email,
      d.whatsapp,
      d.displayOrder,
      d.isActive ? 1 : 0
    );

  const created = db
    .prepare("SELECT * FROM owners WHERE id = ?")
    .get(Number(res.lastInsertRowid)) as unknown as OwnerRecord;

  return NextResponse.json({ owner: created }, { status: 201 });
}

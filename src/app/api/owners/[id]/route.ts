import { NextResponse } from "next/server";
import { getAdminSession, hasPermission } from "@/lib/auth";
import { getDb, type OwnerRecord } from "@/lib/db";
import { ownerSchema } from "@/lib/validation";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session || !hasPermission(session.role, "owners:manage")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return NextResponse.json({ error: "Invalid owner ID" }, { status: 400 });
  }

  const body = await request.json();
  const parsed = ownerSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const db = getDb();
  const existing = db
    .prepare("SELECT * FROM owners WHERE id = ?")
    .get(numId) as unknown as OwnerRecord | undefined;
  if (!existing) {
    return NextResponse.json({ error: "Owner profile not found" }, { status: 404 });
  }

  const d = parsed.data;
  db.prepare(
    `UPDATE owners
     SET full_name = ?, designation = ?, bio = ?, photo_url = ?, phone = ?, email = ?, whatsapp = ?, display_order = ?, is_active = ?, updated_at = datetime('now')
     WHERE id = ?`
  ).run(
    d.fullName ?? existing.full_name,
    d.designation ?? existing.designation,
    d.bio ?? existing.bio,
    d.photoUrl ?? existing.photo_url,
    d.phone ?? existing.phone,
    d.email ?? existing.email,
    d.whatsapp ?? existing.whatsapp,
    d.displayOrder ?? existing.display_order,
    typeof d.isActive === "boolean" ? (d.isActive ? 1 : 0) : existing.is_active,
    numId
  );

  const updated = db.prepare("SELECT * FROM owners WHERE id = ?").get(numId) as unknown as OwnerRecord;
  return NextResponse.json({ owner: updated });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session || !hasPermission(session.role, "owners:manage")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return NextResponse.json({ error: "Invalid owner ID" }, { status: 400 });
  }

  const db = getDb();
  const result = db.prepare("DELETE FROM owners WHERE id = ?").run(numId);
  if (result.changes === 0) {
    return NextResponse.json({ error: "Owner profile not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}

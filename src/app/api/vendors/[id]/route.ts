import { NextResponse } from "next/server";
import { getAdminSession, hasPermission } from "@/lib/auth";
import { getDb, type VendorRecord } from "@/lib/db";
import { vendorAdminUpdateSchema } from "@/lib/validation";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session || !hasPermission(session.role, "vendors:manage")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return NextResponse.json({ error: "Invalid vendor ID" }, { status: 400 });
  }

  const body = await request.json();
  const parsed = vendorAdminUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid update payload" }, { status: 400 });
  }

  const db = getDb();
  const existing = db
    .prepare("SELECT * FROM vendors WHERE id = ?")
    .get(numId) as unknown as VendorRecord | undefined;

  if (!existing) {
    return NextResponse.json({ error: "Vendor not found" }, { status: 404 });
  }

  const nextStatus = parsed.data.status ?? existing.status;
  const nextFeatured =
    typeof parsed.data.featured === "boolean" ? (parsed.data.featured ? 1 : 0) : existing.featured;
  const nextNotes = parsed.data.adminNotes ?? existing.admin_notes;

  db.prepare(
    "UPDATE vendors SET status = ?, featured = ?, admin_notes = ?, updated_at = datetime('now') WHERE id = ?"
  ).run(nextStatus, nextFeatured, nextNotes, numId);

  const updated = db
    .prepare("SELECT * FROM vendors WHERE id = ?")
    .get(numId) as unknown as VendorRecord;

  return NextResponse.json({ vendor: updated });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session || !hasPermission(session.role, "vendors:manage")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return NextResponse.json({ error: "Invalid vendor ID" }, { status: 400 });
  }

  const db = getDb();
  const result = db.prepare("DELETE FROM vendors WHERE id = ?").run(numId);
  if (result.changes === 0) {
    return NextResponse.json({ error: "Vendor not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}

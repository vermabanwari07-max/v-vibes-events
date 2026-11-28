import { NextResponse } from "next/server";
import { getAdminSession, hasPermission } from "@/lib/auth";
import { getDb, type EnquiryRecord } from "@/lib/db";
import { enquiryUpdateSchema } from "@/lib/validation";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session || !hasPermission(session.role, "enquiries:manage")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return NextResponse.json({ error: "Invalid enquiry ID" }, { status: 400 });
  }

  const body = await request.json();
  const parsed = enquiryUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid update payload" }, { status: 400 });
  }

  const db = getDb();
  const existing = db
    .prepare("SELECT * FROM enquiries WHERE id = ?")
    .get(numId) as unknown as EnquiryRecord | undefined;

  if (!existing) {
    return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
  }

  const nextStatus = parsed.data.status ?? existing.status;
  const nextNotes = parsed.data.adminNotes ?? existing.admin_notes;

  db.prepare(
    "UPDATE enquiries SET status = ?, admin_notes = ?, updated_at = datetime('now') WHERE id = ?"
  ).run(nextStatus, nextNotes, numId);

  const updated = db
    .prepare("SELECT * FROM enquiries WHERE id = ?")
    .get(numId) as unknown as EnquiryRecord;

  return NextResponse.json({ enquiry: updated });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session || !hasPermission(session.role, "enquiries:manage")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return NextResponse.json({ error: "Invalid enquiry ID" }, { status: 400 });
  }

  const db = getDb();
  const result = db.prepare("DELETE FROM enquiries WHERE id = ?").run(numId);
  if (result.changes === 0) {
    return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}

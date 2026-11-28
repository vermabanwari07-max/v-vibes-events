import { NextResponse } from "next/server";
import { getAdminSession, hasPermission } from "@/lib/auth";
import { getDb } from "@/lib/db";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session || !hasPermission(session.role, "testimonials:manage")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  const body = (await request.json()) as { isPublished?: boolean };
  const db = getDb();
  if (typeof body.isPublished === "boolean") {
    db.prepare("UPDATE testimonials SET is_published = ? WHERE id = ?").run(
      body.isPublished ? 1 : 0,
      numId
    );
  }
  const row = db.prepare("SELECT * FROM testimonials WHERE id = ?").get(numId);
  if (!row) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ testimonial: row });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session || !hasPermission(session.role, "testimonials:manage")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  const db = getDb();
  const res = db.prepare("DELETE FROM testimonials WHERE id = ?").run(numId);
  if (res.changes === 0) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ success: true });
}

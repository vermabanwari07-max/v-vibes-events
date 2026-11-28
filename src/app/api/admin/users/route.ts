import { NextResponse } from "next/server";
import { getAdminSession, hashPassword, hasPermission } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { adminUserCreateSchema } from "@/lib/validation";

export async function GET() {
  const session = await getAdminSession();
  if (!session || !hasPermission(session.role, "users:manage")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = getDb();
  const users = db
    .prepare("SELECT id, email, name, role, created_at FROM admin_users ORDER BY id ASC")
    .all();

  return NextResponse.json({ users });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session || !hasPermission(session.role, "users:manage")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = adminUserCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const db = getDb();
  const email = parsed.data.email.toLowerCase();
  const existing = db.prepare("SELECT id FROM admin_users WHERE lower(email) = ?").get(email);
  if (existing) {
    return NextResponse.json({ error: "An admin user with this email already exists." }, { status: 409 });
  }

  const res = db
    .prepare("INSERT INTO admin_users (email, name, role, password_hash) VALUES (?, ?, ?, ?)")
    .run(email, parsed.data.name, parsed.data.role, hashPassword(parsed.data.password));

  const created = db
    .prepare("SELECT id, email, name, role, created_at FROM admin_users WHERE id = ?")
    .get(Number(res.lastInsertRowid));

  return NextResponse.json({ user: created }, { status: 201 });
}

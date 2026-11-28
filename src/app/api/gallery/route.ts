import { NextResponse } from "next/server";
import { getAdminSession, hasPermission } from "@/lib/auth";
import { getDb, type GalleryItemRecord } from "@/lib/db";
import { galleryItemSchema } from "@/lib/validation";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category")?.trim();
  const featuredOnly = searchParams.get("featured") === "true";

  const db = getDb();
  const clauses: string[] = [];
  const params: string[] = [];

  if (category && category !== "All") {
    clauses.push("category = ?");
    params.push(category);
  }
  if (featuredOnly) {
    clauses.push("featured = 1");
  }

  const where = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";
  const items = db
    .prepare(`SELECT * FROM gallery_items ${where} ORDER BY featured DESC, id DESC`)
    .all(...params) as unknown as GalleryItemRecord[];

  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session || !hasPermission(session.role, "gallery:manage")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = galleryItemSchema.safeParse(body);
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
      `INSERT INTO gallery_items (title, category, media_type, media_url, thumbnail_url, caption, event_location, featured)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      d.title,
      d.category,
      d.mediaType,
      d.mediaUrl,
      d.thumbnailUrl || (d.mediaType === "image" ? d.mediaUrl : "/images/event-wedding.jpg"),
      d.caption,
      d.eventLocation,
      d.featured ? 1 : 0
    );

  const created = db
    .prepare("SELECT * FROM gallery_items WHERE id = ?")
    .get(Number(res.lastInsertRowid)) as unknown as GalleryItemRecord;

  return NextResponse.json({ item: created }, { status: 201 });
}

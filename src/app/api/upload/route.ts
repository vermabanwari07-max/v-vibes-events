import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getAdminSession, hasPermission } from "@/lib/auth";

const ALLOWED_PORTFOLIO_TYPES = new Map<string, string>([
  ["application/pdf", ".pdf"],
  ["image/jpeg", ".jpg"],
  ["image/png", ".png"],
  ["image/webp", ".webp"],
]);

const ALLOWED_GALLERY_TYPES = new Map<string, string>([
  ["image/jpeg", ".jpg"],
  ["image/png", ".png"],
  ["image/webp", ".webp"],
  ["image/avif", ".avif"],
  ["video/mp4", ".mp4"],
  ["video/webm", ".webm"],
]);

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const scope = String(formData.get("scope") || "portfolio");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    if (scope === "gallery" || scope === "owner") {
      const session = await getAdminSession();
      const neededPerm = scope === "owner" ? "owners:manage" : "gallery:manage";
      if (!session || !hasPermission(session.role, neededPerm)) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      const ext = ALLOWED_GALLERY_TYPES.get(file.type);
      if (!ext) {
        return NextResponse.json(
          { error: "Unsupported file format. Allowed: JPG, PNG, WEBP, AVIF, MP4, WEBM." },
          { status: 400 }
        );
      }
      if (file.size > 25 * 1024 * 1024) {
        return NextResponse.json({ error: "File size must be 25MB or less." }, { status: 400 });
      }
      return await saveUploadedFile(file, scope, ext);
    }

    if (scope === "portfolio") {
      const ext = ALLOWED_PORTFOLIO_TYPES.get(file.type);
      if (!ext) {
        return NextResponse.json(
          { error: "Portfolio must be PDF, JPG, PNG, or WEBP." },
          { status: 400 }
        );
      }
      if (file.size > 8 * 1024 * 1024) {
        return NextResponse.json({ error: "Portfolio file must be 8MB or less." }, { status: 400 });
      }
      return await saveUploadedFile(file, "portfolio", ext);
    }

    return NextResponse.json({ error: "Invalid upload scope" }, { status: 400 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Upload failed" },
      { status: 500 }
    );
  }
}

async function saveUploadedFile(file: File, folder: string, ext: string) {
  const uploadDir = path.join(process.cwd(), "public", "uploads", folder);
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
  const filename = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}${ext}`;
  const targetPath = path.join(uploadDir, filename);
  const buffer = Buffer.from(await file.arrayBuffer());
  fs.writeFileSync(targetPath, buffer);
  return NextResponse.json({ url: `/uploads/${folder}/${filename}` }, { status: 201 });
}

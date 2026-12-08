import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, verifySameOrigin } from "@/lib/auth/session";
import { mutateCmsStore } from "@/lib/cms/store";

export const runtime = "nodejs";

const MAX_BYTES = 2 * 1024 * 1024; // 2 MB
const ALLOWED_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
};

function hasValidMagicBytes(buf: Buffer, mime: string): boolean {
  if (buf.length < 12) return false;
  if (mime === "image/png") {
    return buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  }
  if (mime === "image/jpeg") {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (mime === "image/webp") {
    return (
      buf.subarray(0, 4).toString("ascii") === "RIFF" &&
      buf.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }
  return false;
}

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ ok: false, error: "Invalid request origin." }, { status: 403 });
  }
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const form = await req.formData();
  const file = form.get("file");
  const alt = String(form.get("alt") || "").trim();

  if (!(file instanceof File)) {
    return NextResponse.json({ ok: false, error: "No image file provided." }, { status: 400 });
  }

  const ext = ALLOWED_TYPES[file.type];
  if (!ext) {
    return NextResponse.json(
      { ok: false, error: "Only PNG, JPEG, and WebP images are permitted." },
      { status: 415 }
    );
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Image exceeds the 2 MB upload limit." },
      { status: 413 }
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  if (!hasValidMagicBytes(buffer, file.type)) {
    return NextResponse.json(
      { ok: false, error: "File contents do not match its declared image type." },
      { status: 400 }
    );
  }

  const safeFilename = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
  const uploadDir = path.join(process.cwd(), "public", "uploads");

  try {
    fs.mkdirSync(uploadDir, { recursive: true });
    fs.writeFileSync(path.join(uploadDir, safeFilename), buffer);
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Filesystem is read-only in this deployment. Configure external object storage or upload locally.",
      },
      { status: 500 }
    );
  }

  const url = `/uploads/${safeFilename}`;
  const store = mutateCmsStore(
    (draft) => {
      draft.media.unshift({
        id: `med-${crypto.randomUUID().slice(0, 8)}`,
        filename: safeFilename,
        url,
        alt: alt || file.name,
        mimeType: file.type,
        sizeBytes: file.size,
        uploadedAt: new Date().toISOString(),
      });
    },
    {
      actorEmail: session.email,
      actorRole: session.role,
      action: "media.upload",
      target: url,
      detail: `Uploaded ${safeFilename} (${file.size} bytes).`,
    }
  );

  return NextResponse.json({ ok: true, url, data: store });
}

export async function DELETE(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ ok: false, error: "Invalid request origin." }, { status: 403 });
  }
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const id = req.nextUrl.searchParams.get("id") || "";
  const store = mutateCmsStore(
    (draft) => {
      const target = draft.media.find((m) => m.id === id);
      if (target) {
        const filePath = path.join(process.cwd(), "public", "uploads", path.basename(target.filename));
        if (fs.existsSync(filePath)) {
          try {
            fs.unlinkSync(filePath);
          } catch {
            // ignore
          }
        }
      }
      draft.media = draft.media.filter((m) => m.id !== id);
    },
    {
      actorEmail: session.email,
      actorRole: session.role,
      action: "media.delete",
      target: id,
      detail: `Deleted media item ${id}.`,
    }
  );

  return NextResponse.json({ ok: true, data: store });
}

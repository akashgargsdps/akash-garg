import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { saveMediaFile } from "@/lib/cms-store";

const IMAGE_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/avif": "avif",
};

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_PDF_BYTES = 10 * 1024 * 1024;

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json(
      { error: "Expected multipart/form-data upload." },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  const kind = String(formData.get("kind") || "image");
  const prefix = String(formData.get("prefix") || kind);

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Missing file field." }, { status: 400 });
  }

  if (kind === "resume") {
    if (file.type !== "application/pdf") {
      return NextResponse.json(
        { error: "Resume must be a PDF file." },
        { status: 400 }
      );
    }
    if (file.size > MAX_PDF_BYTES) {
      return NextResponse.json(
        { error: "Resume PDF must be under 10 MB." },
        { status: 400 }
      );
    }
    const buf = Buffer.from(await file.arrayBuffer());
    const stored = await saveMediaFile({
      buffer: buf,
      contentType: "application/pdf",
      extension: "pdf",
      prefix: "resume",
    });
    return NextResponse.json(stored);
  }

  const ext = IMAGE_TYPES[file.type];
  if (!ext) {
    return NextResponse.json(
      { error: "Unsupported image format. Use PNG, JPG, WebP, or AVIF." },
      { status: 400 }
    );
  }

  if (file.size > MAX_IMAGE_BYTES) {
    return NextResponse.json(
      { error: "Image must be under 5 MB." },
      { status: 400 }
    );
  }

  const buf = Buffer.from(await file.arrayBuffer());
  const stored = await saveMediaFile({
    buffer: buf,
    contentType: file.type,
    extension: ext,
    prefix: prefix || "img",
  });

  return NextResponse.json(stored);
}

import { NextResponse } from "next/server";
import { getMediaFile } from "@/lib/cms-store";

export async function GET(
  _req: Request,
  context: { params: Promise<{ key: string }> }
) {
  const { key } = await context.params;
  const media = await getMediaFile(key);

  if (!media) {
    return new NextResponse("Not found", { status: 404 });
  }

  return new NextResponse(media.data, {
    status: 200,
    headers: {
      "Content-Type": media.contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

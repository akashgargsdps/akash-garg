import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/admin-auth";
import { getStorageMode, resetPortfolioData } from "@/lib/cms-store";

export async function POST() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const reset = await resetPortfolioData();
  revalidatePath("/", "layout");
  revalidatePath("/projects/[slug]", "page");
  revalidatePath("/sitemap.xml");

  return NextResponse.json({
    ...reset,
    storageMode: getStorageMode(),
  });
}

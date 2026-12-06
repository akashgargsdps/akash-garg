import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/admin-auth";
import {
  getPortfolioData,
  getStorageMode,
  savePortfolioData,
} from "@/lib/cms-store";
import type { ProfileData } from "@/data/profile";
import type { ProjectItem } from "@/data/projects";

export async function GET() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const data = await getPortfolioData({ strong: true });
  return NextResponse.json({
    ...data,
    storageMode: getStorageMode(),
  });
}

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { profile?: ProfileData; projects?: ProjectItem[] };
  try {
    body = (await req.json()) as {
      profile?: ProfileData;
      projects?: ProjectItem[];
    };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.profile || !Array.isArray(body.projects)) {
    return NextResponse.json(
      { error: "Both profile object and projects array are required." },
      { status: 400 }
    );
  }

  const saved = await savePortfolioData({
    profile: body.profile,
    projects: body.projects,
  });

  revalidatePath("/", "layout");
  revalidatePath("/projects/[slug]", "page");
  revalidatePath("/sitemap.xml");

  return NextResponse.json({
    ...saved,
    storageMode: getStorageMode(),
  });
}

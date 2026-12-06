import { NextResponse } from "next/server";
import { getAdminSession, getExpectedAdminEmail } from "@/lib/admin-auth";

export async function GET() {
  const session = await getAdminSession();
  return NextResponse.json({
    ...session,
    expectedEmailHint: session.configured ? getExpectedAdminEmail() : undefined,
  });
}

import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  isAdminAuthConfigured,
  verifyAdminCredentials,
} from "@/lib/admin-auth";

const failedAttempts = new Map<string, { count: number; resetAt: number }>();

function getClientKey(req: Request): string {
  return (
    req.headers.get("x-nf-client-connection-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "local"
  );
}

export async function POST(req: Request) {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      {
        error:
          "Admin login is not configured yet. Set ADMIN_PASSWORD (and optionally ADMIN_EMAIL / ADMIN_SESSION_SECRET) in your environment variables.",
      },
      { status: 503 }
    );
  }

  const clientKey = getClientKey(req);
  const now = Date.now();
  const record = failedAttempts.get(clientKey);
  if (record && record.resetAt > now && record.count >= 8) {
    return NextResponse.json(
      { error: "Too many failed login attempts. Please wait a few minutes." },
      { status: 429 }
    );
  }

  let body: { email?: string; password?: string };
  try {
    body = (await req.json()) as { email?: string; password?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const email = body.email ?? "";
  const password = body.password ?? "";

  if (!verifyAdminCredentials(email, password)) {
    const nextCount = record && record.resetAt > now ? record.count + 1 : 1;
    failedAttempts.set(clientKey, {
      count: nextCount,
      resetAt: now + 10 * 60 * 1000,
    });
    return NextResponse.json(
      { error: "Invalid email or password." },
      { status: 401 }
    );
  }

  failedAttempts.delete(clientKey);
  const token = createSessionToken(email);

  const res = NextResponse.json({
    authenticated: true,
    email: email.trim().toLowerCase(),
  });

  res.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
  });

  return res;
}

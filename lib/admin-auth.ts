import crypto from "node:crypto";
import { cookies } from "next/headers";
import { profile as defaultProfile } from "@/data/profile";

export const ADMIN_COOKIE_NAME = "ag_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function sha256(value: string): Buffer {
  return crypto.createHash("sha256").update(value, "utf8").digest();
}

function getSigningKey(): string | null {
  const explicit = process.env.ADMIN_SESSION_SECRET?.trim();
  if (explicit) return explicit;
  const pwd = process.env.ADMIN_PASSWORD?.trim();
  if (!pwd) return null;
  return crypto.createHmac("sha256", "ag-portfolio-session-kdf").update(pwd).digest("hex");
}

export function isAdminAuthConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD?.trim());
}

export function getExpectedAdminEmail(): string {
  return (
    process.env.ADMIN_EMAIL?.trim() || defaultProfile.contact.email
  ).toLowerCase();
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const configuredPassword = process.env.ADMIN_PASSWORD?.trim();
  if (!configuredPassword) return false;

  const expectedEmail = getExpectedAdminEmail();
  const normalizedEmail = email.trim().toLowerCase();

  const emailMatch = crypto.timingSafeEqual(
    sha256(normalizedEmail),
    sha256(expectedEmail)
  );
  const passwordMatch = crypto.timingSafeEqual(
    sha256(password),
    sha256(configuredPassword)
  );

  return emailMatch && passwordMatch;
}

export function createSessionToken(email: string): string {
  const key = getSigningKey();
  if (!key) {
    throw new Error("Admin session signing key is not configured.");
  }

  const payload = Buffer.from(
    JSON.stringify({
      email: email.trim().toLowerCase(),
      exp: Date.now() + SESSION_TTL_MS,
    }),
    "utf8"
  ).toString("base64url");

  const sig = crypto
    .createHmac("sha256", key)
    .update(payload)
    .digest("base64url");

  return `${payload}.${sig}`;
}

export function verifySessionToken(
  token: string | undefined
): { email: string; exp: number } | null {
  if (!token) return null;
  const key = getSigningKey();
  if (!key) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, providedSig] = parts;

  const expectedSig = crypto
    .createHmac("sha256", key)
    .update(payload)
    .digest("base64url");

  const providedBuf = Buffer.from(providedSig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (
    providedBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(providedBuf, expectedBuf)
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as { email?: string; exp?: number };
    if (!parsed.email || !parsed.exp || parsed.exp < Date.now()) {
      return null;
    }
    return { email: parsed.email, exp: parsed.exp };
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<{
  authenticated: boolean;
  configured: boolean;
  email?: string;
}> {
  const configured = isAdminAuthConfigured();
  if (!configured) {
    return { authenticated: false, configured: false };
  }
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  const session = verifySessionToken(token);
  if (!session) {
    return { authenticated: false, configured: true };
  }
  return { authenticated: true, configured: true, email: session.email };
}

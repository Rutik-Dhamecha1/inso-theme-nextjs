import crypto from "crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE_NAME = "inso_admin_session";

export interface AdminSession {
  username: string;
  userrole: "admin" | "salesadmin";
  exp: number;
}

function getSecret(): string {
  return (
    process.env.SESSION_SECRET || "inso-theme-nextjs-super-secret-session-key"
  );
}

export function md5Hash(text: string): string {
  return crypto.createHash("md5").update(text).digest("hex");
}

export function signSession(payload: Omit<AdminSession, "exp">): string {
  const fullPayload: AdminSession = {
    ...payload,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  };
  const encoded = Buffer.from(JSON.stringify(fullPayload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySession(token: string | undefined): AdminSession | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", getSecret())
    .update(encoded)
    .digest("base64url");
  if (sig.length !== expectedSig.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))) {
    return null;
  }
  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as AdminSession;
    if (parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySession(token);
}


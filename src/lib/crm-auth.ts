import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const CRM_SESSION_COOKIE = "srii_crm_session";

function sign(payload: string) {
  const secret = process.env.CRM_SESSION_SECRET || "";
  return createHmac("sha256", secret).update(payload).digest("hex");
}

export function createCrmSession(email: string) {
  const payload = Buffer.from(JSON.stringify({
    email: email.trim().toLowerCase(),
    role: "admin",
    exp: Date.now() + 12 * 60 * 60 * 1000,
  })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function verifyCrmCredentials(email: string, password: string) {
  const configuredEmail = process.env.CRM_ADMIN_EMAIL || "";
  const configuredPassword = process.env.CRM_ADMIN_PASSWORD || "";
  if (!configuredEmail || !configuredPassword || !process.env.CRM_SESSION_SECRET) return false;
  const emailBuffer = Buffer.from(email.trim().toLowerCase());
  const configuredEmailBuffer = Buffer.from(configuredEmail.trim().toLowerCase());
  const emailMatches = emailBuffer.length === configuredEmailBuffer.length &&
    timingSafeEqual(emailBuffer, configuredEmailBuffer);
  const passwordBuffer = Buffer.from(password);
  const configuredPasswordBuffer = Buffer.from(configuredPassword);
  const passwordMatches = passwordBuffer.length === configuredPasswordBuffer.length &&
    timingSafeEqual(passwordBuffer, configuredPasswordBuffer);
  return emailMatches && passwordMatches;
}

export async function getCrmSession() {
  if (!process.env.CRM_SESSION_SECRET) return null;
  const cookieStore = await cookies();
  const token = cookieStore.get(CRM_SESSION_COOKIE)?.value;
  if (!token) return null;
  const separator = token.lastIndexOf(".");
  if (separator < 1) return null;
  const payload = token.slice(0, separator);
  const signature = token.slice(separator + 1);
  const expected = sign(payload);
  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (signatureBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(signatureBuffer, expectedBuffer)) return null;
  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      email?: string;
      role?: string;
      exp?: number;
    };
    if (!session.email || session.role !== "admin" || !session.exp || session.exp < Date.now()) return null;
    return session;
  } catch {
    return null;
  }
}

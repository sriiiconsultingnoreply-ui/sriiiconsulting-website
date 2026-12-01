import { NextResponse } from "next/server";
import { createCrmSession, CRM_SESSION_COOKIE, verifyCrmCredentials } from "@/lib/crm-auth";

export async function POST(request: Request) {
  let body: { email?: unknown; password?: unknown };
  try {
    body = await request.json() as { email?: unknown; password?: unknown };
  } catch {
    return NextResponse.json({ error: "Please enter valid sign-in details." }, { status: 400 });
  }
  const email = typeof body.email === "string" ? body.email : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!verifyCrmCredentials(email, password)) {
    return NextResponse.json({ error: "The email or password is not valid." }, { status: 401 });
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.set(CRM_SESSION_COOKIE, createCrmSession(email), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 12 * 60 * 60,
    path: "/",
  });
  return response;
}

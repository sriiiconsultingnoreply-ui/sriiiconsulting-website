import { NextResponse } from "next/server";
import { CRM_SESSION_COOKIE } from "@/lib/crm-auth";

export async function POST() {
  const response = NextResponse.redirect(new URL("/crm/login", process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"));
  response.cookies.set(CRM_SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 0,
    path: "/",
  });
  return response;
}

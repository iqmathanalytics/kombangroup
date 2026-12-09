import { NextResponse } from "next/server";
import { clearAdminSessionCookieHeader } from "@/lib/admin-auth";

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.headers.set("Set-Cookie", clearAdminSessionCookieHeader());
  return response;
}

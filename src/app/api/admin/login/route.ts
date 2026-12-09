import { NextResponse } from "next/server";
import {
  adminSessionCookieHeader,
  createAdminSessionToken,
  isAdminConfigured,
  verifyAdminPassword,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { ok: false, error: "Admin is not configured." },
      { status: 503 },
    );
  }

  try {
    const body = (await request.json()) as { password?: string };
    const password = body.password ?? "";
    if (!verifyAdminPassword(password)) {
      return NextResponse.json(
        { ok: false, error: "Invalid password." },
        { status: 401 },
      );
    }

    const token = createAdminSessionToken();
    if (!token) {
      return NextResponse.json(
        { ok: false, error: "Could not create session." },
        { status: 500 },
      );
    }

    const response = NextResponse.json({ ok: true });
    response.headers.set("Set-Cookie", adminSessionCookieHeader(token));
    return response;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
}

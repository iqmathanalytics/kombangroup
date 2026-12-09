import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import {
  getCoursePricingList,
  saveCoursePricingList,
  validateCoursePricing,
} from "@/lib/pricing-store";

export async function GET(request: Request) {
  const auth = requireAdmin(request);
  if (!auth.ok) return auth.response;

  try {
    const courses = await getCoursePricingList();
    return NextResponse.json({ ok: true, courses });
  } catch (error) {
    console.error("[admin/pricing/courses] read failed", error);
    return NextResponse.json(
      { ok: false, error: "Failed to load course prices." },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  const auth = requireAdmin(request);
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as { courses?: unknown };
    const parsed = validateCoursePricing(body.courses);
    if (!parsed.ok) {
      return NextResponse.json(
        { ok: false, error: parsed.error },
        { status: 400 },
      );
    }

    await saveCoursePricingList(parsed.courses);
    return NextResponse.json({ ok: true, courses: parsed.courses });
  } catch (error) {
    console.error("[admin/pricing/courses] save failed", error);
    return NextResponse.json(
      { ok: false, error: "Failed to save course prices." },
      { status: 500 },
    );
  }
}

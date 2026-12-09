import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import {
  getPricingRegions,
  savePricingRegions,
  validateRegions,
} from "@/lib/pricing-store";

export async function GET(request: Request) {
  const auth = requireAdmin(request);
  if (!auth.ok) return auth.response;

  try {
    const regions = await getPricingRegions();
    return NextResponse.json({ ok: true, regions });
  } catch (error) {
    console.error("[admin/pricing/regions] read failed", error);
    return NextResponse.json(
      { ok: false, error: "Failed to load regions." },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  const auth = requireAdmin(request);
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as { regions?: unknown };
    const parsed = validateRegions(body.regions);
    if (!parsed.ok) {
      return NextResponse.json(
        { ok: false, error: parsed.error },
        { status: 400 },
      );
    }

    await savePricingRegions(parsed.regions);
    return NextResponse.json({ ok: true, regions: parsed.regions });
  } catch (error) {
    console.error("[admin/pricing/regions] save failed", error);
    return NextResponse.json(
      { ok: false, error: "Failed to save regions." },
      { status: 500 },
    );
  }
}

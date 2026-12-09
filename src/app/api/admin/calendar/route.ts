import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { getBatches, saveBatches, validateBatches } from "@/lib/calendar-store";

export async function GET(request: Request) {
  const auth = requireAdmin(request);
  if (!auth.ok) return auth.response;

  try {
    const batches = await getBatches();
    return NextResponse.json({ ok: true, batches });
  } catch (error) {
    console.error("[admin/calendar] read failed", error);
    return NextResponse.json({ ok: false, error: "Failed to load calendar." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const auth = requireAdmin(request);
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as { batches?: unknown };
    const parsed = validateBatches(body.batches);
    if (!parsed.ok) {
      return NextResponse.json({ ok: false, error: parsed.error }, { status: 400 });
    }

    await saveBatches(parsed.batches);
    return NextResponse.json({ ok: true, batches: parsed.batches });
  } catch (error) {
    console.error("[admin/calendar] save failed", error);
    return NextResponse.json({ ok: false, error: "Failed to save calendar." }, { status: 500 });
  }
}

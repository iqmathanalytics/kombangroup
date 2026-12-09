import { NextResponse } from "next/server";
import { getBatches } from "@/lib/calendar-store";

export async function GET() {
  try {
    const batches = await getBatches();
    return NextResponse.json({ ok: true, batches });
  } catch (error) {
    console.error("[calendar] read failed", error);
    return NextResponse.json({ ok: false, error: "Failed to load calendar." }, { status: 500 });
  }
}

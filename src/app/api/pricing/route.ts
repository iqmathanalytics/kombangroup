import { NextResponse } from "next/server";
import {
  countryFromHeaders,
  resolveCoursePriceForCountry,
} from "@/lib/pricing-resolve";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const course = searchParams.get("course")?.trim();
    if (!course) {
      return NextResponse.json(
        { ok: false, error: "course query param is required." },
        { status: 400 },
      );
    }

    const country = countryFromHeaders(request.headers);
    const pricing = await Promise.race([
      resolveCoursePriceForCountry(course, country),
      new Promise<null>((resolve) => {
        setTimeout(() => resolve(null), 4000);
      }),
    ]);
    if (!pricing) {
      return NextResponse.json({ ok: true, pricing: null });
    }

    return NextResponse.json({ ok: true, pricing });
  } catch (error) {
    console.error("[pricing] resolve failed", error);
    return NextResponse.json(
      { ok: false, error: "Failed to resolve pricing." },
      { status: 500 },
    );
  }
}

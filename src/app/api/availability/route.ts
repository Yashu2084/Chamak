import { NextRequest, NextResponse } from "next/server";
import { getAvailabilityForDate } from "@/lib/db/bookings";
import {
  bookingDateSchema,
  getTodayIstDateString,
} from "@/lib/validation/booking";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const dateParam =
    request.nextUrl.searchParams.get("date") || getTodayIstDateString();

  const parsed = bookingDateSchema.safeParse(dateParam);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message || "Invalid booking date.",
      },
      { status: 400 }
    );
  }

  try {
    const slots = await getAvailabilityForDate(parsed.data);
    return NextResponse.json({
      date: parsed.data,
      slots,
    });
  } catch (error) {
    console.error("Failed to query slot availability:", error);
    return NextResponse.json(
      {
        error:
          "Unable to check slot availability right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}

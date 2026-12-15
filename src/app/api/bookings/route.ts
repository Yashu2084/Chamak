import { NextRequest, NextResponse } from "next/server";
import {
  SlotUnavailableError,
  createBookingRecord,
  findBookingByRef,
} from "@/lib/db/bookings";
import { bookingCreateSchema } from "@/lib/validation/booking";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = bookingCreateSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message ||
          "Please check your booking details.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const { booking, deduplicated } = await createBookingRecord(parsed.data);
    return NextResponse.json(
      {
        booking,
        deduplicated,
      },
      { status: deduplicated ? 200 : 201 }
    );
  } catch (error) {
    if (error instanceof SlotUnavailableError) {
      return NextResponse.json(
        {
          error: error.message,
          code: "SLOT_UNAVAILABLE",
        },
        { status: 409 }
      );
    }

    console.error("Booking creation error:", error);
    return NextResponse.json(
      {
        error:
          "We could not confirm your booking right now due to a server storage error. Please try again.",
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const ref = request.nextUrl.searchParams.get("ref")?.trim();
  if (!ref || !/^CHM-\d{6}-[A-F0-9]{6}$/i.test(ref)) {
    return NextResponse.json(
      { error: "Valid booking reference is required." },
      { status: 400 }
    );
  }

  try {
    const booking = await findBookingByRef(ref.toUpperCase());
    if (!booking) {
      return NextResponse.json(
        { error: "Booking reference not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ booking });
  } catch (error) {
    console.error("Booking lookup error:", error);
    return NextResponse.json(
      { error: "Unable to look up booking right now." },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { getStorageEngineName } from "@/lib/db/bookings";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    ok: true,
    storage: getStorageEngineName(),
    timestamp: new Date().toISOString(),
  });
}

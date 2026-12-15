import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { Pool } from "pg";
import {
  DOORSTEP_CONVENIENCE_FEE,
  calculatePackagePrice,
  getPackageById,
  getTimeSlotById,
  getVehicleCategory,
  TIME_SLOTS,
} from "@/data/pricing";
import {
  getCurrentIstHour,
  getTodayIstDateString,
  type ValidatedBookingInput,
} from "@/lib/validation/booking";
import type {
  BookingRecord,
  BookingStatus,
  PackageId,
  SlotAvailability,
  TimeSlotId,
  VehicleCategoryId,
} from "@/types/chamak";

export class SlotUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SlotUnavailableError";
  }
}

interface RawBookingRow {
  id: number | string;
  booking_ref: string;
  vehicle_category: string;
  vehicle_category_label: string;
  car_brand_model: string;
  package_id: string;
  package_name: string;
  package_price: number | string;
  additional_charges: number | string;
  final_amount: number | string;
  customer_name: string;
  mobile_number: string;
  email: string | null;
  service_address: string;
  society_name: string;
  landmark: string;
  booking_date: string | Date;
  time_slot: string;
  time_slot_label: string;
  status: string;
  created_at: string | Date;
}

function mapRowToBookingRecord(row: RawBookingRow): BookingRecord {
  const bookingDateStr =
    row.booking_date instanceof Date
      ? row.booking_date.toISOString().slice(0, 10)
      : String(row.booking_date).slice(0, 10);

  const createdAtStr =
    row.created_at instanceof Date
      ? row.created_at.toISOString()
      : String(row.created_at);

  return {
    id: Number(row.id),
    bookingRef: row.booking_ref,
    vehicleCategory: row.vehicle_category as VehicleCategoryId,
    vehicleCategoryLabel: row.vehicle_category_label,
    carBrandModel: row.car_brand_model,
    packageId: row.package_id as PackageId,
    packageName: row.package_name,
    packagePrice: Number(row.package_price),
    additionalCharges: Number(row.additional_charges),
    finalAmount: Number(row.final_amount),
    customerName: row.customer_name,
    mobileNumber: row.mobile_number,
    email: row.email,
    serviceAddress: row.service_address,
    societyName: row.society_name,
    landmark: row.landmark,
    bookingDate: bookingDateStr,
    timeSlot: row.time_slot as TimeSlotId,
    timeSlotLabel: row.time_slot_label,
    status: row.status as BookingStatus,
    createdAt: createdAtStr,
  };
}

function generateBookingRef(bookingDate: string): string {
  const datePart = bookingDate.replace(/-/g, "").slice(2);
  const randPart = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `CHM-${datePart}-${randPart}`;
}

function buildAvailabilityList(
  dateStr: string,
  countsBySlot: Map<TimeSlotId, number>
): SlotAvailability[] {
  const todayIst = getTodayIstDateString();
  const currentHourIst = getCurrentIstHour();

  return TIME_SLOTS.map((slot) => {
    const bookedCount = countsBySlot.get(slot.id) ?? 0;
    const remaining = Math.max(0, slot.maxCapacity - bookedCount);
    const isPastToday =
      dateStr === todayIst && currentHourIst >= slot.startHourIst;

    let available = remaining > 0 && !isPastToday;
    let reason: string | undefined;
    if (isPastToday) {
      available = false;
      reason = "Slot cut-off passed for today";
    } else if (remaining === 0) {
      available = false;
      reason = "Fully booked";
    }

    return {
      slotId: slot.id,
      label: slot.label,
      periodLabel: slot.periodLabel,
      bookedCount,
      maxCapacity: slot.maxCapacity,
      remaining,
      available,
      reason,
    };
  });
}

function computeBookingPricing(input: ValidatedBookingInput) {
  const category = getVehicleCategory(input.vehicleCategory);
  const pkg = getPackageById(input.packageId);
  const slot = getTimeSlotById(input.timeSlot);
  const packagePrice = calculatePackagePrice(pkg.basePrice, category.id);
  const additionalCharges = DOORSTEP_CONVENIENCE_FEE;
  const finalAmount = packagePrice + additionalCharges;
  return { category, pkg, slot, packagePrice, additionalCharges, finalAmount };
}

// ============================================================================
// PostgreSQL Backend (primary when DATABASE_URL is configured)
// ============================================================================
let pgPool: Pool | null = null;
let pgSchemaInitialized = false;

function getPgPool(): Pool {
  if (!pgPool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error("DATABASE_URL is not configured.");
    }
    pgPool = new Pool({
      connectionString,
      max: 10,
      idleTimeoutMillis: 30_000,
    });
  }
  return pgPool;
}

async function ensurePgSchema(pool: Pool): Promise<void> {
  if (pgSchemaInitialized) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS bookings (
      id SERIAL PRIMARY KEY,
      booking_ref VARCHAR(32) NOT NULL UNIQUE,
      vehicle_category VARCHAR(32) NOT NULL,
      vehicle_category_label VARCHAR(64) NOT NULL,
      car_brand_model VARCHAR(100) NOT NULL,
      package_id VARCHAR(32) NOT NULL,
      package_name VARCHAR(100) NOT NULL,
      package_price INTEGER NOT NULL CHECK (package_price > 0),
      additional_charges INTEGER NOT NULL DEFAULT 0 CHECK (additional_charges >= 0),
      final_amount INTEGER NOT NULL CHECK (final_amount > 0),
      customer_name VARCHAR(100) NOT NULL,
      mobile_number VARCHAR(20) NOT NULL,
      email VARCHAR(160),
      service_address VARCHAR(240) NOT NULL,
      society_name VARCHAR(140) NOT NULL,
      landmark VARCHAR(140) NOT NULL,
      booking_date DATE NOT NULL,
      time_slot VARCHAR(32) NOT NULL,
      time_slot_label VARCHAR(48) NOT NULL,
      status VARCHAR(24) NOT NULL DEFAULT 'confirmed',
      idempotency_key VARCHAR(100) NOT NULL UNIQUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_bookings_date_slot_status
      ON bookings (booking_date, time_slot, status);
  `);
  pgSchemaInitialized = true;
}

async function getPgAvailability(dateStr: string): Promise<SlotAvailability[]> {
  const pool = getPgPool();
  await ensurePgSchema(pool);
  const res = await pool.query<{ time_slot: string; count: string }>(
    `SELECT time_slot, COUNT(*)::text AS count
     FROM bookings
     WHERE booking_date = $1::date AND status <> 'cancelled'
     GROUP BY time_slot`,
    [dateStr]
  );

  const counts = new Map<TimeSlotId, number>();
  for (const row of res.rows) {
    counts.set(row.time_slot as TimeSlotId, Number.parseInt(row.count, 10));
  }
  return buildAvailabilityList(dateStr, counts);
}

async function createPgBooking(
  input: ValidatedBookingInput
): Promise<{ booking: BookingRecord; deduplicated: boolean }> {
  const pool = getPgPool();
  await ensurePgSchema(pool);

  const existing = await pool.query<RawBookingRow>(
    `SELECT * FROM bookings WHERE idempotency_key = $1 LIMIT 1`,
    [input.idempotencyKey]
  );
  if (existing.rows[0]) {
    return {
      booking: mapRowToBookingRecord(existing.rows[0]),
      deduplicated: true,
    };
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const countRes = await client.query<{ count: string }>(
      `SELECT COUNT(*)::text AS count
       FROM bookings
       WHERE booking_date = $1::date AND time_slot = $2 AND status <> 'cancelled'`,
      [input.bookingDate, input.timeSlot]
    );

    const slotConfig = getTimeSlotById(input.timeSlot);
    const bookedCount = Number.parseInt(countRes.rows[0]?.count ?? "0", 10);
    const todayIst = getTodayIstDateString();
    const currentHourIst = getCurrentIstHour();

    if (
      input.bookingDate === todayIst &&
      currentHourIst >= slotConfig.startHourIst
    ) {
      throw new SlotUnavailableError(
        `The ${slotConfig.label} slot has already passed for today. Please choose a later slot or future date.`
      );
    }

    if (bookedCount >= slotConfig.maxCapacity) {
      throw new SlotUnavailableError(
        `The ${slotConfig.label} slot on ${input.bookingDate} is now full. Please select another slot.`
      );
    }

    const { category, pkg, slot, packagePrice, additionalCharges, finalAmount } =
      computeBookingPricing(input);
    const bookingRef = generateBookingRef(input.bookingDate);

    const insertRes = await client.query<RawBookingRow>(
      `INSERT INTO bookings (
        booking_ref, vehicle_category, vehicle_category_label, car_brand_model,
        package_id, package_name, package_price, additional_charges, final_amount,
        customer_name, mobile_number, email, service_address, society_name,
        landmark, booking_date, time_slot, time_slot_label, status, idempotency_key
      ) VALUES (
        $1, $2, $3, $4,
        $5, $6, $7, $8, $9,
        $10, $11, $12, $13, $14,
        $15, $16::date, $17, $18, 'confirmed', $19
      )
      RETURNING *`,
      [
        bookingRef,
        category.id,
        category.name,
        input.carBrandModel,
        pkg.id,
        pkg.name,
        packagePrice,
        additionalCharges,
        finalAmount,
        input.customerName,
        input.mobileNumber,
        input.email || null,
        input.serviceAddress,
        input.societyName,
        input.landmark,
        input.bookingDate,
        slot.id,
        slot.label,
        input.idempotencyKey,
      ]
    );

    await client.query("COMMIT");
    return {
      booking: mapRowToBookingRecord(insertRes.rows[0]),
      deduplicated: false,
    };
  } catch (err) {
    await client.query("ROLLBACK").catch(() => {});
    // Handle concurrent race on unique idempotency_key
    if (
      typeof err === "object" &&
      err !== null &&
      "code" in err &&
      (err as { code?: string }).code === "23505"
    ) {
      const retry = await pool.query<RawBookingRow>(
        `SELECT * FROM bookings WHERE idempotency_key = $1 LIMIT 1`,
        [input.idempotencyKey]
      );
      if (retry.rows[0]) {
        return {
          booking: mapRowToBookingRecord(retry.rows[0]),
          deduplicated: true,
        };
      }
    }
    throw err;
  } finally {
    client.release();
  }
}

async function getPgBookingByRef(
  bookingRef: string
): Promise<BookingRecord | null> {
  const pool = getPgPool();
  await ensurePgSchema(pool);
  const res = await pool.query<RawBookingRow>(
    `SELECT * FROM bookings WHERE booking_ref = $1 LIMIT 1`,
    [bookingRef]
  );
  return res.rows[0] ? mapRowToBookingRecord(res.rows[0]) : null;
}

// ============================================================================
// Local Persistent SQLite Fallback (ONLY used when DATABASE_URL is unset)
// ============================================================================
type SqliteDb = {
  exec(sql: string): void;
  prepare(sql: string): {
    get(...params: unknown[]): unknown;
    all(...params: unknown[]): unknown[];
    run(...params: unknown[]): { lastInsertRowid: number | bigint };
  };
};

let localSqliteDb: SqliteDb | null = null;

function getLocalSqliteDb(): SqliteDb {
  if (localSqliteDb) return localSqliteDb;
  // Dynamic require keeps node:sqlite out of Next client bundles
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { DatabaseSync } = require("node:sqlite") as {
    DatabaseSync: new (path: string) => SqliteDb;
  };
  const dataDir = path.join(process.cwd(), ".data");
  fs.mkdirSync(dataDir, { recursive: true });
  const dbPath = path.join(dataDir, "chamak.sqlite");
  const db = new DatabaseSync(dbPath);
  db.exec(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      booking_ref TEXT NOT NULL UNIQUE,
      vehicle_category TEXT NOT NULL,
      vehicle_category_label TEXT NOT NULL,
      car_brand_model TEXT NOT NULL,
      package_id TEXT NOT NULL,
      package_name TEXT NOT NULL,
      package_price INTEGER NOT NULL,
      additional_charges INTEGER NOT NULL DEFAULT 0,
      final_amount INTEGER NOT NULL,
      customer_name TEXT NOT NULL,
      mobile_number TEXT NOT NULL,
      email TEXT,
      service_address TEXT NOT NULL,
      society_name TEXT NOT NULL,
      landmark TEXT NOT NULL,
      booking_date TEXT NOT NULL,
      time_slot TEXT NOT NULL,
      time_slot_label TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'confirmed',
      idempotency_key TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS idx_bookings_date_slot_status
      ON bookings (booking_date, time_slot, status);
  `);
  localSqliteDb = db;
  return db;
}

function getLocalAvailability(dateStr: string): SlotAvailability[] {
  const db = getLocalSqliteDb();
  const rows = db
    .prepare(
      `SELECT time_slot, COUNT(*) AS count
       FROM bookings
       WHERE booking_date = ? AND status <> 'cancelled'
       GROUP BY time_slot`
    )
    .all(dateStr) as Array<{ time_slot: string; count: number }>;

  const counts = new Map<TimeSlotId, number>();
  for (const row of rows) {
    counts.set(row.time_slot as TimeSlotId, Number(row.count));
  }
  return buildAvailabilityList(dateStr, counts);
}

function createLocalBooking(
  input: ValidatedBookingInput
): { booking: BookingRecord; deduplicated: boolean } {
  const db = getLocalSqliteDb();

  const existing = db
    .prepare(`SELECT * FROM bookings WHERE idempotency_key = ? LIMIT 1`)
    .get(input.idempotencyKey) as RawBookingRow | undefined;

  if (existing) {
    return {
      booking: mapRowToBookingRecord(existing),
      deduplicated: true,
    };
  }

  db.exec("BEGIN IMMEDIATE");
  try {
    const countRow = db
      .prepare(
        `SELECT COUNT(*) AS count
         FROM bookings
         WHERE booking_date = ? AND time_slot = ? AND status <> 'cancelled'`
      )
      .get(input.bookingDate, input.timeSlot) as { count: number };

    const slotConfig = getTimeSlotById(input.timeSlot);
    const bookedCount = Number(countRow?.count ?? 0);
    const todayIst = getTodayIstDateString();
    const currentHourIst = getCurrentIstHour();

    if (
      input.bookingDate === todayIst &&
      currentHourIst >= slotConfig.startHourIst
    ) {
      throw new SlotUnavailableError(
        `The ${slotConfig.label} slot has already passed for today. Please choose a later slot or future date.`
      );
    }

    if (bookedCount >= slotConfig.maxCapacity) {
      throw new SlotUnavailableError(
        `The ${slotConfig.label} slot on ${input.bookingDate} is now full. Please select another slot.`
      );
    }

    const { category, pkg, slot, packagePrice, additionalCharges, finalAmount } =
      computeBookingPricing(input);
    const bookingRef = generateBookingRef(input.bookingDate);
    const nowIso = new Date().toISOString();

    const result = db
      .prepare(
        `INSERT INTO bookings (
          booking_ref, vehicle_category, vehicle_category_label, car_brand_model,
          package_id, package_name, package_price, additional_charges, final_amount,
          customer_name, mobile_number, email, service_address, society_name,
          landmark, booking_date, time_slot, time_slot_label, status, idempotency_key,
          created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed', ?, ?, ?)`
      )
      .run(
        bookingRef,
        category.id,
        category.name,
        input.carBrandModel,
        pkg.id,
        pkg.name,
        packagePrice,
        additionalCharges,
        finalAmount,
        input.customerName,
        input.mobileNumber,
        input.email || null,
        input.serviceAddress,
        input.societyName,
        input.landmark,
        input.bookingDate,
        slot.id,
        slot.label,
        input.idempotencyKey,
        nowIso,
        nowIso
      );

    const inserted = db
      .prepare(`SELECT * FROM bookings WHERE id = ?`)
      .get(Number(result.lastInsertRowid)) as RawBookingRow;

    db.exec("COMMIT");
    return {
      booking: mapRowToBookingRecord(inserted),
      deduplicated: false,
    };
  } catch (err) {
    try {
      db.exec("ROLLBACK");
    } catch {
      // ignore rollback errors
    }
    throw err;
  }
}

function getLocalBookingByRef(bookingRef: string): BookingRecord | null {
  const db = getLocalSqliteDb();
  const row = db
    .prepare(`SELECT * FROM bookings WHERE booking_ref = ? LIMIT 1`)
    .get(bookingRef) as RawBookingRow | undefined;
  return row ? mapRowToBookingRecord(row) : null;
}

// ============================================================================
// Public Repository API
// ============================================================================
export function getStorageEngineName(): "postgresql" | "local-sqlite" {
  return process.env.DATABASE_URL ? "postgresql" : "local-sqlite";
}

export async function getAvailabilityForDate(
  dateStr: string
): Promise<SlotAvailability[]> {
  if (process.env.DATABASE_URL) {
    return getPgAvailability(dateStr);
  }
  return getLocalAvailability(dateStr);
}

export async function createBookingRecord(
  input: ValidatedBookingInput
): Promise<{ booking: BookingRecord; deduplicated: boolean }> {
  if (process.env.DATABASE_URL) {
    return createPgBooking(input);
  }
  return createLocalBooking(input);
}

export async function findBookingByRef(
  bookingRef: string
): Promise<BookingRecord | null> {
  if (process.env.DATABASE_URL) {
    return getPgBookingByRef(bookingRef);
  }
  return getLocalBookingByRef(bookingRef);
}

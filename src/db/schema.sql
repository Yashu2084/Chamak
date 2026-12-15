-- CHAMAK Doorstep Car Detailing — PostgreSQL Schema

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

-- =============================================================================
-- RAPIDAID — Emergency Response System
-- Supabase (PostgreSQL) schema & seed data
-- =============================================================================
--
-- Run this in your Supabase project: Dashboard → SQL Editor → New query → Run
-- Then set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env (see .env.example)
-- =============================================================================

-- -----------------------------------------------------------------------------
-- incidents — emergency reports / dispatch tickets
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS incidents (
  id            BIGSERIAL PRIMARY KEY,
  title         TEXT NOT NULL,
  type          TEXT NOT NULL,
  priority      TEXT NOT NULL,
  status        TEXT NOT NULL DEFAULT 'Pending',
  location      TEXT NOT NULL,
  latitude      DOUBLE PRECISION,
  longitude     DOUBLE PRECISION,
  reporter_name TEXT,
  contact       TEXT,
  description   TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_incidents_status ON incidents (status);
CREATE INDEX IF NOT EXISTS idx_incidents_priority ON incidents (priority);
CREATE INDEX IF NOT EXISTS idx_incidents_created_at ON incidents (created_at DESC);

-- -----------------------------------------------------------------------------
-- response_units — fire, medical, police, rescue teams
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS response_units (
  id         BIGSERIAL PRIMARY KEY,
  unit_name  TEXT NOT NULL,
  unit_type  TEXT NOT NULL,
  status     TEXT NOT NULL DEFAULT 'Available',
  location   TEXT,
  personnel  INT NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_response_units_status ON response_units (status);
CREATE INDEX IF NOT EXISTS idx_response_units_type ON response_units (unit_type);

-- -----------------------------------------------------------------------------
-- users — citizen, responder, and administrator accounts
-- -----------------------------------------------------------------------------
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS users (
  id            BIGSERIAL PRIMARY KEY,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  full_name     TEXT,
  role          TEXT NOT NULL DEFAULT 'citizen'
                  CHECK (role IN ('citizen', 'responder', 'administrator')),
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users (lower(email));
CREATE INDEX IF NOT EXISTS idx_users_role ON users (role);

-- Authenticate without exposing password_hash via table SELECT
CREATE OR REPLACE FUNCTION authenticate_user(p_email TEXT, p_password TEXT)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  u RECORD;
BEGIN
  SELECT id, email, role, full_name, password_hash, is_active
  INTO u
  FROM users
  WHERE lower(email) = lower(trim(p_email));

  IF NOT FOUND OR NOT u.is_active THEN
    RETURN json_build_object('success', false, 'error', 'Invalid email or password.');
  END IF;

  IF u.password_hash <> crypt(p_password, u.password_hash) THEN
    RETURN json_build_object('success', false, 'error', 'Invalid email or password.');
  END IF;

  RETURN json_build_object(
    'success', true,
    'user', json_build_object(
      'id', u.id,
      'email', u.email,
      'role', u.role,
      'full_name', u.full_name
    )
  );
END;
$$;

CREATE OR REPLACE FUNCTION register_user(
  p_email TEXT,
  p_password TEXT,
  p_full_name TEXT DEFAULT NULL,
  p_role TEXT DEFAULT 'citizen'
)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_user users%ROWTYPE;
BEGIN
  IF p_password IS NULL OR length(p_password) < 8 THEN
    RETURN json_build_object('success', false, 'error', 'Password must be at least 8 characters.');
  END IF;

  IF p_role NOT IN ('citizen', 'responder', 'administrator') THEN
    RETURN json_build_object('success', false, 'error', 'Invalid role.');
  END IF;

  INSERT INTO users (email, password_hash, full_name, role)
  VALUES (
    lower(trim(p_email)),
    crypt(p_password, gen_salt('bf')),
    NULLIF(trim(p_full_name), ''),
    p_role
  )
  RETURNING * INTO new_user;

  RETURN json_build_object(
    'success', true,
    'user', json_build_object(
      'id', new_user.id,
      'email', new_user.email,
      'role', new_user.role,
      'full_name', new_user.full_name
    )
  );
EXCEPTION
  WHEN unique_violation THEN
    RETURN json_build_object('success', false, 'error', 'An account with this email already exists.');
END;
$$;

-- -----------------------------------------------------------------------------
-- Row Level Security (required for Supabase client access)
-- -----------------------------------------------------------------------------
ALTER TABLE incidents ENABLE ROW LEVEL SECURITY;
ALTER TABLE response_units ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public access" ON incidents;
CREATE POLICY "Public access"
  ON incidents FOR ALL
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public access" ON response_units;
CREATE POLICY "Public access"
  ON response_units FOR ALL
  USING (true)
  WITH CHECK (true);

-- Users: no direct table access — use authenticate_user() / register_user() RPCs
DROP POLICY IF EXISTS "No direct access" ON users;
CREATE POLICY "No direct access"
  ON users FOR ALL
  USING (false)
  WITH CHECK (false);

GRANT EXECUTE ON FUNCTION authenticate_user(TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION register_user(TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;

-- -----------------------------------------------------------------------------
-- Seed: response units (skip if already populated)
-- -----------------------------------------------------------------------------
INSERT INTO response_units (unit_name, unit_type, status, location, personnel)
SELECT * FROM (VALUES
  ('Alpha-1',   'Fire',    'Available', 'Station 1 - Manila',     6),
  ('Bravo-2',   'Medical', 'Deployed',  'En Route - Makati',      4),
  ('Charlie-3', 'Police',  'Available', 'Precinct 5 - BGC',       8),
  ('Delta-4',   'Rescue',  'Deployed',  'Scene - EDSA',           5),
  ('Echo-5',    'Fire',    'Available', 'Station 3 - Pasig',      6),
  ('Foxtrot-6', 'Medical', 'Available', 'Station 2 - QC',         4)
) AS seed (unit_name, unit_type, status, location, personnel)
WHERE NOT EXISTS (SELECT 1 FROM response_units LIMIT 1);

-- -----------------------------------------------------------------------------
-- Seed: users (matches src/services/authService.ts demo credentials)
-- -----------------------------------------------------------------------------
INSERT INTO users (email, password_hash, full_name, role)
SELECT * FROM (VALUES
  (
    'demo@rapidaide.com',
    crypt('RapidAid2024!', gen_salt('bf')),
    'Demo Citizen',
    'citizen'
  ),
  (
    'admin@rapidaide.com',
    crypt('RapidAid2024!', gen_salt('bf')),
    'System Administrator',
    'administrator'
  ),
  (
    'responder@rapidaide.com',
    crypt('RapidAid2024!', gen_salt('bf')),
    'Field Responder',
    'responder'
  )
) AS seed (email, password_hash, full_name, role)
WHERE NOT EXISTS (SELECT 1 FROM users LIMIT 1);

-- -----------------------------------------------------------------------------
-- Seed: sample incidents (matches src/models/demoData.ts)
-- -----------------------------------------------------------------------------
INSERT INTO incidents (title, type, priority, status, location, latitude, longitude, reporter_name, description, created_at)
SELECT * FROM (VALUES
  (
    'Structure Fire — Commercial Building',
    'Fire', 'Critical', 'Active',
    'Sayre Highway, Poblacion, Valencia City',
    7.9064, 125.0892,
    'Juan Santos',
    'Multi-story building fire, 3rd floor.',
    NOW() - INTERVAL '2 minutes'
  ),
  (
    'Multi-Vehicle Collision',
    'Accident', 'High', 'Dispatched',
    'Sayre Highway, Bagontaas, Valencia City',
    7.9350, 125.0990,
    'Maria Cruz',
    '5 vehicles involved, 2 injured.',
    NOW() - INTERVAL '15 minutes'
  ),
  (
    'Flash Flood — Residential Area',
    'Flood', 'High', 'Active',
    'Pulangi River Banks, Lumbo, Valencia City',
    7.8920, 125.0910,
    'Pedro Reyes',
    'Water level rising, residents evacuating.',
    NOW() - INTERVAL '45 minutes'
  ),
  (
    'Cardiac Arrest Emergency',
    'Medical', 'Critical', 'Dispatched',
    'Laviña General Hospital, Inc.',
    7.90789, 125.09254,
    'Ana Lim',
    'Patient unresponsive, CPR in progress.',
    NOW() - INTERVAL '8 minutes'
  ),
  (
    'Chemical Spill — Industrial Site',
    'Chemical', 'High', 'Resolved',
    'Mailag Area, Valencia City',
    7.9620, 125.1050,
    'Carlos Dela Cruz',
    'Industrial chemical contained.',
    NOW() - INTERVAL '75 minutes'
  ),
  (
    'Power Outage — 3 Barangays',
    'Other', 'Medium', 'Active',
    'Barangay Poblacion, Valencia City',
    7.9064, 125.0892,
    'Lisa Garcia',
    'Transformer failure, estimated 3hr outage.',
    NOW() - INTERVAL '30 minutes'
  )
) AS seed (title, type, priority, status, location, latitude, longitude, reporter_name, description, created_at)
WHERE NOT EXISTS (SELECT 1 FROM incidents LIMIT 1);

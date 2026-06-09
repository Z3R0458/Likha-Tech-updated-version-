-- RAPIDAID Emergency Response System — Supabase Schema

CREATE TABLE incidents (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  type TEXT NOT NULL,
  priority TEXT NOT NULL,
  status TEXT DEFAULT 'Pending',
  location TEXT NOT NULL,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  reporter_name TEXT,
  contact TEXT,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE response_units (
  id BIGSERIAL PRIMARY KEY,
  unit_name TEXT NOT NULL,
  unit_type TEXT NOT NULL,
  status TEXT DEFAULT 'Available',
  location TEXT,
  personnel INT DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE incidents ENABLE ROW LEVEL SECURITY;
ALTER TABLE response_units ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public access" ON incidents FOR ALL USING (true);
CREATE POLICY "Public access" ON response_units FOR ALL USING (true);

INSERT INTO response_units (unit_name, unit_type, status, location, personnel)
VALUES
  ('Alpha-1', 'Fire', 'Available', 'Station 1 - Manila', 6),
  ('Bravo-2', 'Medical', 'Deployed', 'En Route - Makati', 4),
  ('Charlie-3', 'Police', 'Available', 'Precinct 5 - BGC', 8),
  ('Delta-4', 'Rescue', 'Deployed', 'Scene - EDSA', 5),
  ('Echo-5', 'Fire', 'Available', 'Station 3 - Pasig', 6),
  ('Foxtrot-6', 'Medical', 'Available', 'Station 2 - QC', 4);

import { useState } from 'react'
import { useAppController } from '../../context/AppContext'
import { Button } from '../components/ui/Button'
import { FormField, inputClass } from '../components/ui/FormField'

const SCHEMA_SQL = `-- Incidents table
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

-- Units table
CREATE TABLE response_units (
  id BIGSERIAL PRIMARY KEY,
  unit_name TEXT NOT NULL,
  unit_type TEXT NOT NULL,
  status TEXT DEFAULT 'Available',
  location TEXT,
  personnel INT DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS (optional)
ALTER TABLE incidents ENABLE ROW LEVEL SECURITY;
ALTER TABLE response_units ENABLE ROW LEVEL SECURITY;

-- Allow public access for demo
CREATE POLICY "Public access"
  ON incidents FOR ALL USING (true);
CREATE POLICY "Public access"
  ON response_units FOR ALL USING (true);

-- Sample units
INSERT INTO response_units (unit_name, unit_type, status, location, personnel)
VALUES
  ('Alpha-1', 'Fire', 'Available', 'Station 1 - Poblacion', 6),
  ('Bravo-2', 'Medical', 'Deployed', 'En Route - Sayre Highway', 4),
  ('Charlie-3', 'Police', 'Available', 'Precinct 5 - Bagontaas', 8),
  ('Delta-4', 'Rescue', 'Deployed', 'Scene - Lumbo', 5),
  ('Echo-5', 'Fire', 'Available', 'Station 3 - Mailag', 6),
  ('Foxtrot-6', 'Medical', 'Available', 'Station 2 - Pinatilan', 4);`

export function ConfigPage() {
  const app = useAppController()
  const [url, setUrl] = useState(app.supabase.getStoredUrl())
  const [key, setKey] = useState('')

  return (
    <div className="max-w-[640px]">
      <h2 className="font-display text-lg font-extrabold tracking-widest uppercase mb-4">
        ⚙ Supabase Configuration
      </h2>

      <div className="bg-surface-2 border border-border-aid p-6 mb-6">
        <p className="text-[13px] text-muted-aid mb-5 leading-relaxed">
          Connect your own Supabase project to persist incident data. You&apos;ll need your{' '}
          <strong className="text-text-aid">Project URL</strong> and{' '}
          <strong className="text-text-aid">Anon Key</strong> from the Supabase dashboard, or set{' '}
          <code className="text-blue-aid">VITE_SUPABASE_URL</code> and{' '}
          <code className="text-blue-aid">VITE_SUPABASE_ANON_KEY</code> in a <code>.env</code> file.
        </p>
        <FormField label="Supabase Project URL">
          <input
            className={inputClass}
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://xxxxxxxxxxxx.supabase.co"
          />
        </FormField>
        <FormField label="Supabase Anon Key">
          <input
            className={inputClass}
            type="password"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9…"
          />
        </FormField>
        <Button onClick={() => app.connectDatabase(url, key)}>⚡ CONNECT DATABASE</Button>
        <Button variant="secondary" className="ml-3" onClick={() => app.disconnectDatabase()}>
          Disconnect
        </Button>
      </div>

      <div className="bg-surface-2 border border-border-aid p-6">
        <div className="font-display text-base font-extrabold tracking-widest uppercase mb-4">
          📋 Database Schema
        </div>
        <p className="text-xs text-muted-aid mb-3">
          Run this SQL in your Supabase SQL Editor to create the required tables:
        </p>
        <pre className="bg-surface-3 border border-border-aid p-4 text-xs text-blue-aid overflow-x-auto leading-relaxed">
          <code>{SCHEMA_SQL}</code>
        </pre>
      </div>
    </div>
  )
}

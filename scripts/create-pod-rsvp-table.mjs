import { Pool } from 'pg'

const pool = new Pool({ connectionString: process.env.DATABASE_URL })

const sql = `
CREATE TABLE IF NOT EXISTS pod_rsvp (
  id serial PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL,
  pod text NOT NULL,
  "sessionDate" text NOT NULL,
  "createdAt" timestamp NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS pod_rsvp_unique_idx ON pod_rsvp (lower(email), pod, "sessionDate");
CREATE INDEX IF NOT EXISTS pod_rsvp_session_idx ON pod_rsvp ("sessionDate");
`

const res = await pool.query(sql)
console.log('[v0] pod_rsvp table ready', res.command ?? 'ok')
await pool.end()

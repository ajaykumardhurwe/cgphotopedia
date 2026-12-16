/*
# Create photographers table (single-tenant, no auth)

1. New Tables
   - `photographers`
     - `id` (uuid, primary key, auto-generated)
     - `name` (text, not null): photographer's display name
     - `phone` (text, not null): 10-digit mobile number
     - `whatsapp` (text, empty allowed): WhatsApp number for direct contact links
     - `email` (text, empty allowed)
     - `instagram` (text, empty allowed): Instagram handle/ID
     - `youtube` (text, empty allowed): YouTube channel link
     - `facebook` (text, empty allowed): Facebook profile ID/link
     - `studio` (text, empty allowed): studio/business name (optional)
     - `district` (text, not null): one of the 27 Chhattisgarh districts
     - `created_at` (timestamp with time zone, defaults to now)
2. Modified Tables
   - none
3. Security
   - Row Level Security ENABLED.
   - Grants: SELECT, INSERT to `anon` and `authenticated` (public directory,
     no sign-in; listings are intentionally shared).
   - Separate SELECT and INSERT policies; no client UPDATE/DELETE.
4. Important Notes
   - Mirrors the `editors` table structure but serves the photographers
     directory feature. Contact details shown intentionally.
   - Idempotent via IF NOT EXISTS / DROP POLICY IF EXISTS.
*/

CREATE TABLE IF NOT EXISTS photographers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  whatsapp text DEFAULT '',
  email text DEFAULT '',
  instagram text DEFAULT '',
  youtube text DEFAULT '',
  facebook text DEFAULT '',
  studio text DEFAULT '',
  district text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE photographers ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON photographers TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can view photographers" ON photographers;
CREATE POLICY "Anyone can view photographers"
ON photographers FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Anyone can register as photographer" ON photographers;
CREATE POLICY "Anyone can register as photographer"
ON photographers FOR INSERT
TO anon, authenticated
WITH CHECK (true);

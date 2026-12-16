/*
# Create editors table (single-tenant, no auth)

1. New Tables
   - `editors`
     - `id` (uuid, primary key, auto-generated)
     - `name` (text, not null): editor's display name
     - `phone` (text, not null): 10-digit mobile number
     - `whatsapp` (text, empty allowed): WhatsApp number for direct contact links
     - `email` (text, empty allowed)
     - `instagram` (text, empty allowed): Instagram handle/ID
     - `youtube` (text, empty allowed): YouTube channel link
     - `facebook` (text, empty allowed): Facebook profile ID/link
     - `kind` (text, not null): 'photo' | 'video' | 'both'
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
   - Directory data is public by design; contact details shown intentionally.
   - Idempotent via IF NOT EXISTS / DROP POLICY IF EXISTS.
*/

CREATE TABLE IF NOT EXISTS editors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  whatsapp text DEFAULT '',
  email text DEFAULT '',
  instagram text DEFAULT '',
  youtube text DEFAULT '',
  facebook text DEFAULT '',
  kind text NOT NULL DEFAULT 'both' CHECK (kind IN ('photo', 'video', 'both')),
  district text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE editors ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON editors TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can view editors" ON editors;
CREATE POLICY "Anyone can view editors"
ON editors FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Anyone can register as editor" ON editors;
CREATE POLICY "Anyone can register as editor"
ON editors FOR INSERT
TO anon, authenticated
WITH CHECK (true);

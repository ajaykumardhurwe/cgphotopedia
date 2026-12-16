/*
# Create short_films table (single-tenant, no auth)

1. New Tables
   - `short_films`
     - `id` (uuid, primary key, auto-generated)
     - `title` (text, not null): film/reel title
     - `creator` (text, not null): creator/submitter name
     - `url` (text, not null): public YouTube video or Instagram reel link
     - `platform` (text, not null): 'youtube' | 'instagram'
     - `district` (text, not null): one of the 27 Chhattisgarh districts
     - `description` (text, empty allowed): short description
     - `created_at` (timestamp with time zone, defaults to now)
2. Modified Tables
   - none
3. Security
   - Row Level Security ENABLED.
   - Grants: SELECT, INSERT to `anon` and `authenticated` (public showcase,
     no sign-in; submissions are intentionally shared).
   - Separate SELECT and INSERT policies; no client UPDATE/DELETE.
4. Important Notes
   - `url` is stored as submitted; the frontend derives the embeddable URL
     (YouTube embed / Instagram embed) at render time.
   - Idempotent via IF NOT EXISTS / DROP POLICY IF EXISTS.
*/

CREATE TABLE IF NOT EXISTS short_films (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  creator text NOT NULL,
  url text NOT NULL,
  platform text NOT NULL DEFAULT 'youtube' CHECK (platform IN ('youtube', 'instagram')),
  district text NOT NULL,
  description text DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE short_films ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON short_films TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can view short films" ON short_films;
CREATE POLICY "Anyone can view short films"
ON short_films FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Anyone can submit short films" ON short_films;
CREATE POLICY "Anyone can submit short films"
ON short_films FOR INSERT
TO anon, authenticated
WITH CHECK (true);

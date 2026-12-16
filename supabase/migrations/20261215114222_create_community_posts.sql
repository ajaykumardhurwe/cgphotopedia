/*
# Create community_posts table (single-tenant, no auth)

1. New Tables
   - `community_posts`
     - `id` (uuid, primary key, auto-generated)
     - `type` (text, not null): either 'request' (I need a service) or 'offer' (I offer a service)
     - `name` (text, not null): display name of the poster
     - `phone` (text, empty allowed): 10-digit WhatsApp number, used for reply links
     - `district` (text, not null): one of the 27 Chhattisgarh districts
     - `category` (text, not null): service category, e.g. Wedding, Pre-Wedding
     - `message` (text, not null): post body text
     - `created_at` (timestamp with time zone, defaults to now)
2. Modified Tables
   - none
3. Security
   - Row Level Security ENABLED on `community_posts`.
   - Grants: SELECT, INSERT to `anon` and `authenticated` only (the app is public,
     no sign-in; posts are intentionally shared community content).
   - Policies: separate SELECT and INSERT policies allowing anon/authenticated to
     read all posts and insert new ones. No UPDATE/DELETE: posts are immutable
     from the client; moderation can be added later with a service-role path.
4. Important Notes
   - This table acts as the reliable primary store for community posts. The
     Google Apps Script/Google Sheet integration stays as a secondary sync
     target; the app must not depend on the Sheet to display data.
   - Idempotent via CREATE TABLE IF NOT EXISTS / DROP POLICY IF EXISTS.
*/

CREATE TABLE IF NOT EXISTS community_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL CHECK (type IN ('request', 'offer')),
  name text NOT NULL,
  phone text DEFAULT '',
  district text NOT NULL,
  category text NOT NULL DEFAULT '',
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE community_posts ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON community_posts TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can view community posts" ON community_posts;
CREATE POLICY "Anyone can view community posts"
ON community_posts FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Anyone can create community posts" ON community_posts;
CREATE POLICY "Anyone can create community posts"
ON community_posts FOR INSERT
TO anon, authenticated
WITH CHECK (true);

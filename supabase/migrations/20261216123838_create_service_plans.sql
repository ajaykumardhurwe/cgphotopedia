/*
# Create service_plans table with seed data (single-tenant, no auth)

1. New Tables
   - `service_plans`
     - `id` (text, primary key): stable slug, e.g. 'ph-basic'
     - `title` (text, not null): plan display name
     - `type` (text, not null): 'photography' | 'cinematography'
     - `level` (text, not null): 'basic' | 'premium' | 'elite'
     - `price` (integer, not null): price in INR
     - `image` (text, not null): cover image URL
     - `short` (text, not null): one-line description
     - `details` (jsonb, not null): { hours, crew, photos, video, features[] }
     - `sort_order` (integer, default 0): display order
2. Modified Tables
   - none
3. Security
   - Row Level Security ENABLED.
   - Grants: SELECT to `anon` and `authenticated` only (public catalogue, no
     client writes — plans are managed by the owner).
   - Policy: SELECT allowing anon/authenticated to read all plans.
4. Important Notes
   - Fixes a 404 (PGRST205) the frontend logged when reading plans: the table
     did not exist yet and the UI fell back to built-in demo plans.
   - Seeded with the same six demo plans the frontend already shows, so the
     switch to DB data is seamless.
   - Idempotent via ON CONFLICT DO UPDATE for seeds.
*/

CREATE TABLE IF NOT EXISTS service_plans (
  id text PRIMARY KEY,
  title text NOT NULL,
  type text NOT NULL CHECK (type IN ('photography', 'cinematography')),
  level text NOT NULL CHECK (level IN ('basic', 'premium', 'elite')),
  price integer NOT NULL,
  image text NOT NULL DEFAULT '',
  short text NOT NULL DEFAULT '',
  details jsonb NOT NULL DEFAULT '{}'::jsonb,
  sort_order integer NOT NULL DEFAULT 0
);

ALTER TABLE service_plans ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON service_plans TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can view service plans" ON service_plans;
CREATE POLICY "Anyone can view service plans"
ON service_plans FOR SELECT
TO anon, authenticated
USING (true);

INSERT INTO service_plans (id, title, type, level, price, image, short, details, sort_order) VALUES
('ph-basic', 'Classic Moments', 'photography', 'basic', 7999,
 'https://images.pexels.com/photos/32309579/pexels-photo-32309579.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 'Single-shooter coverage for haldi, sangeet or a small function.',
 '{"hours": "Up to 4 hours", "crew": "1 photographer", "photos": "150+ edited photos", "video": "Not included", "features": ["One event / function", "Online gallery", "48-hour sneak peek", "Basic retouching"]}'::jsonb, 1),
('ph-premium', 'Wedding Story', 'photography', 'premium', 24999,
 'https://images.pexels.com/photos/32151000/pexels-photo-32151000.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 'Two shooters covering the full wedding day, rituals to reception.',
 '{"hours": "Up to 12 hours", "crew": "2 photographers", "photos": "400+ edited photos", "video": "1-minute teaser reel", "features": ["Full wedding day", "Candid + traditional mix", "Online gallery + pen drive", "Drone highlights", "72-hour sneak peek"]}'::jsonb, 2),
('ph-elite', 'Royal Signature', 'photography', 'elite', 59999,
 'https://images.pexels.com/photos/33118018/pexels-photo-33118018.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 'Multi-day luxury coverage with a full creative crew and album.',
 '{"hours": "Multi-day (3 events)", "crew": "3 photographers + assistant", "photos": "900+ edited photos", "video": "Reels at every event", "features": ["Mehendi to reception", "Premium 40-page album", "Pre-wedding included", "Dedicated coordinator", "Same-day display setup"]}'::jsonb, 3),
('ci-basic', 'Reel Story', 'cinematography', 'basic', 9999,
 'https://images.pexels.com/photos/10024703/pexels-photo-10024703.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 'Cinematic short film of one function, delivered as reels.',
 '{"hours": "Up to 4 hours", "crew": "1 cinematographer", "photos": "Not included", "video": "2-3 min film + 2 reels", "features": ["Gimbal stabilised", "Drone shots (where allowed)", "Licensed music", "4K delivery"]}'::jsonb, 4),
('ci-premium', 'Cinematic Wedding Film', 'cinematography', 'premium', 32999,
 'https://images.pexels.com/photos/10395639/pexels-photo-10395639.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 'Full-day film crew capturing your wedding like a movie.',
 '{"hours": "Up to 12 hours", "crew": "2 cinematographers + drone", "photos": "Not included", "video": "15-20 min film + teaser", "features": ["Cinematic colour grading", "Same-day teaser edit", "Wireless audio capture", "Drone coverage", "4K master + web version"]}'::jsonb, 5),
('ci-elite', 'Destination Production', 'cinematography', 'elite', 74999,
 'https://images.pexels.com/photos/13811053/pexels-photo-13811053.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 'Multi-day destination-style production with a full film unit.',
 '{"hours": "Multi-day (3 events)", "crew": "4-member film unit", "photos": "Not included", "video": "30-40 min film + documentary", "features": ["Cinema-grade cameras", "Dedicated editor on tour", "Teasers for every event", "Aerial + slider + crane shots", "Premiere-night screening cut"]}'::jsonb, 6)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  type = EXCLUDED.type,
  level = EXCLUDED.level,
  price = EXCLUDED.price,
  image = EXCLUDED.image,
  short = EXCLUDED.short,
  details = EXCLUDED.details,
  sort_order = EXCLUDED.sort_order;

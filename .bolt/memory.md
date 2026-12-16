# Project memory

## Product intent & audience

- **cgphotopedia**: mobile-first, frontend-only photography/cinematography marketplace for Chhattisgarh, India; district-level (27 CG districts) targeting.
- Audience: local clients seeking photography/cinematography services, photographers, video editors offering services, users seeking camera rentals, and short-film/reel creators.
- 5 bottom navigation tabs: Home, Our Work, Post, Services, More.
- **Community Board** page: displays post submissions publicly.
- Bilingual app: Hindi and English throughout, including services, new-features data and form copy.
- **Editors directory**: district-wise directory; users can register as editors (name, mobile, WhatsApp, email, Instagram ID, YouTube link, Facebook ID); visitors connect via WhatsApp directly from editor cards.
- **Camera on Rent**: Sony cameras/lenses/accessories (A7 III–A1, GM lenses, gimbal, drone, lights) with market-standard per-day rates and WhatsApp booking; accessible from Home cards and the More tab.
- **Our Photographers** (new): photographer directory mirroring the editors directory — registration (name, mobile, WhatsApp, email, Instagram ID, YouTube link, Facebook ID, optional studio name), district filter chips, WhatsApp button plus email/social icons on cards; stored in Supabase.
- **CG Short Film Series** (new): creators submit YouTube video or Instagram reel links (auto-detected platform) with title, creator name, district, optional description; in-app embedded playback; district filter chips; link back to original post. Accessible via a Home card and the More tab.

## Brand personality & voice

- Local, trustworthy, creative — photography-studio feel with a community marketplace angle.
- Camera-based logo/branding; brand name "cgphotopedia" displayed top-left.

## Visual design & UX direction

- Dark/light mode toggle (top-right, near social + language buttons); persists choice, defaults to system preference.
- Language toggle (हिं / EN) top-right next to dark-mode toggle; choice remembered; instant switching including plan feature lists and all new-feature copy (titles, form labels, buttons, empty/success states).
- Header: app name + camera logo top-left; Instagram, Facebook, YouTube clickable icons top-right.
- Bottom tab bar with 5 tabs (mobile app pattern) on a responsive layout.
- Home: card-grid view — each section is a tappable card; includes Find Editors, Our Photographers, CG Short Film Series, and Camera on Rent cards; hero/quick stats/photographer CTA remain.
- Our Work: single-column, one item per full-width row; filter chips All/Photo/Video/Cinematic/Candid plus district filter; tapping a photo opens full-screen high-resolution view; videos play in an in-app pop-up player; like buttons on cards.
- Services: Basic/Premium/Elite cards, filter chips by type and level, expandable details, price badges, WhatsApp booking; PDF download per plan and a header button to download all filtered plans as one multi-page PDF (language-aware).
- Post: role toggle ("I need a service" / "I offer a service"), district selector; success screen with "View all posts" link and plain-language feedback on which save target succeeded/failed.
- Community Board: post cards with badge, district, category, WhatsApp reply when number present; filters, keyword search, refresh; empty/slow/failure states with retry.
- More: contact card, theme switch, links (About/FAQ/Terms/Privacy), buttons to Editors directory, Our Photographers, CG Short Film Series, and Camera on Rent.
- Directory cards (editors & photographers) share the same pattern: filter chips by district, contact buttons directly on card; short-film cards embed YouTube/Instagram players inline.

## Decisions, constraints & rationale

- Framework: Vite + React (JSX), Tailwind CSS, lucide-react icons; `@/` path alias (per `.bolt/prompt`).
- **Dual-save on Post**: every submission goes to the user's Google Apps Script → Google Sheet AND the app's Supabase database. If Sheet fails, the post still appears on the board; UI reports which target failed.
- **Read path**: Community Board reads Supabase first, falls back to Google Sheet's published CSV export.
- Known limitation: Google's published CSV caches briefly; the board's refresh button fetches latest.
- Apps Script deployment requirements (user action): execute as "Me", access "Anyone", re-deploy as new deployment after changes; user was still returning an empty sheet link last check.
- WhatsApp deep links used for booking, editor/photographer contact, and camera-rental booking (no backend needed).
- Editors, photographers, CG Short Film submissions, and Community Board read from Supabase (live and working).
- i18n implemented in-app (no extra i18n package) with persisted language preference; services PDFs respect current language; PDF generation is client-side.
- Fixed earlier: Tailwind config converted from TS to plain JS; build and typecheck pass.
- CG Short Film platform detection is automatic from the pasted link; playback embedded in-app rather than navigating away.

## Open questions & assumptions

- Awaiting a working Apps Script web app URL from the user; sheet writes previously failed (empty published CSV). If user has re-deployed, URL needs swapping in.
- Service plan details/pricing are sample/seed data; camera rental rates are market-standard estimates — real rates to be confirmed.
- Social links, contact details, address are placeholders.
- Our Work gallery content is stock imagery; real portfolio items to be supplied.
- Editor and photographer registrations stored in Supabase; assumed CSV columns match form fields (type, name, WhatsApp, district, category, message, timestamp) — column-order changes may need parser updates.
- Assumed data models: service plans, community posts, gallery items, editors, photographers, short films, rental gear (Supabase).
- Short-film moderation: assumed user-submitted YouTube/Instagram links are shown without review; unclear if approval flow is desired.
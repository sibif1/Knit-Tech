# Knit-Tech website — Handoff

_Last updated: 20 Dec 2026_

## What this repo is
A static, single-page site for **Knit-Tech**, Hi-Tech International's biennial knitting
technology trade fair in Tirupur ("Asia's Largest Knitting Technology Trade Fair").
Plain HTML/CSS/JS with no build step and no backend: `index.html`, `style.css`, `script.js`.

**Important:** this repo is NOT the source of the Knit-Tech site that is live today. Where the
live site is hosted and what it's built with is still unknown (see open questions). Changes
here go live only once someone uploads them to that host or points the domain at this repo.

## Current state
- Working branch: `claude/knit-tech-2028-refresh`, open as
  **PR #1** https://github.com/sibif1/Knit-Tech/pull/1 (not merged yet).
- `main` still holds the unfinished 2023 draft (2024 dates, lorem-ipsum testimonials, dead links).
- The PR branch is a full rebuild for the **19th edition, 3–6 March 2028**, at the Hi-Tech Tirupur
  Exhibition Centre, Poondi Ring Road, T.M. Poondi, Tirupur 641652.

### Page structure (PR branch)
Header (sticky, mobile menu) → Hero with live countdown → Stats band → Who We Are →
Who Exhibits (scroll-snap carousel, 9 categories) → Why Exhibit / Plan Your Visit →
Gallery (2026 photos + older ones) + highlights video → Book a Stall form → Contact → Footer.

### Key technical choices
- No jQuery or Swiper: the old CDN libraries were dropped for vanilla JS (`script.js`).
- The Book a Stall form opens the visitor's email app (`mailto:`) with the fields filled in,
  because there's no backend. The recipient is set in `script.js` (`ENQUIRY_EMAIL`).
- The countdown target is `SHOW_START` in `script.js` (3 Mar 2028, 10:00 IST).
- Event structured data (JSON-LD), Open Graph tags and a meta description live in the `<head>` of `index.html`.
- 2026 photos come from the Hi-Tech repo's `public/media/`, compressed to WebP (≤1200px) in
  `images/gallery-2026/`. The 2026 floor plan PDF is in `downloads/`.
- Brand colours: charcoal `#1d1d27`, yellow `#ffc61a`, red `#e10a0c` (CSS variables in `style.css`).

### Facts used, and where they come from
- 2028 dates (19th edition, 3–6 Mar 2028) come from the HTEP-Orion repo's `backend/app/seed_kt2028.py`.
- 2026 edition held 6–9 Mar 2026; 50,000+ visitors, 250+ stalls, 200+ companies, $500M+ enquiries,
  stall types A–G (6–70 sq.m), MSME-recognised: from the Hi-Tech repo's `supabase/seed-knit-tech.sql`.
- Contact phones +91 82204 84747 / 95005 87761 / 98431 71303 and hitechtradefairtup@gmail.com
  come from newspaper ad clippings (Hi-Tech repo `PROJECT-STATUS.md`). Not confirmed as current.

## Open questions for the owner
1. Where is the live Knit-Tech site hosted, and which domain does it use? This PR can't go live without that.
2. Are the three phone numbers and the Gmail address correct for Knit-Tech enquiries?
3. What are Knit-Tech's own social accounts (X, LinkedIn, Instagram, Facebook, YouTube)? Only the
   Hi-Tech LinkedIn page is linked for now.
4. Is there a 2028 floor plan or brochure? The page links the 2026 floor plan for now.
5. Which year is `videos/Knit-Tech-2019-intro.mp4`? The file name says 2019 but the poster shows
   the 2024 logo, so it's labelled just "Knit-Tech highlights".
6. Should the enquiry form send to a real inbox (e.g. a Supabase function or Formspree) rather than `mailto:`?

## Next steps
- Owner reviews and merges PR #1.
- Deploy the merged files to wherever the live site is hosted.
- Add the Knit-Tech social links once known; update the floor plan when the 2028 one exists.
- Optional: replace `images/Logo.png` (has "MAR 1-4 2024" baked in; no longer used on the page)
  with a 2028 logo, and remove unused old assets (`images/testimonials-portrait/`, `floorplan/` 2024 booklet).

## Suggested skills for the next session
- `frontend-design:frontend-design` or `ui-ux-pro-max:ui-ux-pro-max` for page or design changes
- `searchfit-seo:seo-check` before publishing page changes
- `marketing:content-creation` for social posts and calendars
- `handoff:handoff` to refresh this file at the end of a long session

## Work log (newest first)
### 20 Dec 2026: handoff system added
- Added `CLAUDE.md` (standing rule: read this file first, update it after every task) and this `HANDOFF.md`.

### 17–20 Dec 2026: rebuilt the site for Knit-Tech 2028 (PR #1)
- Replaced the 2023 draft: removed lorem-ipsum testimonials, dead nav, footer and social links,
  the wrong "Sri Sakthi Kitchen" alt text and a duplicated side menu.
- Added the countdown, stats, Plan Your Visit, enquiry form, contact details, 2026 gallery,
  floor plan PDF, SEO meta and structured data.
- **Verified:** headless Chromium at 1366px and 390px, no console errors; mobile menu opens and
  closes; all 9 gallery images load; form validation blocks empty or invalid input.
- **Not verified:** on the live host; video playback (headless Chromium lacks the H.264 codec).

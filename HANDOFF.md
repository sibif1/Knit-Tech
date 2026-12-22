# Knit-Tech website — Handoff

_Last updated: 22 Dec 2026_

## What this repo is
A static, single-page site for **Knit-Tech**, Hi-Tech International's biennial knitting
technology trade fair in Tirupur ("Asia's Largest Knitting Technology Trade Fair").
Plain HTML/CSS/JS with no build step and no backend: `index.html`, `style.css`, `script.js`.

**Important: do not deploy this repo over the live site.** The real Knit-Tech site is
**www.knittech.asia**: a separate, multi-page Next.js site on AWS Amplify (last known build v1.11.0).
This repo is a one-page spare. Deploying it there would remove the live site's segments, downloads,
FAQ, travel, gallery and legal pages.

## Current state
- Working branch: `main`. **PR #1** (https://github.com/sibif1/Knit-Tech/pull/1) was merged on 20 Dec 2026,
  so `main` holds the 2028 rebuild, not the old 2023 draft.
- This repo is not deployed anywhere that we know of.
- The live site's full source is the private repo `sibif1/knit-tech-2028`, branch `main` (v1.11.0, commit `59bdcc7`).
  Amplify builds from that branch, so treat any push to its `main` as going live.
- The page is a full rebuild for the **19th edition, 3–6 March 2028**, at the Hi-Tech Tirupur
  Exhibition Centre, Poondi Ring Road, T.M. Poondi, Tirupur 641652.

### Page structure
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
  come from newspaper ad clippings (Hi-Tech repo `PROJECT-STATUS.md`). The first and third are
  also on the live Contact page; 95005 87761 and the Gmail address are not.

## Answered on 22 Dec 2026 (checked against www.knittech.asia)
- **Host and domain:** www.knittech.asia, on AWS Amplify (host and build number are from the owner's project notes).
- **Email:** the live site uses info@knittech.in. This repo still uses the Gmail address.
- **Social accounts:** linkedin.com/company/knit-tech-2026, instagram.com/knit_tech_2026,
  youtube.com/@Knit-Tech-Expo, facebook.com/KnittechExpo, x.com/KnitTech2026.
- **2028 floor plan and brochure:** both are on www.knittech.asia/downloads. This repo still links the 2026 plan.
- **Enquiry form:** the live site's form has a backend (per project notes); this repo's form is `mailto:` only.

## Open questions for the owner
1. (Answered 22 Dec: the source is `sibif1/knit-tech-2028`.)
2. Is 95005 87761 a current Knit-Tech number? It is not on the live Contact page.
3. Which year is `videos/Knit-Tech-2019-intro.mp4`? The file name says 2019 but the poster shows
   the 2024 logo, so it's labelled just "Knit-Tech highlights".

## Next steps
1. Live-site work happens in `sibif1/knit-tech-2028`, on a branch, with the owner's approval before merging.
2. Live site: Home still shows the 29 Aug 2026 floor plan while Downloads shows 7 Sept 2026. Home is a static page
   set to refresh every 60 seconds, but on the live host it doesn't. Proposed fix: render Home per request, as Downloads does.
3. Owner marks Do / Skip / Discuss on the live-site change list (A1-E10, audited 8 Nov 2026). It is in the
   Knit-Tech Claude project as `claude/knittech-website-change-list-v1.0.md`.
4. Only if this spare page will be used: switch it to the live email, social links and 2028 PDFs,
   and remove unused old assets (`images/Logo.png`, `images/testimonials-portrait/`, `floorplan/` 2024 booklet).

## Suggested skills for the next session
- `frontend-design:frontend-design` or `ui-ux-pro-max:ui-ux-pro-max` for page or design changes
- `searchfit-seo:seo-check` before publishing page changes
- `marketing:content-creation` for social posts and calendars
- `handoff:handoff` to refresh this file at the end of a long session

## Work log (newest first)
### 22 Dec 2026: found the live site's source
- Read `sibif1/knit-tech-2028` (no changes made there) and found why Home's floor plan is out of date.
- **Verified:** a local copy installs, type-checks and builds; live Home and Downloads rechecked.
- **Not verified:** why the 60-second refresh fails on Amplify.

### 22 Dec 2026: checked the v1.11.0 zip
- It holds only 4 changed files, so it can't be built or used as the site's source. Handoff wording corrected.

### 22 Dec 2026: handoff corrected (documentation only)
- Identified the live site, answered most open questions, and replaced the "deploy this repo" step
  with a warning not to. Committed straight to `main`; no site files changed.
- **Verified:** live Home, Contact and Downloads pages read; PR #1's merge is in `main`; no missing local files
  linked from `index.html`.
- **Not verified:** Amplify hosting, build number and form backend (from project notes, not checked in AWS).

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

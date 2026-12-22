# Final Browser Visual QA Report — German IPTV Website (Phase 1)

**Audit Date:** 2026-12-20 / Post-Image-Integration Visual Review: 2026-12-21  
**Target Environment:** Local Astro static preview (`http://127.0.0.1:4321`, built from `dist/`)  
**Scope:** All 27 Phase 1 routes + all 57 unique deduplicated WebP images across 4 exact viewports (`1440×900`, `1280×800`, `390×844`, `360×800`)  
**Status:** **PASSED (All critical, medium, and minor visual/accessibility/image issues resolved)**

---

## 1. Multi-Viewport & 57-Image Audit Summary (All 27 Routes)

| Check Category | Desktop `1440×900` | Laptop `1280×800` | Mobile `390×844` | Mobile Small `360×800` | Result |
|---|---|---|---|---|---|
| HTTP Status (all 27 routes) | 27/27 HTTP 200 | 27/27 HTTP 200 | 27/27 HTTP 200 | 27/27 HTTP 200 | **PASS** |
| Console Errors / Failed Requests | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | **PASS** |
| Unique WebP Images Loaded (`naturalWidth > 0`) | 57/57 (0 dupes) | 57/57 (0 dupes) | 57/57 (0 dupes) | 57/57 (0 dupes) | **PASS** |
| Horizontal Overflow (`scrollWidth <= innerWidth`) | 0 px (27/27) | 0 px (27/27) | 0 px (27/27) | 0 px (27/27 after fix) | **PASS** |
| Header & Navigation Alignment | 6 hubs on 1 row (`68.8px`) | 6 hubs on 1 row | Mobile toggle (`Menü`) | Mobile toggle (`Menü`, `67.2×44px`) | **PASS** |
| Device Cards (22) & Player Logos (5) | Uniform `338×185px` | Uniform 3-col grid | 1-col clean stack | 1-col clean stack | **PASS** |
| Comparison Tables & Calculators (4 Tools) | Full fit (`.tco-table` `1006px <= 1008px`) | Full fit | Scroll wrapper / 1-col controls | Scroll wrapper / 1-col controls | **PASS** |
| Footer Grid (`.footer-grid`) | 4 aligned columns | 4 aligned columns | 1 stacked column | 1 stacked column | **PASS** |
| Typography (`body >= 15px`, `lh >= 1.5`) | `16px` / `1.65` | `16px` / `1.65` | `16px` / `1.65` | `16px` / `1.65` | **PASS** |
| Heading Structure (1 `<h1>`, no skipped levels) | 27/27 clean | 27/27 clean | 27/27 clean | 27/27 clean | **PASS** |
| External Third-Party Font / Tracker Requests | 0 | 0 | 0 | 0 | **PASS** |

---

## 2. Issues Identified During Live Browser QA & Verified Fixes

### Issue V-1 (Critical / High) — `16.8px` Horizontal Overflow at `360×800` Across All 27 Routes
- **Initial Observation:** `.brand-link` had `flex-shrink: 0` (`~265px` wide), which together with container padding (`20px` each side), header gap (`16px`), and `.nav-toggle` (`60.4px`) pushed total header width to `361.4px`, clipping the right side of `"Menü"` on `360px` screens.
- **Fix Applied (`src/styles/global.css`):** Changed `.brand-link` to `min-width: 0; flex: 0 1 auto;` with responsive mobile font sizing (`0.94rem`, `line-height: 1.2`) and tighter mobile container padding (`1rem`).
- **Live Re-Verification:** Re-audited all 27 routes at `360×800` — confirmed **`0px` horizontal overflow** (`bodyW: 344.8px`, `overflowX: 0`) across 27/27 routes. Brand label wraps cleanly onto 2 lines with zero clipping.

### Issue V-2 (Minor / WCAG Touch Target) — Mobile `"Menü"` Button Height (`32px < 44px`)
- **Initial Observation:** `.nav-toggle` measured `60×32px` on `390px` and `360px` viewports, below the `44×44px` minimum touch-target guideline.
- **Fix Applied (`src/styles/global.css`):** Added `min-height: 44px; min-width: 44px; flex-shrink: 0;` to `.nav-toggle`.
- **Live Re-Verification:** Verified `.nav-toggle` bounding box at `67.2×44px` across all 27 routes, with `aria-expanded` toggling cleanly (`false → true → false`).

### Issue V-3 (Minor / Visual Polish) — Bandwidth Calculator Grid Alignment & Select Height Mismatch
- **Initial Observation:** At `1440×900`, `.controls-grid` placed 4 fields on Row 1 and 1 orphaned field on Row 2; `#bw-profile` wrapped text onto multiple lines (`94px`, then `67.8px` vs `44px` for sibling inputs), and on `360×800` inputs did not stretch full-width inside the card.
- **Fix Applied (`src/styles/global.css` & `src/components/BandwidthCalculator.astro`):**
  - Updated `.controls-grid` to `grid-template-columns: repeat(3, minmax(0, 1fr))` on desktop (balanced 3+2 layout) and `1fr` below `768px` (full-width mobile controls).
  - Enforced fixed `height: 44px` with `text-overflow: ellipsis` on form inputs/selects and tightened `<option>` labels so all 5 controls align uniformly at `44px`.

### Issue V-4 (Minor / Accessibility) — Live Status Announcements
- **Initial Observation:** `#cn-copy-status` (Cancellation Generator) and `#tco-status` (TCO Calculator) updated visually without explicit ARIA live regions.
- **Fix Applied:** Added `role="status" aria-live="polite"` to `#cn-copy-status` and `#tco-status`, `aria-live="polite"` to `#hz-output` and `#bw-recommendation`, and `role="alert"` to `#bw-validation`.
- **Live Re-Verification:** Verified directly in rendered DOM across all four tool routes.

### Issue V-5 (Medium / Image Integration) — Uneven Device Card Thumbnail Heights (`183px–408px`) on `/geraete-apps/`
- **Initial Observation:** Several of the 22 device cards rendered taller portrait or square product shots (`280px–408px`), breaking row alignment across the 3-column `.device-grid`.
- **Fix Applied (`src/styles/global.css`):** Locked `.device-thumb` to a uniform `height: 185px; width: 100%; overflow: hidden;` with `max-width: 100%; max-height: 100%; object-fit: contain;`.
- **Live Re-Verification:** All 22 `.device-thumb` boxes measure identically `338×185px` at `1440px`, with zero distortion or unintended cropping.

### Issue V-6 (Minor / Image-to-Copy Accuracy) — Hisense & TCL Smart-TV Card Labels vs. Product Visuals
- **Initial Observation:** The product visuals for Hisense and TCL depicted Roku TV interfaces while card text only mentioned VIDAA OS / Google TV.
- **Fix Applied (`src/components/DeviceAndPlayerShowcase.astro`):** Updated card titles, OS badges, and notes to accurately document both OS variants (`Hisense Smart TV (VIDAA / Roku TV)` and `TCL Smart TV (Google TV / Roku TV)`).
- **Live Re-Verification:** Confirmed visually on `/geraete-apps/`.

### Issue V-7 (Medium / German Localization) — English Infographic (`"HOW IPTV WORKS"`) on `/recht-wissen/`
- **Initial Observation:** `/recht-wissen/` displayed an infographic containing English overlay text (`"HOW IPTV WORKS"`), jarring against the German-language hub.
- **Fix Applied (`scripts/sync-images.mjs`):** Replaced `public/images/editorial/iptv-funktionsweise-schema.webp` with the text-free 3-step visual (`iptv/setup/iptv-einrichten.webp`) and re-synced all 57 unique WebP assets.
- **Live Re-Verification:** Confirmed visually on `/recht-wissen/` with zero duplicate images (`57/57` unique).

### Issue V-8 (Medium / Desktop Table Clipping) — `.tco-table` Horizontal Scroll & Orphan `↗` Arrow at `1440px`
- **Initial Observation:** On `/vergleich/iptv-anbieter/` at `1440px`, the 9-column TCO calculator table slightly exceeded its card width and wrapped `"Offizielle Seite ↗"` so the arrow sat alone on a second line.
- **Fix Applied (`src/styles/global.css` & `src/components/TcoCalculator.astro`):** Added compact `.tco-table` padding/font sizing (`0.84rem`) and `white-space: nowrap` on `"Offizielle Seite ↗"`.
- **Live Re-Verification:** `.tco-table` renders at `1006px <= 1008px` (zero desktop horizontal clipping) with single-line `17px` links.

### Issue V-9 (Minor / Visual & Form Polish) — Dark Lazy-Load Placeholder & Cancellation Generator 3+1 Grid
- **Initial Observation:** Lazy-loaded `.editorial-figure` wrappers showed a dark `#0f172a` box before image paint; the Cancellation Generator on `/kabel-alternativen/nebenkostenprivileg-wechsel/` placed 4 inputs in a 3+1 desktop grid due to CSS cascade order.
- **Fix Applied (`src/styles/global.css`):** Changed `.editorial-figure` background to `var(--bg-subtle)` (`#f1f5f9`), moved `.controls-grid-2` after `.controls-grid` (and inside `@media (max-width: 768px)`), and added `scroll-padding-top: 84px` / `scroll-margin-top: 84px` so sticky header navigation never obscures anchored `section[id]` / `h2[id]` headings.
- **Live Re-Verification:** Balanced 2×2 desktop grid (`496×44px` each) at `1440px`, 1-col (`0px` overflow) at `360px`, and clean anchor offset under the `68.8px` sticky header.

---

## 3. Audited 27-Route Checklist (All Confirmed HTTP 200 & Zero Overflow)
`/` · `/impressum/` · `/datenschutz/` · `/redaktion-testmethodik/` · `/vergleich/` · `/vergleich/iptv-anbieter/` · `/vergleich/iptv-monatlich-kuendbar/` · `/vergleich/waipu-vs-zattoo/` · `/vergleich/waipu-vs-magentatv/` · `/vergleich/magentatv-ohne-telekom/` · `/vergleich/iptv-aufnehmen-cloud-speicher/` · `/vergleich/tuerkische-sender-legal/` · `/kabel-alternativen/` · `/kabel-alternativen/nebenkostenprivileg-wechsel/` · `/geraete-apps/` · `/geraete-apps/fire-tv-stick-vega-os-iptv/` · `/geraete-apps/iptv-fuer-senioren/` · `/geraete-apps/alter-fernseher-internet/` · `/probleme-hilfe/` · `/probleme-hilfe/iptv-50hz-60hz-ruckelt/` · `/probleme-hilfe/fritzbox-iptv-einstellungen/` · `/probleme-hilfe/iptv-ruckelt-buffering/` · `/recht-wissen/` · `/recht-wissen/ist-iptv-legal/` · `/recht-wissen/dvb-i-deutschland/` · `/recht-wissen/bandbreite-datenverbrauch-rechner/` · `/regional-nischen/`

---

## 4. Remaining Visual / UI Items Before Public Launch
- Replace the neutral working brand mark (`TV` + `IPTV-Ratgeber Deutschland`) with your final chosen brand identity and favicon once selected (intentionally left brand-independent).
- Note: The dark top `.staging-banner` automatically disappears once `PUBLIC_ALLOW_INDEXING=true` is enabled at launch approval.

# Interactive Tools Functional, Accessibility & SSR Test Report

**Audit Date:** 2026-12-20  
**Tested Environment:** Live browser execution at `http://127.0.0.1:4321` on Desktop (`1440×900`) and Mobile (`360×800`), plus static HTML inspection (`dist/`) for SSR no-JS fallback.  
**Result:** **ALL 4 TOOLS PASSED** (after resolving Bandwidth Calculator edge-case validation, grid layout alignment, and ARIA live regions).

---

## 1. 24-Month TCO Calculator (`/vergleich/iptv-anbieter/`)
- **Component:** `src/components/TcoCalculator.astro`
- **SSR / No-JS Fallback:** **PASS.** Full 12-row static HTML comparison table with precomputed 24-month totals (`calc24MonthTco`) renders directly in raw HTML (`dist/vergleich/iptv-anbieter/index.html`).
- **Live Functional Tests:**
  - **Initial state (`streams >= 2`, `noIspLock = checked`):** Shows `10 von 12 legalen Tarifen` (`o2 TV Smart` excluded by ISP lock, `Zattoo Smart HD` excluded by 1-stream limit).
  - **Term filter (`Nur monatlich kündbar`):** Updates to `7 von 12`; 0 24-month tariffs remain.
  - **Mobile/EU filter (`Unbeschränkte Mobil-/EU-Nutzung`):**
    - `waipu.tv Perfect Plus (Flex)` recalculates accurately from **`359,76 €` (`14,99 €`/M)** to **`431,76 €` (`17,99 €`/M)** with amber callout `inkl. +3,00 € Mobil-Option`.
    - `waipu.tv Comfort (Flex)` recalculates accurately from **`179,76 €` (`7,49 €`/M)** to **`251,76 €` (`10,49 €`/M)**.
    - At `streams >= 1`, `Zattoo Smart HD` is correctly excluded when Mobile/EU is checked (due to private-channel mobile/web block).
  - **Cloud-DVR filter (`Cloud-Aufnahmefunktion zwingend erforderlich`):** Excludes `HD+ IP Abo`, `Zattoo Smart HD`, and `Zattoo Premium` (`8 von 12` remaining).
  - **Empty-state handling (`24m` + `4 streams` + `noIspLock`):** Displays `0 von 12` and graceful German guidance row without JS errors.
- **Accessibility & Mobile:** All inputs labeled (`<label for=...>` or wrapped `<label class="checkbox-label">`), `#tco-status` carries `role="status" aria-live="polite"`, `.table-wrap` scrolls cleanly at `360px` with `0px` body overflow.

---

## 2. Bandwidth & Data Usage Calculator (`/recht-wissen/bandbreite-datenverbrauch-rechner/`)
- **Component:** `src/components/BandwidthCalculator.astro`
- **SSR / No-JS Fallback:** **PASS.** Default household metrics (`25 Mbit/s`, `3,4 GB/h`, `10,2 GB/Tag`, `306,0 GB/Monat`) and the full 4-provider HD benchmark table render in static HTML.
- **Live Calculation Tests:**
  - **Default (`1 stream`, MagentaTV `7.6 Mbit/s` / `3.4 GB/h`, `+15` reserve, `3h/day`, `30 days`):**
    - Formula check: `Math.ceil(1 × 7.6 × 1.2 + 15) = Math.ceil(24.12) = 25 Mbit/s`; `3,4 GB/h`; `10,2 GB/Tag`; `306,0 GB/Monat` → **EXACT MATCH**.
  - **Family Scenario (`3 streams`, waipu `7.8 Mbit/s` / `3.5 GB/h`, `+35` reserve, `5h/day`, `30 days`):**
    - Formula check: `Math.ceil(3 × 7.8 × 1.2 + 35) = Math.ceil(63.08) = 64 Mbit/s`; `10,5 GB/h` (peak concurrent); `17,5 GB/Tag` (`5 total TV-hours × 3.5 GB/h`); `525,0 GB/Monat` → **EXACT MATCH**.
  - **Camping Scenario (`1 stream`, SD `3.0 Mbit/s` / `1.35 GB/h`, `+5` reserve, `2.5h/day`, `14 days`):**
    - Formula check: `Math.ceil(1 × 3.0 × 1.2 + 5) = Math.ceil(8.6) = 9 Mbit/s`; `1,4 GB/h`; `3,4 GB/Tag`; `47,3 GB/Monat` → **EXACT MATCH**.
- **Edge-Case Validation Bug Found & Fixed:**
  - *Before fix:* Entering `0` hours triggered JS falsy fallback (`|| 3`) and silently computed 3 hours; negative/out-of-range inputs clamped with no user feedback.
  - *After fix & live re-verification:* Entering `0h` or `-5h` triggers visible `#bw-validation` (`role="alert"`) and clamps cleanly to `0,5 h` (`1,7 GB/Tag`, `51,0 GB/Monat`); `30h` clamps to `24 h` with alert; `45d` clamps to `31 Tage` with alert; valid inputs immediately hide `#bw-validation`.
- **Layout Polish Applied:** Fixed `.controls-grid` to a clean 3-column desktop / 1-column mobile grid with uniform `44px` control height and concise `<option>` labels.

---

## 3. Local Cable-TV Cancellation Letter Generator (`/kabel-alternativen/nebenkostenprivileg-wechsel/`)
- **Component:** `src/components/CancellationGenerator.astro`
- **SSR / No-JS Fallback:** **PASS.** Section heading, privacy explanation, and all labeled inputs render cleanly; JS builds live Textform (§ 126b BGB) preview immediately on load.
- **Live Functional & Privacy Tests:**
  - Selected `Tele Columbus AG (PŸUR)`, entered `"Erika Musterfrau"`, `"Testweg 7, 50667 Köln"`, `"KD-987654"`.
  - Live preview updated instantaneously with German date (`20.12.2026`), provider, personal fields, SEPA revocation clause, and explicit separate internet/phone contract preservation clause.
  - **Zero-transmission privacy check:** Verified **0 network requests** fired while typing or copying (50 requests before = 50 requests after).
  - **Clipboard button & Accessibility:** Clicking `"Text in Zwischenablage kopieren"` displayed confirmation inside `#cn-copy-status` with `role="status" aria-live="polite"`.

---

## 4. 50 Hz / 60 Hz Device Selector (`/probleme-hilfe/iptv-50hz-60hz-ruckelt/`)
- **Component:** `src/components/HzSelector.astro`
- **SSR / No-JS Fallback:** **PASS.** Apple TV 4K 50-Hz setup instructions render directly inside static HTML.
- **Live Functional Tests:** Verified all 5 OS options update `#hz-output` (`aria-live="polite"`) accurately with exact menu paths:
  1. `Apple TV 4K (tvOS)` → 4K SDR 50 Hz + An Bildrate anpassen
  2. `Amazon Fire TV Stick (Fire OS & Vega OS)` → 2160p/1080p 50 Hz + Original-Bildrate + Vega OS app-update note
  3. `Android TV / Google TV / waipu.tv Stick / MagentaTV One` → Fest 4K/1080p 50 Hz + Android TV 12+ AFR
  4. `LG Smart TV (webOS)` → TruMotion Aus / De-Judder 2–3 + external stick recommendation
  5. `Samsung Smart TV (Tizen)` → Picture Clarity Benutzerdefiniert + Eingangssignal erweitern

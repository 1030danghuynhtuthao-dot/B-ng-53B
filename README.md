# DENSITY 53B

Web application for Table 53B — Generalized Products, density correction to 15°C.

## Deployment
- Cloudflare Pages: Framework preset None; build command empty; output directory repository root.
- Deploy the `main` branch.

## Source grid
- Observed Density: 773.0 to 813.0, increment 2.0 (21 rows).
- Observed Temperature: 19.50°C to 34.50°C, increment 0.25°C (61 columns).
- Expected grid: 21 × 61 = 1,281 source cells.

## Current data integrity status
- Only 1 source cell is currently manually cross-checked in `data/table53b.js`.
- The four pasted OCR transcriptions contain displaced columns, ambiguous digits and missing values.
- OCR text is a transcription aid only; it is not authoritative source data.
- Missing source cells block calculations. No guessed values or extrapolation are used.
- The app displays the verified-cell count so the incomplete state is visible.

## Calculation
- Forward lookup: bilinear interpolation from the four surrounding verified source cells.
- Reverse lookup: local inverse linear interpolation across adjacent observed-density rows.
- Reverse lookup does not require unrelated rows to be populated.
- Input units g/mL, g/cc and kg/L are converted to kg/m³ by multiplying by 1000.
- Output is shown to one decimal place, matching the table's displayed precision.

## Files
- `index.html`: Vietnamese-first interface, English toggle and density-unit selector.
- `data/table53b.js`: source grid and verified cells only.
- `src/engine.js`: forward/reverse calculation engine and data validation.
- `src/app.js`: interface logic and unit normalization.

**Release warning:** Do not use this build for operational density correction until all 1,281 source cells have been transcribed and independently checked against legible original scans.

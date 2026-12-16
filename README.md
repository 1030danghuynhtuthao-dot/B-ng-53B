# DENSITY 53B

Web application for Table 538 / Table 53B — Generalized Products, density correction to 15°C.

## Deployment
- Cloudflare Pages: Framework preset None; build command empty; output directory repository root.
- Deploy the `main` branch.

## Source grid
- Observed Density: 773.0 to 813.0, increment 2.0 (21 grid values).
- Observed Temperature: 19.50°C to 34.50°C, increment 0.25°C (61 grid values).
- Expected grid: 21 × 61 = 1,281 source cells.

## Data integrity — incomplete
- Only 1 source cell is currently verified in `data/table53b.js`: 785.0 kg/m³ at 25.00°C → 792.3 kg/m³ at 15°C.
- The OCR pasted into chat has displaced columns, ambiguous characters and flattened row boundaries. It does not preserve enough structure to assign all 1,281 values reliably.
- Unclear cells are intentionally not guessed or silently interpolated.
- The app displays the verified-cell count and lists missing source coordinates for a blocked lookup.
- Do not use this build for operational custody-transfer or other safety/financially consequential calculations until the complete source grid is verified against a legible original table.

## Calculation
- Forward lookup uses exact source cells or linear/bilinear interpolation only when all required surrounding verified cells exist.
- Exact grid-point lookups require only that exact source cell.
- Reverse lookup uses adjacent verified rows only.
- Input units g/mL, g/cc and kg/L are converted to kg/m³ by multiplying by 1000.
- Output is displayed to one decimal place.

## Files
- `index.html`: Vietnamese-first interface, English toggle and density-unit selector.
- `data/table53b.js`: verified source cells only.
- `src/engine.js`: validated forward/reverse calculation engine.
- `src/app.js`: interface logic, unit normalization and missing-cell diagnostics.

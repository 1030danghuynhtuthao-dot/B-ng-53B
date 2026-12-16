# DENSITY 53B

Web application for Table 53B — Generalized Products, density correction to 15°C.

## Cloudflare Pages deployment
- Framework preset: None
- Build command: leave empty
- Build output directory: `/` (repository root)
- Deploy the `main` branch

## Source grid
- Observed Density: 773.0 to 813.0, increment 2.0
- Observed Temperature: 19.50°C to 34.50°C, increment 0.25°C
- Expected grid: 21 × 61 = 1,281 cells

## Calculation
- Forward lookup: bilinear interpolation between the four surrounding source cells.
- Reverse lookup: inverse linear interpolation across observed-density rows at the selected temperature.
- No extrapolation.
- Missing source cells block calculation.

## Data integrity
The four original scan pages have been supplied. The data file currently contains the grid definition and a single manually cross-checked reference point. Remaining table values must be transcribed and checked against the scans before operational use. Do not use OCR guesses as authoritative values.

## Files
- `index.html`: responsive Vietnamese-first interface with English toggle
- `data/table53b.js`: source grid and verified cells
- `src/engine.js`: forward and reverse calculation engine
- `src/app.js`: interface logic

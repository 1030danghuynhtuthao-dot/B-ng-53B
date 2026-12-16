/* Table 53B source dataset.
   Grid coordinates are transcribed from the four user-provided scans.
   Do not add estimated or interpolated values as source cells.
   Cell format: "OBSERVED_DENSITY|TEMPERATURE_C": corrected density at 15 C.
*/
window.TABLE53B = {
  metadata: {
    title: "Table 53B — Generalized Products",
    source: "User-provided four-page Table 538 OCR transcription",
    status: "SOURCE_GRID_DEFINED_DATA_VALIDATION_PENDING",
    unit: "kg/m³ (table values); temperature °C",
    referenceTemperatureC: 15,
    note: "Only manually verified source cells may be entered. The supplied material is OCR text, not legible page images. Missing cells must block calculations."
  },
  observedDensity: { min: 773.0, max: 813.0, step: 2.0, count: 21 },
  temperature: { min: 19.50, max: 34.50, step: 0.25, count: 61 },
  cells: {
    "785.0|25.00": 792.3
  }
};
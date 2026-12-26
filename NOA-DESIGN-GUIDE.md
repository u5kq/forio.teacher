# NOA Design Guide — STEP 04

## Design references checked
- Google Fonts Japanese collection: https://googlefonts.github.io/japanese/
- Zen Maru Gothic source project: https://github.com/googlefonts/zen-marugothic
- Material Design 3 typography: https://m3.material.io/styles/typography
- Material Design 3 color roles: https://m3.material.io/styles/color/roles

## Typography decision
- Primary family: Zen Maru Gothic.
- Use 400/500 for ordinary reading, 700 for section headings, and 900 only for the NOA wordmark or short emphasis.
- Keep platform Japanese sans-serif fallbacks so the interface remains usable if Google Fonts cannot be reached.
- Load one family only. Google Fonts uses subset resources; avoid adding several full Japanese font families.
- Use readable body and control sizes; reserve tiny type for metadata only.

## Visual principles
- Friendly, rounded, colorful, but not childish.
- Warm near-white surfaces with blue, mint, yellow, coral and lavender accents.
- Accent colors communicate roles; they must not be the only way to convey status.
- Maintain clear text/background contrast. Use stronger text colors on pale pastel surfaces.
- Keep spacing, button sizes, labels and focus states consistent.
- Desktop-first information density with responsive tablet and mobile layouts.
- Respect reduced-motion preferences.

## Implementation
- `assets/noa-v2/typography.css` contains the typography scale and size refinements.
- `index.html` loads Zen Maru Gothic with system fallbacks and loads the typography layer last.
- The font is remote and optional: if unavailable/offline, the local system font stack takes over.

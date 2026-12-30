# Living field edition, 30 December 2026

## What changed

- Hero headline follows the client's wording, "A seed company built around farmers." The former headline is now the supporting line.
- Hero uses three client photographs: Gloria sugar beans (cropped so no person appears, as the client asked), Macia sorghum and ripe wheat. `living-field.tsx` moves the plants below each horizon with a small WebGL shader. It has a pause control, stops off screen, and falls back to a still photograph.
- `seed-story.tsx` is a scroll-driven, reversible sequence of client photographs. The pinned layout is CSS only, with a plain gallery for reduced motion, no scripting and very short screens.
- `season-planner.tsx` adds the published days to physiological maturity to a chosen date. It is arithmetic, not agronomic advice, and says so on the page.
- Variety records now hold brochure characteristics, seed rates and regions. Rhodes grass has a client-confirmed name only. The brochure's pearl millet yield has no unit, so it stays omitted.
- The enquiry form opens a prepared message in the visitor's own email app. Server delivery is still not configured.
- Text below 11px was raised across the site, and the overlapping mobile footer logo was corrected.

## Waiting on the client

- The final blue. The current blues are provisional; change `--brand-blue`, `--navy` and `--sky` in `globals.css`.
- A preferred homepage background, if different.
- Better photographs for ZS265, Peredovik and Okashana, and any for groundnuts, cowpeas and finger millet. Those crops still use stock images or drawings and are labelled that way.

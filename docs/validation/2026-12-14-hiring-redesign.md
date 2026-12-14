# Hiring-focused redesign — validation record (2026-12-14)

Branch `cursor/portfolio-hiring-redesign` on `origin/main` 1de3d35. Checked locally with `pnpm check` (oxlint, Vitest, `tsc -b`, Vite build) and Playwright Chromium against `pnpm preview`. Screenshots were kept outside the repository.

## Measured (390×844, light, EN)

| Metric | Before | After |
| --- | --- | --- |
| Mobile header height | 166 px | 65 px |
| Flutter CV link, distance from page top | 9,245 px | 487 px |
| Page height | 9,643 px | 11,284 px (adds the experience section, packages and technical details) |
| Experience section height | n/a | 2,180 px collapsed (3,909 px before the collapse review fix); Projects starts at 3,053 px (4,782 px before) |

## Lighthouse (local preview, no CDN, three runs each)

| Form factor | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Mobile (simulated throttling) | 100 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

Local numbers exclude CDN, compression and Google Fonts latency on the live host; re-run after deployment.

## Checks

- Widths 320, 375, 390, 768, 1024, 1440 in EN, TR, DE, AR and JA: no element extends past the viewport; mobile header 65 px, desktop 69 px, one row.
- Emulated browser zoom (viewport 640×400 at 2×, 427×267 at 3×, 320×200 at 4×) in EN, TR and AR: no overflow; the header becomes static in short viewports.
- Keyboard: 28 consecutive tab stops all show a focus outline and none sit behind the sticky header. Mobile menu moves focus to the first link; Escape closes menus and returns focus to the trigger. Screenshot dialog opens from the keyboard, closes with Escape and restores focus.
- `prefers-reduced-motion: reduce`: smooth scrolling off, transitions 0 s.
- Contrast (WCAG ratios, light / dark): primary button 5.49 / 7.08, primary hover 7.64 / 8.51, outline text on surface 5.09 / 6.24, muted text on surface 7.08 / 6.92. All above 4.5:1.
- Arabic renders right to left (timeline, language menu, details expander).
- External links in the rendered page return HTTP 200 (LinkedIn answers 999 to non-browser clients and is listed in the CVs and previous releases). Case-study anchors were checked against the headings of the linked Markdown files.

## Known limits

- Technical write-ups are translated for EN and TR only; other locales show the English text with a localized note. Only the English paragraphs carry `lang="en" dir="ltr"`; headings and the note keep the page language and direction (checked in AR, DE, JA, ZH).
- The live Flutter demo has no deep link to the social feed; the card shows the in-demo path.
- The Flutter test job cited as run evidence (2026-10-09) predates newer commits; later CI runs skipped the test step on docs-only changes and are not cited.

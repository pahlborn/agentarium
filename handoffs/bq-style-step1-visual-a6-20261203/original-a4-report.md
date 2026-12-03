# Handback · AG-BQ-STYLE-STEP1-VISUAL-20261203-A4 · Forge (coding-agent) · STEP1 STATIC image comparison

Basis: Peter 4e4996d (CSS SHA256 2962530e…). Product asset head e7f2ff19…; public evidence 0886e46e…; pages 1–5 photographed at 8b26c9e plus current p2 photographs at e7f2ff1. Image comparison only. I read no source or diff, ran nothing (NOT_RUN) and did no functional QA. The source proof is publisher evidence, not my reading. Model, session and cost are host evidence and unknown to me. I did not recompute hashes.

## 1. Inspected IDs (28 of 28 viewed)
- 16 derived plates (not app originals): pair-p01/p03/p04/p05 × light/dark × 390/1280, origin 8b26c9e.
- 6 current originals (e7f2ff1): a4-p02-help-light-390, -light-1280, -dark-390, -dark-1280, a4-p02-closed-cards-light-390, a4-p02-closed-cards-dark-1280.
- 2 canonical help references (4e4996d): reference-p02-help-light-390, reference-p02-help-dark-1280. Both were legible.
- 4 originals (8b26c9e): synthetic-p04-worksheet-completed-light-390-status-help, -dark-1280-status-help, synthetic-p05-evaluations-populated-light-390-bottom, -dark-1280-bottom.
- Also read: AGENTS.md, CLAUDE.md, my profile, the cost file, the A1/A2/A3/A5 reports, owner-dispositions, current-source-proof and photo-manifest. I did not read request.json.

## 2. A1 D1–D9 re-evaluation (my own image judgement)
| D | Status | Image basis | Residual / minimum correction |
|---|---|---|---|
| D1 closed cards compact | RESOLVED | a4-p02-closed-cards-light-390: "Coming up · 5 Quests…" is about 62 px with a two-line title; "Zusammenfassung zum Fach" is about 46 px. a4-p02-closed-cards-dark-1280: both rows are about 46 px, one line, bordered, chevron right. This is the compact disclosure look. | Not a defect: the subject cards ("Rounding Road", "Number Combinations") keep about 25–30 px of space under the text at 1280, because the right column (pill plus "Neuland") is two lines. They are quest cards, not disclosures. Minor observation, no demand. |
| D2 help step right padding | RESOLVED | pair-p03-light/dark-390 and -1280: step text and the "Familie / Kind anlegen ›" action column end well inside the card border (about 12–15 px). | None. The action stays a two-line row action, not an underlined link: the existing action structure, accepted. |
| D3 step-list indent | RESOLVED | Numbers 1–5 and step text sit at the card content edge at 390 and 1280; dividers run the full inner width. | None. |
| D4 action intrinsic width | RESOLVED | pair-p04-*: "Evaluation übernehmen" is content-width at 390 and 1280. pair-p05-*: "Evaluation hinzufügen" is content-width. | None. (Native 44 px checkbox: see below.) |
| D5 title/subtitle gap | RESOLVED | pair-p04-light/dark-1280: "Practise Today" and "8 Aufgaben je Runde" are tight; the gap below the "Automatisch…" line is normal. | Minor, unchanged: at 390 the ⓘ after "Automatisch: Big Quest wählt. Manuell: Sie wählen." sits alone on a second line. This is wrapping, not a missed primitive. No demand. |
| D6 help mini-label / soft-tile recipe | RESOLVED | a4-p02-help-light-390 and -1280: "🎯 ZIEL", "👀 HILFREICH IST OFT", "💡 IDEEN FÜR ZU HAUSE" are uppercase, letter-spaced mini-labels. Each sits in its own soft tile (about 6–12 px apart at 390) on a white outer card; at 1280 ZIEL is full width with two tiles below. The dark pair uses the lighter slate tile on the darker card. Tiles are separate, not merged. This matches reference-p02-help-light-390 and -dark-1280. I judged this from the appearance, not from class names. | The tile fill on white is subtle in light mode but clearly visible; no correction. Wording differs from the reference: three "Hilfreich" bullets against the reference's four, and "Synthetic Child" against "[Name]". That is data and wording, not a defect. The original action buttons "Aufgaben ansehen / Übungsblatt" are bordered buttons, where the reference has underlined links: existing actions, accepted. |
| D7 evaluation field presentation | RESOLVED | synthetic-p05-…-light-390-bottom and -dark-1280-bottom: Datum / Fach / Aufgabe / Einstufung appear as caption plus value, once, with no doubled "Wirkt in Big Quest" prefix. The soft "Wirkt in Big Quest: Time & Numbers" strip, the C badge, "Details ›" and "Lernbereiche in Big Quest ›" are coherent. The four step cards align with the page column and are no longer inset; wording and "· " prefixes are preserved. | None. The plates for pages 1–5 at 1280 no longer show a column legend over stacked cards. |
| D8 (A1 numbering of the status-pill sizing, "D9" in the task) worksheet status sizing | RESOLVED | The worksheet captures show "fertig ✓", "✓ Richtig" and "🤝 Mit Hilfe" as one compact, content-width pill family of about the same height, in both themes. Green and amber match the canonical success/warning look. | The amber border is intentional. Contrast is not decidable from images. |
| Native 44 px checkbox | JUSTIFIED GAP | pair-p05-* and the p05 bottom captures: the native box fills the whole 44 px (grey in dark, white in light). The box sits left and the label right, in its own row, so the pairing is clear. | Task rule 2 gap (no canonical small-glyph-in-44 px recipe). I do not demand a shrink or a proxy design. Contrast and target size are for QA. |

Note on numbering: the task's D1–D9 list was mapped by its stated topics, in the order closed cards, step padding, step-list indent, action width, title gap, help recipe, evaluation fields, worksheet status, checkbox. Where the numbering differs from the A1 report, the topic decides.

## 3. Page group results (static, visible areas only)
- P1 overview: PASS_WITH_LIMITS. Title, card, tile and pill roles match. Header, brand and menu are STEP2. Only the top 900 px is shown. The 390 "Noch nicht einschätzbar" pill wraps to two lines, a consequence of the narrow tile.
- P2 help and closed cards (current e7f2ff1): PASS. The earlier residual (soft outer container, merged tiles) is closed. The help body sits on a white (light) or surface (dark) ancestor, with separately visible soft tiles at 390 and 1280. The closed cards are compact.
- P3 help steps: PASS. The numbered steps keep their real words and order.
- P4 practice and evaluations: PASS_WITH_LIMITS. Controls, segmented control and worksheet statuses match. The 390 ⓘ wrap is a minor observation. The real six-question, one-"Mit Hilfe" worksheet is supplied and coherent.
- P5 evaluations: PASS_WITH_LIMITS. The step-card alignment is fixed and the populated card is coherent. The native checkbox glyph is a justified gap.

## 4. Limits
- Not seen: p1 below the fold; p3 steps 3–7 at 390; p4 and p5 plates only for the top 900 px; the p2 closed cards only for light-390 and dark-1280; the p2 help photos start below the sticky header.
- The native checkbox glyph, the compound child board and the badge detail are documented gaps. STEP2 items (header/menu/brand placement, help family restructure, new About, export location, exit copy) are not judged. No reference-only wording was demanded.
- Not inferable from images: contrast, target size, keyboard/focus, storage, consent, an old real backup, innerText/CI. No Peter acceptance, merge or deployment approval. Final exact CI and independent Sentinel QA are separate and still open.

## 5. STATIC verdict, pages 1–5
**PASS_WITH_LIMITS: geprüft, in Ordnung**, for the observed static scope above. All A1 findings are resolved or justified, and I found no new warranted defect. The remaining items are limits and minor observations only.

## 6. Combined STATIC integration verdict
- Pages 1–5: my findings above. Pages 6–15: the genuine A5 report (PASS_WITH_LIMITS, geprüft, in Ordnung for its stated scope at 8b26c9e). I preserve its limits and do not widen its observations. A5 states that the p2 help correction was outside its scope; this report covers it.
- Source identity: the proof states, as publisher evidence, that the whole index is byte-identical outside three help-recipe substitutions (.phelpq, .phelpq-body, .phelpq.need), and that protected/module files and the canonical CSS hash are unchanged. The n354→355 build metadata is not a photograph. I did not verify any of this myself. On that basis the 8b26 photographs for pages 1/3/4/5 and 6–15 can stand for e7f2ff1, with p2 re-photographed at e7.
- **Combined STATIC integration verdict: PASS_WITH_LIMITS, geprüft, in Ordnung**, qualified. Scope: static image comparison of the listed configs at 8b26c9e plus the e7f2ff1 p2 photos, relying on the publisher's source-identity proof and on A5 for pages 6–15. No functional, CI, QA, acceptance, merge or deployment claim.

Changed paths: this file only. Next owner: Atlas (final exact CI and independent Sentinel QA, then Peter's acceptance decision). Cost/usage: unknown to me.

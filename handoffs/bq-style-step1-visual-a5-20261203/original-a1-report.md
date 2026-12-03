# Handback · AG-BQ-STYLE-STEP1-VISUAL-20261203-A1 · Forge (coding-agent)

Scope: STATIC visual comparison only. Product source 745515f4d389aec8e5aadd2970c0f26508cc7dbf, public evidence baa4a4867239bb5ff5c70a76b5df9fc3e38220ad, canonical Peter 4e4996d. Pages 1–5, 390/1280, light/dark. No functional, merge, deployment or customer verdict. Image comparison only; no source read, no tests run (NOT_RUN). Runtime model, session and cost are host evidence, not my report.

## 1. Inspected images
- **All 31 supplied PNGs were opened and viewed:**
  - 20 pair plates: `pair-p01..p05` × dark/light × 390/1280.
  - 8 synthetic originals: p02 light-390-bottom and dark-1280-bottom; p04 worksheet light/dark 390 status-help; p04 worksheet light/dark 1280 viewport; p05 light-390-bottom and dark-1280-bottom.
  - 3 references: `reference-p02-light-390`, `reference-p04-dark-1280`, `reference-p05-light-390`.
- **Legibility limit:** `reference-p02-light-390` is 374×10226 and was shown to me at 73 px wide. I could see layout only and read no text. I used it for structure only and did not rely on it for any finding.
- **Reference crops:** `reference-p04-dark-1280` and `reference-p05-light-390` are long full-height references. They give context, not pixel-level proof.
- **Not visible in the app photos (Unreviewed):**
  - p01: everything below the fold, including the lower subject tiles and the "im Fokus" pills at 390.
  - p02: the quest cards between the top and the bottom crops, and the lower part of the help block.
  - p03: Erste Schritte steps 3–7 at 390, and everything below.
  - p04: the lower part of Aufgabensteuerung, including the whole "Quests freigeben" area and its on/off/partial state labels (`psw`), and the Übungsblätter list.
  - p05: the lower evaluation cards, including the expanded Details and the learning-goals table.
- **Known psw wrap issue:** its mobile area is NOT visible in any supplied app photo, so I can neither confirm nor clear it. It is not accepted and is not part of this verdict. It remains with the independent verification.
- **Full 745 CI:** I did not infer any functional result from the CI failure (2 innerText assertions) or from the manifest.

## 2. Page group / component results

| Group | Result | Basis |
|---|---|---|
| Palette, light/dark surfaces, card borders, radii, shadows | PASS | Light and dark surfaces, borders and shadows are consistent with the canonical card recipe on all 20 plates. |
| Typography roles (Fredoka headings, Nunito body, page titles, card headings, uppercase mini-labels ASSESSMENT / ÜBUNGSSTAND / WIRKT IN BIG QUEST, numbered steps) | PASS_WITH_LIMITS | Title and card-heading hierarchy matches. Exception: D7. |
| Header, brand, flags, menu | NOT JUDGED | STEP2 by instruction. |
| Primary / normal / small / back controls (colour, radius, font, back-flow) | PASS_WITH_LIMITS | Colour, radius and font match. Width behaviour: D6. |
| Segmented Automatisch/Manuell, badges C/RS/M, Im Fokus, Consolidating pills | PASS | Match the canonical recipes (p04, p02). |
| Worksheet result states (Richtig green, Mit Hilfe amber, fertig) | PASS_WITH_LIMITS | Canonical success/warning appearance in both themes. Observations: D6 (full-width bars), D9 (height mismatch). Contrast and targets are not provable from images. |
| Help step list (p03) | FAIL (minor) | D2 |
| Closed disclosures (p02 "Coming up", "Zusammenfassung zum Fach") | FAIL | D1. "Details zum Übungsstand", "Details ›" and "Lernbereiche in Big Quest" look compact. |
| Form and step cards p05 | FAIL (minor) | D3, D4, D8 |
| Practice settings spacing p04 | FAIL (minor) | D5 |
| P01 overview | PASS_WITH_LIMITS | Visible top area is coherent. Lower area unreviewed. At 390 the "Noch nicht einschätzbar" pill spans the full tile width and wraps to 2 lines. I judge this a legible consequence of the narrow tile, not a defect. |

Per page: P01 PASS_WITH_LIMITS · P02 FAIL (D1, D7) · P03 FAIL (D2) · P04 FAIL (D5; D6 advisory) · P05 FAIL (D3, D4, D8). "FAIL" here means a warranted, correctable, localized styling defect. No palette, font or radius failure is behind it.

## 3. Warranted defects (observed in the supplied images)

**D1 · Closed disclosures are not compact (criterion 7)**
- Images: `synthetic-p02-subject-expanded-light-390-bottom` and `…dark-1280-bottom`.
- Observation: "Coming up · 5 Quests…" is about 93 px tall at 1280 and "Zusammenfassung zum Fach ›" about 86 px at 390, each for one line of text. About 40–50 px of dead space sits below or around the line. The reference compact disclosures (e.g. "Details ›") are about 35 px.
- Correction: apply the compact closed-disclosure summary padding of the existing disclosure recipe. Remove any min-height or body margin that stays reserved while closed.

**D2 · Help step text touches the right card border (p03)**
- Images: `pair-p03-*-390` (step 1 and 2 text ends at about x 380–382 against a card border at 384) and `pair-p03-*-1280` (the "›" of the action column sits 3 px from the border).
- Reference: 15–20 px right padding.
- Correction: give the step list or row the same inline padding as the card. This is existing step-card padding, not a new CSS element.

**D3 · p05 four step cards are inset and unframed**
- Images: `pair-p05-*-390`, `pair-p05-*-1280`, and the p05 bottom crops.
- Observation: the grid starts about 22 px (390) / 17 px (1280) to the right of the page column. The heading, button and text all share the left edge, and these cards do not. The cards float without the highlighted card the reference puts them in. This looks like an unreset list indent, but I cannot see the source.
- Correction: reset the list's default inline start padding/margin, so the cards align with the column edge. Do not add a new card container. Do not change the words (the "· " prefixes and empty step bodies are current wording).

**D4 · Native checkbox "Nur Consolidating (C) / Requires support (RS)" is oversized**
- Images: p05 light/dark at 390 and 1280, plus both p05 bottom crops.
- Observation: about 44×44 px with a flat grey fill in dark mode and a plain white square in light mode. The reference shows a roughly 20 px box. This is not the documented "no checkbox recipe" gap. It looks like the text-input recipe (width/min-height/fill) leaking onto the checkbox.
- Correction: exclude `input[type=checkbox]` from the field-input recipe and keep native size. Using the existing accent token for `accent-color` is acceptable but not required. Do not design a custom checkbox.

**D5 · p04 unexplained vertical gap in Aufgabensteuerung**
- Images: `pair-p04-*-1280` (and the visible 390 area).
- Observation: "Practise Today" sits about 45 px above "8 Aufgaben je Runde". The reference has a title/subtitle pair with no gap. A large blank also separates the "Automatisch … ⓘ" line from "Practise Today". At 390 the ⓘ wraps alone onto an indented line.
- Correction: remove the oversized heading bottom margin or empty spacer, using the canonical card heading spacing.

**D6 · Pills and the primary button stretch to the full container width (advisory)**
- Images: `pair-p04-*` ("Evaluation übernehmen" at 390 and 1280), `pair-p05-*-1280` ("Evaluation hinzufügen" as a 640 px bar), the worksheet captures (Richtig / Mit Hilfe as 724 px bars at 1280).
- Observation: the canonical buttons and badges are content-width. The reference shows a compact right-aligned primary button and small status pills.
- Correction (if this stretch is not an intentional layout rule in 0.163): `width:fit-content` / `align-self:flex-start` in those containers.
- Confidence: medium. I cannot see whether the stretch exists in the source on purpose.

**D7 · Help panel "So können Sie … helfen" (p02, 390 and 1280) does not use the mini-label recipe**
- Observation: the sub-headings "🎯 Ziel", "👀 Hilfreich ist oft", "💡 Ideen für zu Hause" are sentence-case bold headings in a loose stack with about 45 px gaps. The reference shows ZIEL / HILFREICH IST OFT / IDEEN FÜR ZU HAUSE as uppercase mini-labels in compact tiles. The app already uses the uppercase mini-label elsewhere (ASSESSMENT, ÜBUNGSSTAND), so the counterpart exists. I count this as a probable missed existing primitive, not a "no recipe" case.
- Correction: apply the existing mini-label and tile spacing to these three blocks. Do not change their words. A 2-column layout is not required.

**D8 · p05 (needs the owner's classification, not a STEP1-styling demand)**
- 1280: a five-column header row (DATUM FACH AUFGABE EINSTUFUNG WIRKT IN BIG QUEST) sits over cards that stack their fields vertically, so the header describes columns that are not there.
- 390: the cell reads "Wirkt in Big Quest: Wirkt in Big Quest: Time & Numbers" (doubled prefix).
- I cannot tell from photos whether this existed before STEP1 or comes from the new styling. Route to the owner: either align the card grid to the header, or hide the header when stacked. The doubled prefix is a functional/content check, not something I fix by changing words.

**D9 · Minor: "Mit Hilfe" pill is about 22 px high, "Richtig" about 27 px**
- Images: the worksheet captures, both themes and widths.
- Correction: one shared pill height/padding; the amber border may stay.

## 4. Justified differences and remaining limits
- Header, flags, menu and brand are STEP2, and the 4-row sticky header at 390 is STEP2 as well. This matches the instruction and is not a defect here.
- Not counted as defects: the numbered "1 · Auf einen Blick" headings, "Hilfe" button placement, Familie-link wording and the "wächst" pill in the reference. The current wording and data stay (D.1 neutral sharing language, Practise Today, "· " prefixes, Neuland/Im Fokus).
- The help rows at p03/1280 use a two-line row action ("Familie / Kind anlegen ›") instead of the reference's underlined inline link. I accept this as the existing action structure. Only the padding is a defect (D2).
- Compound subject board / badge detail: no counterpart. Native checkbox: no exact recipe (see D4 for the actual defect).
- Not provable from images: contrast, touch targets, focus, storage, consent, and the psw wrapping on mobile.

## 5. Overall STATIC visual verdict (pages 1–5 only)
**FAIL (static, minor to moderate, correctable).**
- D1 fails criterion 7 (compact closed disclosures).
- D2–D5 are localized spacing and size defects.
- D6–D9 are lower-confidence or owner-classification items.
- Palette, fonts, radii, shadows and the main hierarchy otherwise match.

I am therefore **not** giving "geprüft, in Ordnung". It can be given for the pages after D1–D5 (and D7) are corrected and re-photographed, plus D6/D8 answered by the owner. The psw mobile area and the unreviewed lower areas need separate evidence.

Next owner: Atlas to route D1–D9 to the product author. Re-review needs new photos at the new source hash. No source or control-event was fabricated.

# Handback AG-BQ-STYLE-STEP2-VISUAL-20261203-C (Forge / coding-agent, static image gate, Packet C)

Product PR381, asset head ed11719, evidence commit 88f863d. Subject: version 0.165.0-beta, Packet C only (evaluation-source, grants, backup-preview, practice-manual).

## Inspected (actual Read)
- Text: approved-spec.md, context.md, photo-manifest.json, request.json.
- Images: C01–C32, all 32 PNGs, each opened with Read and viewed.
- Not read: AGENTS.md, CLAUDE.md, profile, governance file (not needed for the visual judgment). No source, diff, shell or network used.

## Observation vs. provenance
- Image observations below are mine, from the pixels.
- Publisher provenance (not verified by me): the 16 app originals were captured at 70a8cfd and carried to head ed11719. Atlas says the only runtime difference is a conditional child heading in the Settings root. I cannot confirm that from images. None of the 16 app images shows that Settings root, so the claim is neither contradicted nor supported here.
- The reference originals are Styleguide 4e4996d, Peter default. They contain demo text/data ([Name], [Lehrkraft]) and a multi-section layout, which the app pages do not copy.

## Matrix (app image vs. mapped reference)

Common header, all 16 app images: "Elternbereich · Synthetic Child" on the left with no ▾ (single child, static), "Hilfe" and "☰" on the right, no flags, no ⚙, no "Abmelden", no "Evaluations & Aufgabensteuerung" button, no "Hi, [Name]!". The "Letzter Abgleich" sync line and a ⓘ are existing app elements that the reference lacks. This matches STEP2 item 1 for one child. At 390 the name wraps below "Elternbereich ·" in both app and reference. Light and dark both use the same card/button treatment as the reference, with a visible border and readable text.

| Page | 390 light | 390 dark | 1280 light | 1280 dark |
|---|---|---|---|---|
| Evaluation source (p09) C01/C02, C03/C04, C05/C06, C07/C08 | PASS | PASS | PASS | PASS |
| Grants (p10) C09/C10, C11/C12, C13/C14, C15/C16 | PASS | PASS | PASS | PASS |
| Backup preview (p11) C17/C18, C19/C20, C21/C22, C23/C24 | PASS | PASS | PASS | PASS |
| Practice manual (p14) C25/C26, C27/C28, C29/C30, C31/C32 | PASS | PASS | PASS | PASS |

Evidence per page:
- **Evaluation source:** the app shows the page-card "Evaluation übernehmen" with "Kind: Synthetic Child", the "1 · Text holen" inner card, a visible focus ring on "Titel der Evaluation", and native date/select fields. The reference shows its own stepper layout with "Aus Toddle holen" and "Weiter". The difference is intentional: app fields and the iPad-shell note are original. Primary buttons, card radius and border, and light/dark surface tokens match. At 1280 the content column is narrower than the reference's full width, which the context allows (app shell width). Dark mode keeps the labels, the inset card and the focus ring legible.
- **Grants:** the app shows the empty-state form ("Bisher hat niemand Einblick", username field, "Lernstand · immer dabei" checked and disabled, "Evaluations" unchecked, "Dauer in Tagen" 14, "Freigeben"). The neutral D.1 wording is present: "Eine Lehrkraft oder der Admin sieht … nur, wenn Sie es hier freigeben – befristet, nur lesend, jederzeit beendbar". I see no "only teachers/admin can receive grants" promise in the app images. The reference's "Nur Lehrkräfte und der Admin können eine Freigabe bekommen." appears only in the reference. This is the known A17 difference and the app is the correct side. Native checkboxes look about 44 px (visual estimate only). The checked/disabled box is grey in light and dark. This is the accepted STEP1 checkbox gap, not a new defect.
- **Backup preview:** the app shows "Sicherung & Daten · noch nie gesichert", "Letzte Sicherung: noch nie", "Jetzt sichern" (primary), "Sicherung zurückspielen" (secondary), and the restore preview card with "Zurückspielen"/"Abbrechen". At 1280 (C21, C23) the new section "Daten exportieren und löschen ›" is visible at the bottom of the card, separated by a rule and styled as a disclosure row. At 390 this row is below the 900 px fold, so it is not shown; offscreen is not absent. No "Über Big Quest" card appears. Dark mode keeps card/preview contrast.
- **Practice manual:** the app shows "Evaluations & Aufgabensteuerung" with the ⓘ, back button "‹ Übersicht", an "Evaluations" card with "Evaluation übernehmen", "Alle Evaluations ›", and the "🎯 Aufgabensteuerung" card with the Automatisch/Manuell segmented control (Manuell selected, filled primary). The reference shows the sub-page "Aufgabensteuerung" with the back button "‹ Evaluations & Aufgabensteuerung" and a demo Automatisch state, plus "Rückfragen beim Umschalten" cards below the fold. The structural difference is that the app combines both on one page and the reference splits them. I treat it as an intentional existing-app structure (the menu entry is named "Evaluations & Aufgabensteuerung"). Toggle, card and button treatments match in both modes.

## Residual notes (non-blocking, no correction required for this gate)
1. At 390, the backup title wraps as "💾 Sicherung & Daten" / "· noch nie gesichert" (C17, C19), leaving a leading bullet on line 2. Cosmetic; the reference has no status in the title. Not a STEP2 requirement.
2. App pages still carry mixed-language labels ("Evaluations", "Learning goals", "Awaiting evaluation"). That is Paket 5, out of scope.
3. Menu open and exit-question states are not in this packet.

No necessary correction found.

## Limits
- This is a static comparison of 32 images in this packet. Keyboard, Escape/focus, computed contrast and 44 px targets, navigation, permissions/storage, native share/provider actions, old real backups, physical devices, complete CI, Peter acceptance, merge and deployment are NOT_TESTED and not claimed.
- The 16 app images are carried captures from 70a8cfd. Whether head ed11719 renders these pages identically rests on publisher/Atlas claims, not on my inspection.
- Offscreen content in the 900 px viewport (for example the 390 "Daten exportieren und löschen" row) is not judged.
- Other packets (menu, exit questions, overview, help, family, settings, About) are not assessed.
- Model/session/cost: unknown (no host evidence supplied).

## Verdict
For THIS static Packet C only (evaluation-source, grants, backup-preview, practice-manual; 390/1280, light/dark; C01–C32 inspected): **geprüft, in Ordnung** (PASS_WITH_LIMITS as listed above). This is not functional, full-CI, user, merge or deployment acceptance.

Next owner: Atlas (combine with the other packets, Sentinel and CI; Peter's merge decision stays separate).

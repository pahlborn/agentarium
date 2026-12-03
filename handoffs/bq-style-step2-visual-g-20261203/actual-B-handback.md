# Handback: AG-BQ-STYLE-STEP2-VISUAL-20261203-B (static image gate, packet B only)

Role: Forge (coding-agent), static image review only. Product PR381, asset head ed11719, evidence commit 88f863d. Model, session and cost: unknown (no host evidence).

## Inspected
- Text inputs read: approved-spec.md, context.md.
- Not read: request.json, photo-manifest.json, AGENTS.md, CLAUDE.md, the profile file and the governance file. My first read attempt used a wrong path, and I did not retry them. The provenance table came from the task message.
- Images read with Read, all 32: B01–B32 (the four app pages × in390/1280 × light/dark, each next to its reference).
- Not inspected: source, diff, network, anything outside this packet.
- Image observations are mine. Capture commits, hashes and "untouched" status are publisher provenance that I did not verify.

## Matrix (app original vs mapped reference)

| Page / state | Pairs (app ↔ ref) | Verdict | Visible evidence |
|---|---|---|---|
| evaluations-populated | B01↔B02, B03↔B04, B05↔B06, B07↔B08 | **FAIL (narrow, content)** | See defect E1 below. |
| settings | B09↔B10, B11↔B12, B13↔B14, B15↔B16 | PASS_WITH_LIMITS | See notes below. |
| family | B17↔B18, B19↔B20, B21↔B22, B23↔B24 | PASS_WITH_LIMITS | See notes below. |
| profile-school | B25↔B26, B27↔B28, B29↔B30, B31↔B32 | PASS_WITH_LIMITS | See notes below. |

### Defect E1 (evaluations-populated)
In B01/B03/B05/B07, the four step tiles under "WIRKT IN BIG QUEST" are broken:
- Tile "3 · Vorschau prüfen" has a heading and an empty body, so its text is missing at 390 and 1280.
- Tiles 1 and 4 start with a stray "·": "· Text einfügen" and "· erst dann wird gespeichert".
- Tile 2 starts with "· Big Quest ersetzt Namen …".
- The reference (B02/B06) shows full sentences in all four tiles with no leading dot.
- This is not explained by the context rules for different words or list lengths. It looks like a missing text or a separator artefact.
- I cannot tell from images alone whether it predates this PR.

### Checks for all four pages, from the images
- **Header (spec 1):** "Elternbereich · [Name]", "Hilfe" and "☰" appear on the right on every page, light and dark, 390 and 1280.
  - There is no "Hi, Name" greeting, no flag row, no "⚙", no "Abmelden" and no "Evaluations & Aufgabensteuerung" button in the header.
  - The single child is static text with no ▾. The reference shows ▾ because it has two children, so this is intended.
  - The app adds a "🔄 Letzter Abgleich: gerade eben" row and an ⓘ that the reference lacks. This falls under real retained product elements.
  - The app header is narrower at 1280 (about 824 px) than the reference (full width). This is the app shell width, which is intended.
- **Dark and light:** surfaces and text are legible and match the reference's token behaviour in B03/B07/B11/B15/B19/B23/B27/B31. I did not compute contrast.
- **Checkbox:** in B05/B07 the native checkbox is a large white box in light and a grey box in dark. This is the already accepted STEP1 gap.

### Settings (B09–B16)
- The app shows a card hub with row links for Persönliche Einstellungen, Extras, Kalender-Erinnerung, "💾 Sicherung & Daten", "🔐 Zugriff & Freigaben" and the family card.
  - The reference shows an inline expanded page.
  - This is a structure difference, not a defect from spec items 8–9.
- The back button reads "← Zurück", and the reference reads "‹ Übersicht". This is a minor difference.
- Neither visible area shows the "Über Big Quest" card in the app, which fits spec 8.
  - Offscreen content is not evidenced.
  - "Daten exportieren und löschen" inside Sicherung & Daten is not visible because the row is collapsed.

### Family (B17–B24)
- The app shows "Kinder ⌄" open, the single child row with Neues Passwort, Daten and Löschen, then Kind anlegen and Zweiten Elternteil einladen. It also shows "Mein Konto löschen" as a heading plus button. This is consistent with spec 7 for the list.
- The reference has numbered steps and an inline "Kind anlegen" card with a "Benutzername [name]" line. These are not matched in the app.
- The Kind-anlegen card with Vorname and auto-filled Benutzername is not shown in the app. The "vergeben" message is not shown either.
- The "✅ [Name] ist angelegt" card is not shown.

### Profile-school (B25–B32)
- The app opens directly on the form ("Profil ändern ⌄", Vorname, Nachname, Geburtstag, Emoji, Speichern). The reference starts with a summary and "Ändern" buttons, with "Profil ändern" as a second step.
  - These are different states or structures.
  - I judge it a limit of the reference, not a STEP2 requirement.
- The helper text reads "Alle Daten zusammen löschen Sie unter Familie › 🗑️ Löschen oder unter Sicherung & Daten › Daten exportieren und löschen." This matches spec 9 (reference to the new place).
- At 390, the buttons and selects look at least 44 px tall. I did not measure.

## Residual corrections needed
1. **E1:** fix or explain the evaluations step tiles in light and dark, 390 and 1280. Tile 3 needs its body, and the stray leading "·" must go (or be shown to be intended). Then resupply B01/B03/B05/B07.
2. The primary button reads "Evaluation hinzufügen", while spec 4 and 5 call the destination "Evaluation übernehmen". If the label is pre-existing and renames are Paket 5, state that in the PR. This is a question, not a fail by itself.

## Limits
- The reference and app states differ, so conclusions on settings, family and profile-school are limited to the visible top of each page.
- The following were not in this packet and are not assessed: menu open, Rückfrage open, the "Über Big Quest" page, the zero-child screen, the Kind-anlegen card with username, Hilfe, and the teacher view.
- No Info/version dialog or zero-child reference exists, per context.
- Static images cannot prove keyboard use, Escape, focus return, computed contrast, 44 px targets, navigation, permissions, native share, old backups, devices, CI, merge, deployment or user acceptance. Those are out of scope.

## Verdict
**Not "geprüft, in Ordnung" for this packet.** Evaluations-populated fails on E1. Settings, family and profile-school are adequate against the static images, with the limits above. After the E1 fix and re-captured B01/B03/B05/B07, I can re-check evaluations only. The next owner is Atlas, who routes it to the product developer.

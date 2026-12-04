# Handback

**Task:** AG-BQ-UI-FIX-VISUAL-20261204 · Forge (coding-agent) · bounded independent STATIC image/report comparison. No source implementation, no tests, no network, no GitHub.
**Target:** PR385 head `7c5b26efa833a19f1479b34a6f5cbdb99c8a3080` (0.165.1-beta).

## Verdict: STATIC BLOCKED, one decisive input inconsistency (pair 08). “geprüft, in Ordnung” is NOT given for 7c5b26e.

15 of 16 anchor pairs are consistent and show no visual defect within their stated scope. Pair 08 contradicts its own manifest. The rules say the statement may be made only if the scoped static input is complete and consistent, so I withhold it. I am not rejecting the source.

### Blocking finding (observed, I opened both images)
- **Pair 08, Dialog Profil und Schule.**
  - `photo-manifest.json` declares the app image (`images/08-app.png`, SHA `42d3cbab…d5ff7`, 8343a85, record /records/109/captures/9) as `390-dark`, `theme: dark`.
  - The image I opened is light: white cards on a pale-blue ground, dark text.
  - `08-reference.png` (SG-08-scene-8-2-390-dark) is dark.
  - So the pair is not like-for-like in theme, and the app file does not match its declared configuration.
  - I cannot compute hashes, so I cannot say whether the file is mislabelled or the wrong file was packaged. That is unknown.
- **Minimum fix, owner Atlas/Sentinel.**
  - Re-export or verify the original at `qa-final-8343a85-fresh-390-dark-v1` /records/109/captures/9 by SHA, and replace `08-app.png`.
  - Or correct the manifest if the light original is the true record. Then the claim "390-dark PASS" for P08 needs its own re-check, because the dark variant would then not be pictured here.
- Pair 08 is the only pair with a contradiction between manifest media and pixels.

### Inputs actually opened (observed)
- **Metadata, all 8:** AGENTS.md, CLAUDE.md, .claude/agents/coding-agent.md, request.json, approved-spec.md, context.md.
- **independent-reports.md:** read in sequential chunks, lines 1–100, 101–200, 201–300, 301–400, 401–500, 501–600, 601–700, 701–742 (EOF, last content line 742).
- **photo-manifest.json:** 1132 lines, read in two parts (1–875, 876–1131/EOF).
- **Images, all 32:** 01–16 each as `-app` and `-reference`. No path failed or was skipped.

### Per-pair static comparison (my own observation of the pixels, against the manifest's declared state)

| # | Page, state | Source at capture / media | Observation |
|---|---|---|---|
| 01 | Übersicht, glance card | f41, 1280-light | Populated card with title, strengths and learning target. It also shows header, notices and the start of the subject boxes, as the manifest says. Counts (6 tasks, 1 badge) differ from the demo. Consistent. |
| 02 | Maths, 2 answers | f41, 390-dark | Assessment, 2-of-6 meter, "Ausgangspunkt aus der Evaluation" and the 4 stage chips are present. Evaluation is done and M is not yet reached, as stated. Consistent. |
| 03 | Hilfe, Erste Schritte | f41, 1280-dark | Numbered steps and links present. The app has an extra QR/startcode sentence and a "Practise Today" label. Both are disclosed scope decisions. Consistent. |
| 04 | Aufgabensteuerung Auto | f41, 390-light | Automatic toggle and active RS focus row with "Nicht mehr extra üben" present. Consistent. |
| 05 | Evaluations card, open | a119, 1280-dark | Shadow-free plain "Schließen", C/M badges, effects box, plain colored rating words in a three-column table. Consistent. The duplicate "Standards" label and the wrapped link column are unreferenced extras, not flagged by the independent reports. |
| 06 | Einstellungen | f41, 390-light | Personal summary, Ändern buttons, Extras and the radios present. Blank synthetic profile fields, as disclosed. Consistent. |
| 07 | Familie list | 8343, 1280-light | Two child rows with Passwort/Daten/Löschen, add-child and invite-parent buttons. No open invitation, as disclosed. Consistent. |
| **08** | **Profil und Schule** | **8343, declared 390-dark** | **Image is light. See blocking finding.** Content (fox emoji, 14 March, Tag/Monat, no year) is as described. |
| 09 | Evaluation übernehmen, preview | a119, 1280-light | Grouped text preview with source quotes, rating pills and mapped areas, no dropdown. Matches the authorized UI-017 boundary. Consistent. |
| 10 | Freigaben, active grant | f41, 390-dark | Privacy text, active grant with Beenden, protocol. Lernstand fixed on, Evaluations optional. Consistent. |
| 11 | Sicherung, never backed up | 8343, 390-light | "noch nie" with save and restore actions. Consistent. |
| 12 | Badge strip | f41, 1280-dark | Bronze/silver/gold outlined pills in the tree card. The calendar above and the footer are outside the pair, as stated. Consistent. |
| 13 | Practice tile | f41, 390-light | Blue tile, play symbol, "Practise Today", "8 questions". Label is the accepted deviation from the reference. Consistent. |
| 14 | Manual setting | **7c5b26e (the only fresh capture of the target)**, 1280-dark | Manual selected. "von Ihnen gewählt" chip is green with a dark-green fill, matching the reference's green. Paused goals are below the viewport. This is the R8 fix and it is visible. Consistent. |
| 15 | Child quest list | f41, 1280-light | One row per quest with icon, Best 8/8 or New!, focus pill. Consistent. |
| 16 | Über Big Quest | f41, 390-dark | Description and principles cards. The version stamp visibly reads f41f3be, which the manifest discloses. Reference shows 0.160.0 demo data. Consistent. |

### Integrated assessment of the reports (reported claims, not my execution)
- The 17 reports are internally consistent on identities and counts:
  - 75 cases × 4 media = 300 records, 1212 phase entries, 3118 originals.
  - CI 1426/1426 on 7c5b26e.
  - Argus `RA_AGREED` and Nova R8 12/12 PASS.
  - The R8 change is one argument at the Manual chosen-topic badge call.
- The manifest's capture-head counts (f41 10, 8343 3, a119 2, 7c5b26e 1) match the context statement.
- The "Manual badge is green" finding (the old blue PASS was reopened) is borne out by the one fresh image, pair 14.
- Earlier failures (f41 minor findings, R6 shadow, R5 320px overflow, EV6 CI timeout) are preserved and attributed. None is promoted by source equality.

### Limits
- I viewed 32 originals only: one anchor per canonical page, not whole pages, and not the 3118 views.
- I made no hash checks, no source inspection, no runtime/CI/hardware execution and no provider calls. Everything about hashes, CI and certificates is the reports' claim.
- 15 of the 16 app photos predate 7c5b26e (f41 ×10, 8343 ×3, a119 ×2). Their carry-over rests on the reports' dependency-closure claim, which I cannot verify from images. Only pair 14 shows the final head.
- Not covered: physical Safari/iPad, print/PDF readability (the faint 155 axis is inherited per the reports), UI-017 dropdown (excluded by scope).
- This is not Peter's approval, a merge or a release decision, and not a source review.

### Next
- **Owner Atlas (with Sentinel for the capture record):** resolve pair 08 (replace the image or correct the manifest) and send me only that pair for a one-pair re-check. If it is consistent, I will state "geprüft, in Ordnung" for 7c5b26e.
- No other open residual from my side.
- Cost/model/usage for this run: unknown.

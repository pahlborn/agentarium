# Handback — AG-BQ-P3S3-VISUAL-20261202-A1 (BQ-PAKET3-S3-20261202, PR 357, asset head 7a57e6a)

Executor: Claude coding-agent/Forge, bounded static image comparison only. Model/session/cost: unknown (no host metadata supplied). No code, tests, network or product files touched. Not a functional QA, device, production or merge statement.

Inspected: all 35 supplied PNGs were opened and viewed (6 mock, 29 app/additional/recovery/profile-storage). Screenshots are fixed viewports and scroll continuations, so cropped tops are not treated as missing content. The 1280 mock images were seen as 820px-wide fixed layouts. The QR rectangles are redactions and are not counted as defects.

## Findings (max 5)

1. **MAJOR (G4/G7), `recovery--focus-manual-1280.png`.** Manual mode is highlighted correctly (the "Manual" segment is filled blue). However, none of the visible focus-topic rows (Time & Numbers, Rounding Road, Number Combinations, Word Problems, Data Detective, Forces & Friction) shows a checkbox or any control. Each row carries only the text "chosen by you". The requirement says manual focus keeps checkboxes.
   - Observed: no per-row control in the visible rows. Not visible: any row below Forces & Friction, and the interaction.
   - Minimum correction: show the existing checkbox per topic in manual mode, or supply a photo that shows them.
   - The repeated "chosen by you" is a state label, not a control, and does not tell a parent that the rows can be changed.

2. **MAJOR, evidence gap (E), `app--backup-1280-top.png` and `app--backup-390-bottom.png`.** Visible and fine: "Letzte Sicherung: noch nie", the replace notice, "danach einmal rückgängig", and the notice that titles, stars, badges and the tree are kept with no repeated first bonus. NOT_REVIEWED (not in any supplied app image): the BQ5001/5002/5003 help messages, the post-backup count line, a populated last-backup date, the post-restore result, and the single undo button. Only the mocks show these. The static fixture also shows the restore preview together with "Letzte Sicherung: noch nie". Treat E as BLOCKED for those states.
   - Minimum correction: supply photos of the three error states and the after-restore state.

3. **MINOR (A/G), `app--extras-1280-scroll-1.png` and `app--extras-390-scroll-1.png`.** The five default extras do use existing green switches, all "ein". But "Explain it to me" has no hint that it is parent-only. The mock reads "…für Sie auf der Übersicht". Jokes, Word of the Day and Mystery Question have also lost their one-line explanations. The intro line is not visible in the supplied crops, so I do not claim it is missing.
   - Minimum correction: reuse the existing small gray description line for at least the Explain row.

4. **MINOR (B), `app--child-device-choice-1280-top.png` and `app--child-device-choice-390-bottom.png`.** The choice is understandable. The headings "Auf einem eigenen Gerät" and "Auf diesem Gerät" are visible. This-device text says the user will be logged out and the first login opens there. The own-device text names username and start code. Problems:
   - The two paths are unframed and unseparated. In the mock they are two cards.
   - "⏳ Warte auf die erste Anmeldung …", "Zurückziehen" and "Fertig" sit directly under the "Auf diesem Gerät anmelden" button. They read as part of the this-device path, but they belong to the own-device path or to the invitation as a whole.
   - "Zurückziehen" is adjacent to the primary "Fertig".
   - Minimum correction: place the waiting line directly under the own-device block, or add spacing or a divider between the two paths.
   - Logout correctness is not provable from a static image.

5. **MINOR (G2), `additional--quest-choices-1280.png` and `additional--quest-choices-390.png`.** Aggregate "5 von 10 Quests frei" with the "teils" switch, subchapter "4 von 4 Quests frei" and binary quest switches are visible. All four Zahlen-und-Rechnen quests carry "Neu in Big Quest.". In the mock only the new quest (Times Tables) has that label. This could be a synthetic-fixture artifact. If it is real logic, it dilutes the "new = lowest priority" cue.
   - Minimum correction: confirm that the fixture marks all four as new. Otherwise limit the label to the actually new quest.

## Additional notes (not findings)
- **D wording.** The subtitle "Einblick für eine Lehrkraft" (`app--settings-1280-top.png`) names teachers as the recipient. Suggest "für eine Person" so that it does not promise teacher-only, given that eligibility verification is deferred. The grant form label "Benutzername der Person …" is neutral, and the mock's "Nur Lehrkräfte und der Admin" is correctly dropped. Visible grant copy: "Tag und Monat", 1–90 days, Lernstand always on and checked and disabled, Evaluations optional. Evaluations has no explanatory text (the mock does). The replacement note and log are not visible in the app photos.
- **Spacing polish.** These look cramped or unpadded:
  - `app--profile-1280-top.png`: the summary line sits on the card's top border.
  - `recovery--teacher-about-*`: body text is flush against the card edge.
  - `app--backup-1280-top.png`: the buttons touch the hint text.
  - `app--family-1280-top.png`: "Kind anlegen" and "Zweiten Elternteil einladen" touch.
  - These are inherited-style issues, not a new design.
- **Sticky header at 390px.** It uses about 30% of the viewport on every settings page. It is an existing component, so this is a NOTE only.
- **G5.** The English loading text is "One moment … Getting your things ready. 1 of 1 loaded …" and appears in English on both widths. The heading "Welcome to Big Quest" is duplicated.
- **Version.** `additional--about-version-390.png` shows "V 0.163 (Betaversion) · Entwurf · gebaut … · 01a998e". It is honestly marked as a draft.

## A–G coverage

| Req | Status | Basis |
|---|---|---|
| A | PASS_WITH_NOTES | Child/family grouping, Persönliche/Extras/Kalender/Sicherung/Zugriff rows, Familie and Meine Geräte rows, About always available, and a single Abmelden in the adult header are visible. Finding 3 applies. Collapse behavior is not provable from a static image. |
| B | PASS_WITH_NOTES | Focused Family with back, Kind anlegen, Zweiten Elternteil einladen and Mein Konto löschen are visible. Finding 4 applies. NOT_REVIEWED: the first-name and username steps, Daten/Löschen/revoke-pending actions, and the pending invitation list. Logout correctness is QA. |
| C | PASS | Birthday label and day/month selects with the "nur Tag und Monat" hint, and no year anywhere. Last name, class and school are marked optional while Jahrgangsstufe is not. No bulk-clear control. Child-320 and profile-information-390 are consistent. Persistence is not claimed. The school-year hint is not visible in the app photos. |
| D | PASS_WITH_NOTES | The existing grant form is seen. The wording note applies. The teacher view has a read-only banner with "bis 15.12" and no settings gear. Remote-transfer is not claimed. |
| E | BLOCKED (partly) | See finding 2. |
| F | PASS (static) | In `app--content-feedback-390-bottom.png` 👍 is filled blue ("Your choice"), 👎 is plain, and "Thanks!" is visible. The state before a choice and its timing are not seen. |
| G1–4 | PASS_WITH_NOTES except G4 | German subject names (Maths, Science, English, Deutsch, Library & Reading) are visible. The English labels are visible in the settings captures. The partial switch "teils" is visible. The parent header is an adult header. The child home header is not supplied, so that part is NOT_REVIEWED. Findings 1 and 5 apply. |
| G5 | PASS (static) | English loading progress text, shown in English. |
| G6 | NOT_PROVEN | Reading-position preservation is dynamic. No static image can show it. It needs separate QA. |
| G7 | PASS_WITH_NOTES | Automatic and Manual each show a blue-filled active segment (`recovery--focus-auto-390.png`, `recovery--focus-manual-1280.png`). Finding 1 applies. |

## Verdict: FAIL (provisional, narrow)
- **Why FAIL.** On the supplied photos the G4 manual-mode checkboxes are not visible (finding 1), and the E states are unseen (finding 2).
- **What flips it.** It becomes PASS_WITH_NOTES if Atlas supplies or confirms a manual-mode photo showing the checkboxes, and E photos of BQ5001/5002/5003 and the after-restore state.
- **What still holds.** Everything else is consistent with the existing components and the stated scope. The mock-versus-app differences in the layout are accepted as inherited-style differences.
- **Limits.** This is a static, representative comparison only. It is no functional QA, no physical-device test, and no merge or publication approval.

Next owner: Atlas, to route the two evidence items to the product author. Peter decides acceptance.

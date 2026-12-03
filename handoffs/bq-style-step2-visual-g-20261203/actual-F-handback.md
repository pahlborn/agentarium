# AG-BQ-STYLE-STEP2-VISUAL-20261203-F – Static image gate, packet F (Forge)

**Scope:** PR381 / 0.165.0-beta, product asset head ed11719, evidence commit 88f863d. Static image comparison only. Packet F only: zero-child-settings-root, invitation-question, calendar-question, recovery-renewal-question, recovery-forgotten-question, native-toddle-question.
**Inspected (actual Read, each original PNG):** F01–F32 (all 32). Text inputs read: approved-spec.md, context.md, request.json, photo-manifest.json. Not read, because the instructions did not require it: AGENTS.md, CLAUDE.md, the agent profile file and the governance cost file. The rule package was in the assignment.
**Not done:** no source/diff, shell, network or implementation. Pixel positions are my visual estimates, not computed values.

## Separation of evidence
- **My image observations:** the matrix below.
- **Publisher provenance (reported, not verified by me):** 4 of the 24 app images (F01/F03/F05/F07) are captured at ed11719. F09–F20 and F29–F32 are "carried" from 70a8cfd. F21–F28 are carried from cf0ec00. Publisher says the only runtime delta to ed11719 is the zero-child heading/scope condition, and that the carried scenes are unaffected. I cannot confirm this from images. The carried images therefore prove the visual state at their capture commit only.
- **Functional evidence:** none from me. Keyboard/Escape/focus, 44px/contrast computation, the real OS share/calendar/Toddle actions, navigation, permissions, recovery credentials, real backups, full CI, Peter acceptance, merge and deployment are NOT_RUN / out of scope.

## Matrix (app vs mapped reference; 390 touch, 1280 pointer; light/dark)

| Page/state | Pair (app→ref) | 390 light | 390 dark | 1280 light | 1280 dark | Visible evidence |
|---|---|---|---|---|---|---|
| zero-child-settings-root | F01→F02, F03→F04, F05→F06, F07→F08 | PASS | PASS | PASS | PASS | The header reads "Elternbereich · keine Daten Ihrer Kinder auf diesem Gerät" with no ▾ and no child name. Hilfe and ☰ are right-aligned. No "Einstellungen für [Name]" heading or "gilt nur für dieses Kind" scope. "💾 Sicherung & Daten" (data disclosure) is retained and the "Einstellungen für die Familie" card with the Familie route ("Öffnen") is present. No "Über Big Quest" card. The card, disclosure and button primitives match the reference (radius, border, bold Fredoka headings, outlined Hilfe/☰). Dark has a clear surface and text hierarchy. |
| invitation-question | F09/F11/F13/F15 → F10/F12/F14/F16 | PASS | PASS | PASS | PASS | The trigger "✉️ Einladung sichern" has the anchored card directly beneath it. The heading is "Einladung sichern". The text is the approved sentence: "Sie verlassen Big Quest. Sie können die Einladung als Datei sichern oder über die Teilen-Funktion Ihres Geräts weitergeben." Weiter is the filled primary and Abbrechen the outlined secondary. At 1280 the card is left-aligned at ~550px wide like the reference. Dark: Weiter is light-lavender with dark text, as in F12/F16. The intro text uses the neutral "anderen Elternteils" wording, with no promise about who receives a grant (D.1/A17 OK). |
| calendar-question | F17/F18/F19/F20 → F10/F12/F14/F16 | PASS | PASS | PASS | PASS | "Kalenderdatei herunterladen" has the card beneath it. The heading stays "Kalenderdatei sichern". The text is the approved sentence: "Sie verlassen Big Quest. Sie erhalten eine Kalenderdatei, die Sie in Ihrer Kalender-App öffnen können." The primitive is identical to the reference. The checkboxes are large (~44px). |
| recovery-renewal-question | F21/F22/F23/F24 → F10/F12/F14/F16 | PASS_WITH_LIMITS | PASS_WITH_LIMITS | PASS_WITH_LIMITS | PASS_WITH_LIMITS | "📄 Als Datei sichern" has the card "Datei teilen" beneath it. Text: "Sie verlassen Big Quest. Die Teilen-Funktion Ihres Geräts öffnet sich. Sie wählen selbst, ob und wohin Sie die Datei weitergeben." The primitive is correct. The header is the multi-child form with "Synthetic Surname ▾". The limit is described in residual R1. |
| recovery-forgotten-question | F25/F26/F27/F28 → F10/F12/F14/F16 | PASS_WITH_LIMITS | PASS_WITH_LIMITS | PASS_WITH_LIMITS | PASS_WITH_LIMITS | Same "Datei teilen" card under "📄 Als Datei sichern". At 1280 the big "Big Quest" title plus motto is above the header, which is consistent with this panel being shown on the Übersicht. At 390 the scene is scrolled, so the title is not visible. The limit is the same as R1, here with "Später" below the card. |
| native-toddle-question | F29/F30/F31/F32 → F10/F12/F14/F16 | PASS | PASS | PASS | PASS | The trigger "Aus Toddle" has the card "Toddle öffnen" beneath it. Text: "Sie verlassen Big Quest. Toddle öffnet sich." The primitive matches the reference, and it fits inside the nested card at 390 without overflow. The header shows "Synthetic Child ▾". |

Overall for this static packet: no FAIL, no BLOCKED. The renewal and forgotten rows are PASS_WITH_LIMITS only because of R1. R1 is outside the required STEP2 criteria and needs a decision, not a code claim from me.

## Residual observations (non-blocking, concrete)
- **R1 (F21–F28):** the question card sits directly above the page's own continuation button ("Weiter" in renewal, "Später" in forgotten) with about a 1px gap (F21: card bottom ~867, button top ~868; F23: ~712 vs ~713). The reference leaves ~7px below the card. In renewal, a primary "Weiter" in the card is directly followed by a page-level secondary "Weiter". Mis-tap or confusion is possible. Suggest a small bottom margin on the question card and, if a code change is accepted, a different label for the page-level button. This is a visual/UX suggestion for Atlas/Peter. It does not breach any listed STEP2 rule, so I did not turn it into FAIL. The trigger buttons above the cards also stack with ~1px gaps, which appears to be existing page layout.
- **R2 (optional):** the trigger "✉️ Einladung sichern" still shows an envelope icon although the action is now file save/share. The spec changes text only. Consider 📄 or no icon, for Peter's decision.
- **R3 (observation, F01–F08):** zero-child uses "← Zurück" where the reference shows "‹ Übersicht". I cannot tell from images whether this is a deliberate, existing route label. The spec does not define it, so I do not demand a change.
- **R4 (observation):** the English motto "Be curious. Be brave. Keep growing." shows in the German UI (F27/F28). It is Paket 5 (text review), not STEP2.

## Reference and scope limits
- There is no whole-scene reference for the zero-child data screen. F02/F04/F06/F08 are the Settings page of a child-present state. I compared the card, disclosure and button primitives and the preserved content, and checked the omitted child heading. I did not invent a missing reference.
- The reference uses demo data ([Name]) and a full-width 1248px shell at 1280. The app uses a centered ~824px shell. Both are intentional per context.md. The reference is a fixed 900px viewport, so offscreen content is not absent.
- The question primitive is compared against the reference's "Per E-Mail melden" scene (p03). The wording for invitation/calendar/share/Toddle comes from the approved spec and from the existing exit messages. I could not see the styleguide `exitMessages` text for the Toddle/share cases, so I only compared that the Toddle and share texts begin "Sie verlassen Big Quest." and describe the real action.
- 20 of 24 app originals are carried, not captured at ed11719 (see Separation of evidence).
- The native checkbox has no canonical recipe. This is the accepted STEP1 gap and I did not raise it as a finding.
- Dark-mode contrast is judged by eye only (no computed ratios).

## Verdict
For THIS static packet (the F01–F32 originals, packet F pages/states only, at their stated capture commits), **geprüft, in Ordnung**, with the optional residuals R1–R2 for Atlas/Peter to decide on. I make no claim about other packets, functional behavior, keyboard/focus, real device/OS share, full CI, Peter acceptance, merge or deployment.

**Next owner:** Atlas, to merge this verdict with the other packets and the independent Sentinel/CI gates. Model/session/cost: unknown (no host evidence supplied).

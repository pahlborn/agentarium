# Handback AG-BQ-STYLE-STEP2-VISUAL-20261203-E (Forge, static image gate, Packet E)

Task: AG-BQ-STYLE-STEP2-VISUAL-20261203-E · logical task BQ-STYLE-STEP2-20261203 · PR381 · product head ed11719a0d4f1811eba01f9526268df843de8a33 · evidence commit 88f863d462c7db47e33c712f8366a49a2cddfa9e.
Mode: read-only image assessment. No source, diff, shell or network used. Model/session/cost: unknown (no host evidence available to me).

## Actually inspected
Text: request.json, approved-spec.md, context.md, photo-manifest.json, AGENTS.md, CLAUDE.md, .claude/agents/coding-agent.md, governance/ergebnisverantwortung-und-kosten-2026-11-16.md.
Images (Read, original PNGs, all 28): E01, E02, E03, E04, E05, E06, E07, E08, E09, E10, E11, E12, E13, E14, E15, E16, E17, E18, E19, E20, E21, E22, E23, E24, E25, E26, E27, E28.
I did not independently verify sha256/bytes or the capture-source commit. Those are publisher provenance. Per the manifest, E09/E11/E13/E15 come from cf0ec00 (carried) and the others from 70a8cfd (carried). None are fresh ed11719 captures. I did not relabel them.

## Matrix (my image observations; app original vs mapped Peter reference)

| Case | 390 light | 390 dark | 1280 light | 1280 dark |
|---|---|---|---|---|
| menu (E01/E02, E03/E04, E05/E06, E07/E08) | PASS | PASS | PASS | PASS |
| full-name-child-popup (E09/E10, E11/E12, E13/E14, E15/E16) | PASS (obs. 1, 2) | PASS (obs. 1, 2) | PASS (obs. 1, 2) | PASS (obs. 1, 2) |
| family-form-error (E17/E18, E19/E20, E21/E22, E23/E24) | PASS (obs. 3) | PASS | PASS (obs. 3) | PASS |
| teacher-menu (E25/E02, E26/E04, E27/E06, E28/E08) | PASS | PASS | PASS | PASS |

### menu
- Header: "Elternbereich · Synthetic Child" on the left, with no ▾ (single child, static). "Hilfe" and "☰" are on the right. The ☰ button shows a focus ring, which is consistent with an open menu.
- Menu order: Evaluations & Aufgabensteuerung · ⚙️ Einstellungen · "Sprache" with Deutsch / English as words (Deutsch outlined as selected, no flags) · Über Big Quest · divider · Abmelden (set apart). This matches approved-spec §2 and the reference order.
- Big "Big Quest" title with motto is on the overview only. There is no "Hi, [Name]!" and no child line.
- The overview line "🎯 Aufgaben wählen Sie selbst · Anpassen ›" is present. The old header buttons, flags, ⚙ and Abmelden are gone from the header.
- Light and dark use the same card, button, border and divider primitives as the reference. In dark the text, outlines and focus ring are legible. 1280 is a narrower app shell (about 824px) than the reference (about 1248px), which is the intentional shell-width difference.
- Differences from the reference are intentional or out of scope: the reference shows demo cards (We did this at school, Jetzt sichern, ▾ with [Name]); the app shows sync status and ⓘ.

### full-name-child-popup
- Header button reads "Synthetic Surname ▾" with a focus ring, and the full name is used in the header. The list opens directly below the header inside the same card. Row buttons are full width, one row is outlined/focused, and the card has a bottom sync line. This matches the reference picker (button "[Name] ▾", rows "[Name]" / "[Name 2]") in form and in light/dark.
- Obs. 1 (non-blocking): the popup rows show account labels ("synthetic-child", "synthetic-sibling") while the header and the "Auf einen Blick · Synthetic" heading show name forms. The context says account labels are intentional fixture data, so I am not treating this as a defect. Atlas or the publisher should confirm that rows are meant to show account labels and not the full name.
- Obs. 2 (non-blocking): the row order differs by width. At 390 (E09, E11) it is sibling, child. At 1280 (E13, E15) it is child, sibling. The reference has the selected child first at both widths. The spec has no ordering rule, so this is not a gate. The publisher should say whether it is capture/fixture ordering and not unstable ordering in the app. This image set cannot decide that.

### family-form-error
- Page header is "Elternbereich · Synthetic Child" with Hilfe and ☰, and there is no big title. The "← Zurück" button is followed by the heading "➕ Kind anlegen".
- One card holds Vorname, then Benutzername with its helper text. The Benutzername field has a red border (plus focus ring). Directly under it, the red text "Dieser Benutzername ist schon vergeben. Bitte wählen Sie einen anderen." matches the spec wording exactly. Below that is the rule hint (3 bis 20 Zeichen…), then the primary "Kind anlegen" button.
- This is the same structure as reference p07 (card, label, field, error at the field, button). Dark has pink error text on dark and a light button, and both are legible.
- The extra "Benutzername vergeben" pill and the "✅ [Name] ist angelegt" card in the reference are demo content, intentionally absent from the app capture.
- Obs. 3 (cosmetic, non-blocking): in light, the focus ring dominates the red field border. The error remains clear because of the text beneath it.

### teacher-menu
- Menu order is Evaluations & Aufgabensteuerung · Sprache (Deutsch/English) · Über Big Quest · divider · Abmelden. There is no ⚙ Einstellungen entry, as required by spec §3. The header is the same as the parent header (Elternbereich · name, no ▾, Hilfe, ☰).
- The read-only note "Lehrkraft-Ansicht · nur lesend · Freigabe bis 10.12" is shown inside the card and is legible in all four captures.
- The reference is a parent menu. The teacher's differences (no ⚙, read-only note) are the intended ones.

## Residual corrections
None required for this static packet. Two questions go to the publisher or Atlas and are not gate failures: obs. 1 (row label source) and obs. 2 (row order by width).

## Limits (not covered here)
- The reference is the Peter default (02.12.) with demo text and data. Only the matched component and structure were compared.
- The images cannot prove keyboard, Escape or focus-return behavior, aria-expanded, computed contrast, 44px targets, navigation, permissions or storage, native share, real backups, physical devices, full CI, Peter acceptance, merge or deployment.
- Other packets were not assessed.
- I did not verify that the carried captures represent ed11719 behavior. That is publisher provenance, and the manifest says the final delta is a Settings-root change outside this packet.

## Verdict
For THIS static image packet only (menu, full-name-child-popup, family-form-error, teacher-menu; 390 and 1280; light and dark): **geprüft, in Ordnung** (visual comparison only). Functional, Sentinel/CI, Peter and merge gates remain separate and open. Next owner: Atlas.

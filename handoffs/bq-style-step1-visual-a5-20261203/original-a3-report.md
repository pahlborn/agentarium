# Handback · AG-BQ-STYLE-STEP1-VISUAL-20261203-A3 · Forge static visual comparison, pages 11–15

Evidence class: technical image comparison of public synthetic photos at product source 745515f, evidence commit baa4a48. I inspected the images only; no source was read.
Host-side facts are unknown to me: model, session, cost. I make no claim about them.
Read: AGENTS.md, CLAUDE.md, the coding-agent profile, criteria.md and photo-manifest.json. I did not read request.json or the governance cost file, so I do not claim to have read them.

## 1. Inspected images
All 31 PNGs were opened and viewed. None was unreadable.
- 20 comparison plates: pair-p{11..15}-{dark,light}-{390,1280}. These are derived plates, not app originals.
- 8 original app captures:
  - synthetic-p11-backup-preview-light-390-bottom
  - synthetic-p11-backup-preview-dark-1280-top
  - synthetic-p12-child-badges-dark-390-viewport
  - synthetic-p14-practice-manual-light-390-bottom
  - synthetic-p14-practice-manual-dark-1280-viewport
  - synthetic-p15-child-confirmation-light-390-viewport
  - synthetic-p15-child-confirmation-dark-1280-viewport
  - synthetic-p15-child-requested-dark-390-viewport
- 3 canonical reference originals: reference-p11-light-390, reference-p14-dark-1280, reference-p15-light-390.

Limits:
- The plates show only the top 900px of each app page.
- Lower content exists only in the 8 extra originals. It is not fully covered: there are no lower captures for p13, none for p12 at 1280, and none for p14 at 1280 light or 390 dark.
- I cannot see the p11 completed-backup state, p11 error states, p14 chips such as "Übungsstand", or p14 sheet result states. They are not shown in the supplied photos, so I do not count them as absent.

## 2. Verdict per page group and component

| Group | Result | Basis |
|---|---|---|
| Page titles, headings, fonts (Fredoka/Nunito, sizes) | PASS | p11–p15 at 390 and 1280. The h1 and card headings match the canonical roles. "Big Quest" and the child-home headings also match. |
| Cards, borders, radii, dark/light surfaces | PASS | All 20 plates. Card radius, border and surface colours match the reference in both themes. |
| Back-flow control ("‹ Einstellungen", "‹ Übersicht") | PASS | p11, p14. It matches the secondary pill recipe. |
| Primary/secondary controls (Jetzt sichern, Zurückspielen, Abbrechen, Evaluation übernehmen) | PASS_WITH_LIMITS | The variants and colours match. Note A applies. |
| Segmented Automatisch/Manuell | PASS | p14 1280 dark and light. The selected state matches the canonical segmented control. |
| Child practice tile "Practise Today" | PASS | p12, p13 and p15 at 390 and 1280. Title, subtitle, icon tile, radius and bottom edge match the canonical tile. The ▶️ marker is absent. That is a graphics difference, not demanded in STEP1. |
| Subject tiles and focus chips | BLOCKED, no counterpart | Documented limitation. They carry a consistent card, icon and pill look, and I did not invent a recipe. |
| Badge pills (p12) | PASS_WITH_LIMITS | The only app badge is the "Brave Spark" pill in synthetic-p12 (home view). It uses the canonical pill and border treatment. The compound badge-detail flow has no counterpart (documented limitation). |
| Quest cards with accent edge (p15) | PASS | The icon square, title and description match. The "New!" label and accent bottom edge match the reference. The Focus pill and "for a correct answer" line are real content with no counterpart. |
| Locked "Coming up" rows and "We did this at school!" pills | PASS | The dashed border, lock icon and outlined pill match in both themes. |
| Disclosure rows with toggle (p14 lower) | FAIL (D2) and known issue (D4) | The nested rows have a padding defect. The 390 label wrapping is the known issue. |
| Completed result states (green/amber) | BLOCKED | No completed-backup or completed-sheet state is visible, so I cannot judge the success or warning look. See D5. |
| Modal / confirmation (p15) | PASS_WITH_LIMITS | See D3. |
| Compact closed disclosures, long-page canvas | PASS_WITH_LIMITS | The visible rows are compact and the canvas is coherent in both themes. The lower extents are mostly not captured. |

## 3. Warranted defects (static only)

D1. p15 quest grid abuts the "Coming up" panel (low-medium, spacing).
- Evidence: pair-p15-dark-1280, pair-p15-light-1280, synthetic-p15-child-confirmation-dark-1280-viewport.
- Observed:
  - The bottom border of the last quest cards sits at about y=583. The "Coming up" panel border starts at about y=586, a gap of roughly 3px.
  - The accent edges of the cards visually merge into the panel.
  - The reference separates sections with the normal section gap.
- Criterion 5: spacing and borders.
- Minimal correction: apply the existing section or stack margin used between cards to the "Coming up" panel. No new component and no new words.

D2. p14 nested focus-topic rows have no horizontal padding (low-medium).
- Evidence: synthetic-p14-practice-manual-dark-1280-viewport, the expanded Maths group.
- Observed:
  - "Number Combinations" and "Word Problems" with their sub-lines sit directly on the left border, about 1px.
  - The separator lines run border to border.
  - The reference row list ("1 · Fokusthemen") uses about 13px inner padding.
- Minimal correction: give the nested row container the existing row/list padding recipe.

D3. p15 confirmation dialog (low).
- Evidence: synthetic-p15-child-confirmation-light-390-viewport, synthetic-p15-child-confirmation-dark-1280-viewport, reference-p15-light-390.
- Observed:
  - At 390 the dialog spans edge to edge (x≈0 to 390) with no side margin.
  - The only action "OK" is an outlined secondary button. In the canonical confirmation the single acknowledging action is a filled primary "OK".
- Minimal correction: use the existing primary variant for "OK", and give the 390 dialog the viewport side margin used elsewhere.
- The 1280 dark dialog is well centred and coherent. This is visual only. I cannot assess focus, keyboard or backdrop behaviour from photos.

D4. KNOWN, NOT ACCEPTED: p14 toggle state labels wrap (mobile).
- Evidence: synthetic-p14-practice-manual-light-390-bottom.
- Observed: "ein" renders as stacked letters "e / i / n" in the Deutsch and Library & Reading rows, and partly in the English row. Row titles also wrap.
- This is the issue stated as being corrected elsewhere. I do not accept it silently. I am not asking for different words, only the existing label/group recipe.
- Affected unreviewed areas: every p14 mobile row with on/off/partial labels, in both themes, other than the supplied light bottom capture, and any other page using the same labels.
- The 1280 dark photo shows correctly aligned "ein"/"aus" labels.
- It needs independent verification after the fix.

D5. p11 "Letzte Sicherung: noch nie" has no status emphasis (very low).
- Evidence: pair-p11-dark-390, pair-p11-light-390, pair-p11-dark-1280.
- Observed: the reference shows "noch nie" in amber/brown. The app shows it as plain text.
- This may be a data-state difference, not a missed primitive, because no other state is shown. I flag it but do not demand it.

D6. p11 restore preview has tight spacing (very low).
- Evidence: synthetic-p11-backup-preview-dark-1280-top, synthetic-p11-backup-preview-light-390-bottom.
- Observed:
  - The line "Der jetzige Stand wird ersetzt…" almost touches the "Zurückspielen / Abbrechen" buttons, with 1–6px of space.
  - The reference puts the block in a tinted panel with padding. The app uses the same tinted panel for the intro note, so the primitive exists.
- Minimal correction: put the restore preview into that panel, or add the same button margin.

D7. p14 1280 "Practise Today" heading (observation).
- Evidence: synthetic-p14-practice-manual-dark-1280-viewport, p14 1280 plates.
- Observed: about 35px of empty space appears between the heading and its "8 Aufgaben je Runde" line. The reference keeps them tight.
- I cannot tell from the photo whether it is a hidden element or margin.

Note A (not a defect):
- The app stretches primary and secondary buttons to full width in two columns (p11 at 1280, p14 evaluation button). The reference uses auto-width buttons.
- STEP1 is styling-only. This looks like existing layout. Changing it would be a layout redesign, not a missed primitive.

## 4. Intentional differences and limits (not defects)
- Header, flags and "?" controls, brand placement, and menu/child selection are STEP2.
- Numbered steps ("1 Übersicht"), "Hilfe", and "[Name]" wording, the new data/export location and external-exit copy are STEP2 or reference-only.
- Existing words, flows and synthetic data (names, counts, "Practise Today", "Hi there!") stay as they are.
- The native-checkbox and compound child subject-board/badge-detail items are documented gaps. Nothing was invented.
- The preserved Advent artwork appears unchanged.
- Functional claims (keyboard, focus, consent, storage, contrast measurement, clickable target sizes, innerText) are not inferred from the photos. The full-745 CI failure of 2 innerText assertions is outside this static review.

## 5. Overall static verdict (pages 11–15 only, 390/1280, light/dark)
Static result: PASS_WITH_LIMITS on typography, card, tile and control recipes. Three spacing/padding defects (D1, D2, D3) are warranted and should be fixed with existing recipes. D4 remains open until it is independently verified.

I do not give "geprüft, in Ordnung" yet. The assigned scope is not fully satisfactory, because D1 to D3 are visible in the supplied photos and the known D4 cannot be waived. If D1 to D4 are fixed and re-photographed, I can re-review those states.

No merge, deployment or customer approval is given. Next owner is Atlas for the correction and re-capture decision.

Cost/usage: unknown to me.

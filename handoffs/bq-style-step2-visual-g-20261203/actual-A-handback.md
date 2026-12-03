# Handback: AG-BQ-STYLE-STEP2-VISUAL-20261203-A (Forge / coding-agent)

Scope: static image comparison for packet A only (full-name-overview, subject-expanded, help, practice). PR381, product head ed11719, evidence commit 88f863d.
Read inputs: approved-spec.md, context.md, photo-manifest.json, request.json. Not read: AGENTS.md, CLAUDE.md, the profile file and the governance file. The task text carried the rule package.
Inspected images, each opened with Read: A01–A32, all 32.
No source, diff, shell or network was used. Model, session and cost: unknown, because no host evidence was available.

## Separation of evidence
- **My image observations:** everything in the matrix below.
- **Publisher provenance (Atlas/Codex, not checked by me):** capture source commits, hashes, the claim that the app originals are untouched, and the claim that the ed11719 delta only changes one Settings-root heading/scope. A01–A08 are carried from cf0ec00. A09–A32 are carried from 70a8cfd. None were captured at ed11719. Whether those pages are unaffected by the later delta rests on the publisher's statement alone.
- **Functional evidence:** none. This is not a keyboard, focus, computed-contrast or 44px-target check. It is also not a navigation or permission check, and not a CI result.

## Page/state matrix (app image vs mapped reference)

| Page | 390 light | 390 dark | 1280 light | 1280 dark |
|---|---|---|---|---|
| full-name-overview (A01–A08) | PASS | PASS | PASS | PASS |
| subject-expanded (A09–A16) | PASS | PASS | PASS | PASS |
| help (A17–A24) | PASS (visible part) | PASS (visible part) | PASS (visible part) | PASS (visible part) |
| practice (A25–A32) | PASS | PASS | PASS | PASS |

### Visible evidence
- **Header on all 4 pages, all 16 states:** the left side reads "Elternbereich · Synthetic Surname" on the overview and "Elternbereich · Synthetic Child" on the others. It is static text with no ▾, which matches the one-child rule. On the right there are "Hilfe" and "☰". There is no flag row, no ⚙, no Abmelden and no separate "Evaluations & Aufgabensteuerung" button in the header. This matches the reference layout (name left, Hilfe and ☰ right).
- **Overview (A01, A03, A05, A07):** "Big Quest" with the motto appears at the top of the page, above the header. There is no "Hi, [Name]!" and no child line. The calm line "🎯 Aufgaben wählt Big Quest automatisch · Anpassen ›" is present. Directly below it, "Noch keine Evaluation eingetragen. Evaluation übernehmen ›" is present. In A01 the second line wraps at 390 px and stays legible. The cards, spacing and dark palette match the reference language. The dark pictures show no unreadable text.
- **Subject-expanded (A09, A11, A13, A15):** the header is the same as on the other pages. There is no large title on this page, only "Maths · 5 von 10 Quests frei". The card, the disclosures "Details zum Übungsstand" and "So können Sie Synthetic Child helfen", and the buttons "Aufgaben ansehen" and "Übungsblatt" all render without clipping.
- **Help (A17, A19, A21, A23):** the header is correct. "👋 Erste Schritte" is shown as an open, collapsible section with a chevron, and its numbered steps are visible. The step "Evaluation übernehmen" is listed with a route to "Evaluation übernehmen" (A21, A23). No "📖 Leitgedanken" card is visible in the viewport.
- **Practice (A25, A27, A29, A31):** the header is correct, and the page title is "Evaluations & Aufgabensteuerung". The "Evaluations" card with the "Evaluation übernehmen" button and the "🎯 Aufgabensteuerung" card with the Automatisch/Manuell toggle are visible. In the dark pictures the primary button and the toggle stay readable.

### Deviations from the reference
Each has a reason and none is a required defect.
- The app shows a "🔄 Letzter Abgleich · ⓘ" row inside the header card, and the reference does not. The row is existing app data/sync status and the context allows real app fields. It is not part of the STEP2 header rule.
- The back buttons differ ("← Alle Fächer", "← Zurück" and "‹ Übersicht" in the app against "‹ Übersicht" in the reference). The words are original app words. The renaming work belongs to Paket 5.
- The app names the child "Synthetic Child" or "Synthetic Surname", while the reference shows the placeholder "[Name]" with ▾. The reference carries demo data, and ▾ is intentionally absent with a single child.
- The word differences (for example "Practise Today" against "Practice your skills", the step list, the subject text) and the page lengths are original words and data. The English text review is Paket 5.
- The app's help step routes at 390 are shown as a compact "Familie / Kind anlegen ›" pair, and the reference uses an underlined text link. This is a component difference in the original app and not a STEP2 rule.
- The reference shows banners ("[Name] meldet", "Tipp: Sichern") that the app fixture does not have. This is fixture data.

## Reference and scope limits
- **Help (BLOCKED sub-parts):** the fixed 900 px viewport shows only the top of the page. The second section "Kurz beantwortet" and the absence of the Leitgedanken card further down cannot be confirmed from these images. I did not infer them. The visible part (header, open "Erste Schritte", step route) is PASS. The full help acceptance for "Kurz beantwortet" as a separate collapsible section stays unproven in this static packet.
- The sections shown as expanded cannot show collapse behaviour, so that behaviour is unproven.
- A01–A08 and A09–A32 were captured at older commits (cf0ec00 and 70a8cfd). They are not captures of ed11719. This packet proves what the older captures show, plus the publisher's claim of an unchanged delta.
- The menu-open and exit-question states, the Family page, Settings, the new About page and the data screen are not in packet A, so I did not assess them.
- The synthetic data is intentionally labelled "Synthetic".

## Residual corrections
- None needed for the visible pages. These images show no defect that needs a code change.
- Open item for Atlas, not a defect: if "Kurz beantwortet" and the absent Leitgedanken card must be seen, request a full-height or scrolled help capture. Otherwise another gate has to cover that part.

## Verdict (this static packet only)
For the visible content of the 32 images in packet A (full-name-overview, subject-expanded, help, practice; 390 and 1280; light and dark): **geprüft, in Ordnung**, with the qualification that the lower half of the help page ("Kurz beantwortet", Leitgedanken) is not visible in these originals and remains BLOCKED for this packet.

This is not acceptance of functional behaviour, keyboard/Escape/focus, computed contrast, 44px targets, permissions, the other packets, full CI, Peter's test, merge or deployment.

Next owner: Atlas (decide on the help full-height capture; the Sentinel and CI gates remain separate).

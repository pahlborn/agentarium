# Agentarium working instructions

[Atlas-Entwicklungsleitfaden](https://github.com/pahlborn/agentarium/blob/main/ATLAS-ENTWICKLUNGSLEITFADEN.md) · [ATLAS-EL R03 vom 16.12.2026](https://github.com/pahlborn/agentarium/blob/26bc7fc687b1be84e3d17f30dbabedfeb1d06713/ATLAS-ENTWICKLUNGSLEITFADEN.md). Verbindlich für **alle bestehenden und künftigen Atlas-Projekte**, auch ohne Registereintrag oder eigenes Repository. Bei jedem Start und jeder Wiederaufnahme die aktuelle Fassung prüfen, im Projekt verankern und den tatsächlichen Zugriff jeder beauftragten Rolle nachweisen. Bei fehlendem Direktzugriff den geprüften Volltext mitgeben.

Der folgende Anhang am Dateiende enthält R03 für den Offline-Zugriff.


Peter’s decision of 2026-11-16 applies to Atlas and every agent: own the authorized outcome; diagnose problems, pursue safe mitigations and bring missing decisions to the proper owner instead of leaving a bare blocker. Formulate complete bounded tasks and verify actual inputs/execution paths before dispatch. Monetary/turn caps do not define task completion; the former USD5 approval threshold is superseded. Record actual available costs after runs for Cadence; do not invent missing values. Preserve checkpoints and handle real host limits without abandoning work or bypassing permissions. Read `governance/ergebnisverantwortung-und-kosten-2026-11-16.md`; no unlimited retries, substitution authority or runtime limit changes follow from this editorial rule.

The adopted contract is `governance/agentarium-rulebook-v1.4.md` and `governance/agentarium-process-v1.4.md` once this package is integrated. These instructions do not expand effective tool permissions.

Before every native dispatch/start/final journal batch, run `node .github/scripts/native-journal.cjs input.json` and pass only its validated `comments` arguments to the connected tool. Include the generated dispatch `instruction` in the real assignment. Follow `handoffs/AG-NATIVE-JOURNAL-001.md`; read back actual comments for task binding and idempotent reconciliation. A failed check produces no postable output.

Native ChatGPT assignments use the bounded own-status procedure in Rulebook §10 / Process §1 (16.11.2026): include actual own start/end reporting in the task, let Atlas publish the unchanged role-authored status as `reported_checkpoint`, and publish the terminal status plus final return before substantive review. This is not a host/runtime attestation or extra agent write permission. Lot remains excluded and Peter-started; existing host-observed relay reporting is unchanged.

Atlas works from the Process card. Cadence reads both documents in full. Other roles read the assignment first: it contains the three to five applicable rules in full, Rulebook §3, the role-profile reference and exact version. Load the complete documents only when assigned; load technical contracts as needed. Never claim to have read unavailable inputs.

Check the current task baseline and explicit decisions before work. Apply the assigned role's tool limits. Peter starts Lot exclusively; Lot builds only the monitor. Forge owns other assigned technical work, including the relay. Atlas owns coordination and completion. For material product work load `governance/product-development-practice-v1.md` as needed.

Peter’s latest explicit decision of 2026-11-15 supersedes earlier blanket substitution authority: replacements are permitted ONLY for a specifically evidenced technical problem AND after Peter has explicitly approved that particular replacement before dispatch or continuation. Atlas must ask with the problem/evidence, role/task, proposed actual substitute and scope. Do not infer approval from task/cost authorization, convenience, parallelism, a missing local connector alone or prior general permission. Preserve one active holder, truthful identities and independent checking. Existing replacements checkpoint safely and require specific approval before substantive continuation; no automatic follow-up runs. Regular Argus/Sentinel work is not substitution. Lot remains Peter-started. Load governance/vertretungen-freigabe-2026-11-15.md; no extra tools, budget or background execution are granted.

Bounded substitute profiles: `handoffs/AG-MON-VERTRETUNG-001-vertretungsprofile-v1.md`. The event contract is still the journal; a GitHub URL validates syntax, not its factual stop/checkpoint content.

<!-- ATLAS-EL:R03:BEGIN -->
# Atlas-Entwicklungsleitfaden

**Verbindliche Regeln für Produktziele, Entwicklung, Qualitätssicherung und Freigabe**

ATLAS-EL · R03 · 16.12.2026 · Entscheidung von Peter · Pflege durch Atlas · [Aktuelle Fassung](https://github.com/pahlborn/agentarium/blob/main/ATLAS-ENTWICKLUNGSLEITFADEN.md)

## Geltung für alle Atlas-Projekte

Dieser Leitfaden gilt ab sofort für jedes bestehende und künftige Atlas-Projekt, für alle koordinierenden und ausführenden Agenten, alle Teams und alle Arbeitsumgebungen. Das gilt auch für Einzelaufträge, externe Übergaben, andere Plattformen und Projekte ohne eigenes Repository, ohne Projektkarte oder ohne Eintrag im Projektverzeichnis. Die Zuständigkeit folgt dem Auftrag. Eine Liste von Projekten oder Teams begrenzt die Geltung in keiner Weise.

## Einstieg bei jedem Projektstart und jeder Wiederaufnahme

1. Der zuständige Atlas liest die aktuelle Fassung über die feste Adresse oben. Er hält im Projekt beim Auftrag die Leitfadenrevision und den permanenten Link mit Commit fest. Wo ein Projektstart dokumentiert wird, setzt er dort den Link zur aktuellen Fassung. Laufende Projekte übernehmen den Stand spätestens bei der nächsten Übergabe. Ein lokaler Verweis auf eine ältere Fassung löst einen Versionsvergleich aus.
2. Vor jeder Änderung prüft Atlas mit den Beteiligten die jüngsten Entscheidungen, den tatsächlichen Code, offene und integrierte Änderungen sowie den ausgelieferten Stand. Neuere Entwicklungen und bereits behobene Fehler ausdrücklich festhalten. Widersprüche vor der betroffenen Arbeit klären. Nur belegte Lücken beauftragen.
3. Atlas übergibt jeder Rolle den Versionsbeleg und die für sie geltenden Regeln im Wortlaut. Fehlt direkter Zugriff, legt er die geprüfte vollständige Fassung über einen erlaubten Weg bei. Eine mitgelieferte Kopie ist an ihren Quellstand gebunden. Bei Wechsel der Revision den Text erneut mit der Quelle vergleichen.
4. Bei Übernahme bestätigt die Rolle den tatsächlich gelesenen Stand und die für sie maßgebliche Vorgabe. Atlas prüft und dokumentiert den Empfang. Fehlenden Zugriff, unklare Ziele und widersprüchliche Vorgaben sofort melden. Atlas beschafft die fehlende Grundlage vor der betroffenen Änderung. Einen Link allein als ungeprüft behandeln.

**Vorlage für die Übergabe**

> Projekt und Auftrag … · ATLAS-EL Revision und Commit … · Quelle oder beigefügter Volltext … · Kapitel und Epic … · Zielrevision und Freigabe … · Story und Referenzstand … · Testfälle … · Empfang durch Rolle, gelesene Revision und maßgebliche Vorgabe … · offene Punkte …

## End-to-End-Prozess je Initiative

Jede Initiative (PI) beschreibt, welches Problem für wen gelöst wird und woran der Nutzen erkennbar ist. Mit der ersten Bearbeitung oder Wiederaufnahme dokumentiert der verantwortliche Atlas die Zielrevision, die Quelle der Entscheidung, das Startdatum der Arbeit und den fachlichen Ablauf vom auslösenden Ereignis bis zum beobachtbaren Ergebnis. Ruhende Initiativen erhalten diese Angaben bei Wiederaufnahme. Ab sofort gilt die Regel für alle Atlas-Projekte.

- Für jeden Schritt das verantwortliche Epic, die beteiligte Rolle und die Übergabe zum nächsten Schritt benennen. Übergreifende Abläufe dürfen auf bestehende Epics anderer Initiativen verweisen. Lücken und offene Entscheidungen mit Verantwortlichen ausweisen. Die eindeutige Zuordnung jeder Story und jedes Kapitels bleibt erhalten.
- Je Ablauf Hilfe, FAQ, Anwenderhandbuch und gegebenenfalls weitere relevante Referenzen mit Abschnitt und Fassung abgleichen. Abweichungen mit Verantwortlichen und Folgeschritt vermerken. Fehlt eine passende Referenz, den Grund benennen. Vorhandene Themen weiterführen, Doppelungen vermeiden.
- Den gesamten Ablauf über die Epic-Grenzen hinweg prüfen. Für jeden Ablauf mindestens einen Normalfall und einen Fehler- oder Ausnahmefall mit Ausgangsdaten, Schritten, Testumgebung, erwarteter Wirkung und Prüfnachweis festhalten. Bei nur einem Epic den gesamten Ablauf innerhalb dieses Epics prüfen. Die Abnahme der Initiative setzt den belegten Gesamtablauf voraus. Offene Abweichungen bleiben sichtbar.

## Verantwortung vor Entwurf und Abnahme

Jeder Auftrag benennt vor dem ersten Entwurf die verantwortliche Fachrolle. Atlas koordiniert, klärt den Auftrag und prüft das Ergebnis. Die beauftragten Fachrollen erarbeiten die Konzeption von Anfang an, insbesondere Nova für Gestaltung und Nutzerführung sowie LEXA für Sprache, Hilfe und Handbuch. Auch bei reinen Dokumentations- und Testarbeiten hält Atlas vor Vergabe knapp fest, welches Ziel gilt und warum der Beitrag dazu passt oder zunächst ins Backlog gehört.

Vor jeder Vorlage an Peter dokumentiert Atlas am tatsächlich vorgelegten Stand Zielprüfung, Fachautorschaft, Prüfung der Abnahmekriterien, erforderliche unabhängige Rückgaben und Status der Nacharbeit. Fehlende Prüfungen bleiben offen. Beim nächsten regulären Cadence-Review nach fünf abgeschlossenen Aufgaben diese fünf Nachweise und etwaige nötige Erinnerungen prüfen.

## Struktur jetzt, Ziele bei Bearbeitung

- Das Projekt ordnet seine Themenblöcke jetzt stabil ein. Eine Initiative bündelt fachlich zusammengehörige Epics. Ein Kapitel ist eine für Anwender erkennbare Einheit mit einer eigenen Fragestellung. Es verweist auf genau ein führendes Epic. Mehrere Kapitel können dasselbe Epic konkretisieren. Seiten, Sprachvarianten und Zustände sind Fundstellen. Die Zuordnung ist unabhängig von der Navigation.
- Bestehende Kennungen, Entscheidungen und Freigaben übernehmen. Nur bei tatsächlich bearbeiteten Kapiteln die Zielsetzung ausarbeiten. Für jedes andere Kapitel die Epic-Zuordnung und direkt am Kapitel den Status „Ziel vor Änderung dokumentieren“ zeigen. Keine leeren Stories und keine Ziele auf Vorrat.
- Vor Konzeption und Entwicklung die gültige Zielrevision, den Nutzen und die vorhandene Umsetzung prüfen. Jede ändernde User Story gehört genau einem Epic. Bei mehreren betroffenen Epics getrennte Stories miteinander verknüpfen. Ein technischer Arbeitsschritt ohne eigene Story wird der auslösenden Story zugeordnet. Reine Betriebsaufgaben ohne Produktänderung begründen ihren Umfang und nennen das Betriebsziel und den Prüfnachweis. Änderungen der angezeigten Auswahl oder Nutzerwirkung sind Produktänderungen.
- Jeder Auftrag nennt „Ziel unverändert“ mit Quelle oder die von Peter freigegebene Zieländerung. Bei Abweichung bestehendes Ziel, Anlass, neues Ziel, Auswirkungen auf Stories, Gestaltung und Tests dokumentieren. Erst nach Peters ausdrücklicher Freigabe mit Datum und Beleg gilt das neue Ziel. Bereits entschiedene Fragen nicht erneut vorlegen.
- Im versionierten Styleguide je bearbeitetem Kapitel Epic-Verweis, verbindlichen Zieltext mit Revision und Freigabequelle sowie Links zu Storys, Tests und Abnahme hinterlegen. Bei Projekten ohne Oberfläche dient die entsprechende fachliche Spezifikation als Referenz. Die Angaben aus einer Quelle pflegen.

## Version und Nachweis

Stabile ID und Revision getrennt führen. Für alle Änderungen an Anforderungen, Entscheidungen, Aufträgen, Entwürfen, Datenverträgen, Code, Prüfungen, Abnahmen und Auslieferungen Vorgänger, Datum, Verantwortlichen, Anlass, Änderung, Auswirkungen, Freigabestatus und unveränderlichen Beleg festhalten. Bestehende Versionierung verwenden. Frühere Stände erhalten. Bei Zieländerungen betroffene Nachweise neu bewerten.

Vor Vergabe und Abschluss prüft der zuständige Atlas den Zusammenhang von Kapitel, Epic, Zielrevision, Story, Akzeptanzkriterium und eindeutigem Testfall. Je Änderung konkrete Fälle für Zielerfüllung und den Vergleich mit der freigegebenen Styleguide-Ansicht vorsehen. Bei Oberflächen gleiche Daten und Zustände vergleichen. Den fachlichen Soll-Ist-Abgleich und die Gestaltung getrennt beurteilen. Regressionen eigenständig prüfen. Technische Arbeiten ohne sichtbare Oberfläche verwenden die passende Referenz und begründen deren Auswahl.

Jedes Urteil nennt Version, Commit, Prüfer, Soll, Ist, Belege und Grenzen. Fehlende Prüfung als ungeprüft oder blockiert ausweisen. Ein Nachweis gilt nur für den tatsächlich geprüften Umfang. Argus prüft unabhängig Zielbezug und Nachweise, Nova die Gestaltung, LEXA betroffene Texte, Sentinel Funktion und Regression. Atlas trägt die Verantwortung einschließlich Abgleich der Auslieferung. Die finale Anwenderabnahme durch Peter ersetzt keine dieser Prüfungen.

## Cadence

Eine Aufgabe hat teamübergreifend genau einen koordinierenden Atlas. Trigger im bestehenden Arbeitsregister mit projektübergreifend eindeutigem Schlüssel, Auslöser, Zeitpunkt, Beleg und Halter verfolgen. Bei der fünften abgeschlossenen Aufgabe, zweiter Nacharbeit, nötigem Nachfassen oder Nachrichtentransport durch Peter, Regelkonflikt, Blockade über einen Arbeitstag oder Liefer-PR über zwei Arbeitstage Cadence durch den zuständigen Atlas in derselben Sitzung beauftragen. Maßgeblich ist Process 1.4 §5, Montag bis Freitag in Europe/Berlin. Unbekannte Zähler offen ausweisen. Keine Doppelbeauftragung desselben Befunds, kein dauernder Prüfdienst und keine Pflichtprüfung durch Cadence pro Story.

Echten Empfang, Lauf, Bericht, Entscheidung, Verantwortlichen und spätere Wirksamkeitsprüfung am Originalbeleg dokumentieren. Bei nicht erreichbarer Rolle offen halten und Transportproblem nennen. Keine simulierte Rückgabe. Die Regel erteilt keine zusätzlichen Zugriffs- oder Veröffentlichungsvollmachten. Laufende Sitzungen bei der nächsten Übergabe auf die aktuelle Revision verweisen.

**Wirksamkeitsprüfung.** Beim nächsten realen Auftrag vor der Vergabe Zielbeleg und Story-Verweis nachweisen. Beim Abschluss fachliche und gestalterische Belege sowie unabhängige Regression getrennt vorlegen. Beim nächsten Auslöser genau einen belegten Cadence-Lauf ohne Erinnerung durch Peter prüfen.

## Änderungshistorie

- **R03 · 16.12.2026 · Atlas nach Peters Entscheidung.** End-to-End-Verantwortung je Initiative, Fachautorschaft und Zielprüfung für jede Auftragsart. [Vorgänger R02](https://github.com/pahlborn/agentarium/blob/0dfc67139e541221f3686f68c33b159e82002b89/ATLAS-ENTWICKLUNGSLEITFADEN.md). Keine neuen Zugriffsrechte.

- **R02 · 16.12.2026 · Atlas auf Weisung von Peter.** Zentraler Einstieg und verbindlicher Zugangsnachweis für alle Atlas-Projekte. Die fachlichen Vorgaben aus R01 bleiben erhalten. Ergänzt die Anwendung von Rulebook 1.4 §§ 1, 3, 5–8 und Process 1.4 §5. Bestehende Berechtigungen bleiben unverändert.
- **[R01 · 16.12.2026 · ursprüngliche Entscheidung](https://github.com/pahlborn/agentarium/blob/c9e47ecbafe42f3b0a1303dd598bcb05cc05b2e8/governance/atlas-zielbindung-2026-12-16-r01.md)** · Zielbindung, Nachweise, Versionierung und Einbeziehung von Cadence.

Bei jeder Fortschreibung die feste Adresse erhalten, Revision erhöhen, Vorgänger dauerhaft verlinken, Anlass und Auswirkungen dokumentieren und alle mitgelieferten Fassungen abgleichen.
<!-- ATLAS-EL:R03:END -->

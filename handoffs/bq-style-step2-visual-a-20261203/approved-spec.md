# Approved product requirements

Source: pahlborn/bis-school-app_src@4f7d55d2e3156d97d61b4fb9e78c48253b29cfb9, docs/konzept/auftrag-atlas-paket-s-teil3.md. Peter approved STEP2 and deputy. STEP1 is already merged.

## Schritt 2 · Aufbau des Elternbereichs umbauen

Aufbau wie im Styleguide (Seiten 1, 3, 6, 7, 11, 16 und Katalog) und im Backlog „Entschieden (Peter 03.12.)“.

1. **Kopfzeile auf jeder Elternseite:** links „Elternbereich · [Name] ▾“ (Kindauswahl), rechts „Hilfe“ und „☰“. Großer Titel „Big Quest“ mit Motto **nur auf der Übersicht**, ohne „Hi, [Name]!“ und ohne Zeile mit dem Kind (ersetzt G.4). Mit nur einem Kind zeigt „[Name]“ kein ▾ und öffnet nichts.
2. **Menü „☰“**, in dieser Reihenfolge: Evaluations & Aufgabensteuerung · ⚙ Einstellungen · Sprache „Deutsch / English“ als Wörter (gewählte markiert, keine Flaggen) · Über Big Quest · Abmelden (abgesetzt). EN: „Evaluations & Practice Settings“ · „⚙ Settings“ · „Language“ · „About Big Quest“ · Abmelden wie heute auf Englisch. Der bisherige Knopf „Evaluations & Aufgabensteuerung“, die Flaggen, „⚙“ und „Abmelden“ verschwinden aus der Kopfzeile. Bedienung wie im Styleguide: Tipp, Tastatur, Escape, Tipp daneben; Fokus zurück auf den Knopf; `aria-expanded`.
3. **Ansicht der Lehrkraft:** Kopfzeile gleich; im Menü nur, was die Lehrkraft heute sehen darf (kein ⚙). Was du dafür entscheiden müsstest, im PR nennen statt raten.
4. **Übersicht:** ruhige Zeile „🎯 Aufgaben wählt Big Quest automatisch · Anpassen ›“ (EN „🎯 Big Quest picks the tasks automatically · Adjust ›“) zu Evaluations & Aufgabensteuerung; bei Manuell sinngemäß „🎯 Aufgaben wählen Sie selbst · Anpassen ›“ (EN „🎯 You choose the tasks · Adjust ›“). Solange keine Evaluation eingetragen ist: „Noch keine Evaluation eingetragen. Evaluation übernehmen ›“ (EN „No evaluation added yet. Bring in an evaluation ›“), führt zu Evaluation übernehmen.
5. **Hilfe:** „👋 Erste Schritte“ und „Kurz beantwortet“ als getrennte, ein-/ausklappbare Abschnitte; „Erste Schritte“ beim Öffnen offen. Der Schritt „Evaluation übernehmen“ führt zu Evaluation übernehmen. Die Karte „📖 Leitgedanken von Big Quest“ entfällt hier.
6. **Rückfrage beim Verlassen von Big Quest** an jeder Stelle, die Big Quest verlässt (Sammlung im Backlog zu Seite 7): Überschrift nennt die Handlung, erster Satz „Sie verlassen Big Quest.“ (EN „You are leaving Big Quest.“), danach was geschieht, Knöpfe „Weiter“ / „Abbrechen“. Texte DE wie im Styleguide (`exitMessages`); dazu für Links in den Quellen: „Quelle öffnen“ · „Sie verlassen Big Quest. Die Seite öffnet sich im Browser.“ EN sinngemäß nach Textleitlinie, im PR auflisten. Die Rückfrage erscheint beim auslösenden Knopf, nicht als Fläche ohne Zusammenhang.
   *(Ergänzt am 03.12.2026 mit Peters Ja, auf Rückfrage von Atlas 1: Einladung und Kalender sichern bzw. teilen tatsächlich Dateien. Einladung: Überschrift und Knopf „Einladung sichern“ / “Save invitation”; Text „Sie verlassen Big Quest. Sie können die Einladung als Datei sichern oder über die Teilen-Funktion Ihres Geräts weitergeben.“ / “You are leaving Big Quest. You can save the invitation as a file or share it using your device.” Kalender: Überschrift bleibt „Kalenderdatei sichern“; Text „Sie verlassen Big Quest. Sie erhalten eine Kalenderdatei, die Sie in Ihrer Kalender-App öffnen können.“ / “You are leaving Big Quest. You will receive a calendar file that you can open in your calendar app.” Die Funktionen bleiben. Alle übrigen Stellen, die noch „E-Mail-Entwurf“ nennen (z. B. „Nicht dabei? …“ unter der Einladung, Hilfe, Handbuch-Notizen), werden angeglichen.)*
7. **Familie:** Liste „Kinder“ ein-/ausklappbar, beim Öffnen offen. **Kind anlegen auf einer Karte:** Vorname, darunter Benutzername, der sich beim Tippen des Vornamens von selbst füllt (Kleinbuchstaben, ä → ae, ö → oe, ü → ue, ß → ss, ohne Leer- und Sonderzeichen, höchstens 20 Zeichen), bis man ihn selbst ändert; Regeln für Benutzernamen wie heute. „Kind anlegen“ prüft wie heute; ist der Name vergeben, steht „Dieser Benutzername ist schon vergeben. Bitte wählen Sie einen anderen.“ direkt am Feld. Die Karte „✅ [Name] ist angelegt“ bleibt.
8. **⚙ Einstellungen:** Die Karte „Über Big Quest“ entfällt.
9. **Sicherung & Daten:** neuer Abschnitt „Daten exportieren und löschen“ mit dem, was heute unter „Über Big Quest“ dahinter liegt, unverändert in der Funktion. Verweise auf den alten Ort (Hilfe, Handbuch-Notizen, Texte) zeigen auf den neuen.
10. **Neue Seite „Über Big Quest“** (aus dem Menü): Beschreibung · Leitgedanken (Motto, „Big Quest unterstützt Familien beim Üben. Die Entscheidungen bleiben bei Schule, Eltern und Kindern.“, „Leitgedanken lesen ›“ zum bisherigen Ziel der Leitgedanken-Karte) · „Aufgaben für“ und Version mit „Nach neuer Version suchen“ · Datenschutz, Impressum, Hinweis zu Big Quest, „Daten exportieren und löschen ›“. Inhalte und Funktionen wie heute, nur am neuen Ort.
11. Version **0.165.0-beta**.

## Nicht in diesem Teil

- Umbenennungen und englische Textdurchsicht: Paket 5. Quest-Karte und Belohnungen: Paket 4.
- Prüfung „nur Lehrkräfte und der Admin“ bei der Freigabe: Sicherheitsauftrag A17.
- Punkte für V2 (Wechsel der Jahrgangsstufe, Evaluation übernehmen rechtlich, Adventskalender abschaltbar).
- Dateien unter `styleguide/` und `docs/styleguide/` (Atlas 2).
- Veröffentlichung: nur nach Peters Ja über seinen lokalen Chat, auf dem Testsystem. Nichts kommt in die App der Kinder vor Peters Test und dem Test mit einer echten älteren Sicherung.

## Abnahme (je Schritt)

- Alle bestehenden Tests grün, keiner abgeschwächt. Neue Tests mindestens für: Farbmodus nach Gerät; Tippflächen ≥ 44 × 44 px außer Textlinks im Fließtext; Kontrast in hell und dunkel (Schritt 1). Menü und Kindauswahl per Tastatur und Escape, Fokus zurück; Menü der Lehrkraft-Ansicht ohne ⚙; Zeile „Aufgaben wählt …“ bei Automatisch und Manuell; Hinweis ohne Evaluation; Rückfrage an jeder Stelle, die Big Quest verlässt; Benutzername aus dem Vornamen, nach eigener Änderung unverändert, vergeben am Feld; „Daten exportieren und löschen“ am neuen Ort funktioniert; Seite „Über Big Quest“ (Schritt 2).
- **Bildvergleich:** jede geänderte Seite der App neben der Styleguide-Seite in „Auswahl Peter“, hell und dunkel, 390 und 1280 px; dazu Menü offen und Rückfrage offen. Abweichungen je Seite mit Grund.
- Release-Hinweis EN und DE, Eintrag in `docs/konzept/handbuch-notizen.md`, Funktionsliste im Backlog angleichen. Nach Schritt 2: Prüfliste für Peters Test von Paket 3 und Teil 3 zusammen (höchstens 12 Punkte).
- Eigener Zweig je Schritt, PR gegen `main`. **Reihenfolge beim Merge:** Erst prüft Claude und meldet „geprüft, in Ordnung“. Danach gibt Peter das Merge-Ja.
- Bei Unklarheiten nicht raten, sondern nachfragen.

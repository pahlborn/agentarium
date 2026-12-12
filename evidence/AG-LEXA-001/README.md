# LEXA · Redaktion und Sprache

12.12.2026 · Atlas0-BQ auf Peters einmalige Freigabe für diese Monitoränderung. Ausgangspunkt e21376c, Rulebook und Process 1.4. Lot wurde nicht gestartet. Änderungen an der Anwendung Big Quest sind nicht enthalten.

## Rolle und Platz

LEXA übernimmt projektübergreifend Produkttexte, Anleitungen, Lokalisierung, Glossare und Sprachleitfäden. Atlas liefert die fachlichen Grundlagen und prüft die Bedeutung. Nova stimmt Darstellung und Textlänge mit LEXA ab. Entwicklung integriert, Argus oder Sentinel prüfen unabhängig. Peter entscheidet über grundsätzliche Freigaben.

Die Kennung lexa sitzt bei 45° zwischen Nova und Atlas. Bestehende Winkel und individuell gespeicherte Plätze bleiben erhalten. Die Rolle Redaktion hat einen eigenen Steckbrief und eine zeilenförmige Bewegung bei gemeldeter Arbeit. Die historischen Demostücke bleiben unverändert.

## Archivspur Big Quest

Projekt big-quest · Lauf BQ-LEXA-001 · Auftrag BQ-LEXA-001-ED1 · Textentwürfe an Atlas zurückgegeben. Ende der redaktionellen Aufgabe am 12.12.2026 um 12:41:24 UTC. Keine Abnahme von Produkttexten oder Veröffentlichung. Die lokale Quellkopie der Redakteurin war 0.166.4-beta. Die Aufgabe verwendete zwei vorgegebene Sachverhalte, keine Versionsprüfung der Anwendung.

| Station | Journal |
|---|---|
| Übergabe | [7651740386](https://github.com/pahlborn/agentarium/issues/147#issuecomment-7651740386) |
| Auftrag | [7651741559](https://github.com/pahlborn/agentarium/issues/147#issuecomment-7651741559) |
| Eigene Startmeldung | [7651752874](https://github.com/pahlborn/agentarium/issues/147#issuecomment-7651752874) |
| Lieferung | [7651763769](https://github.com/pahlborn/agentarium/issues/147#issuecomment-7651763769) |
| Rückgabe | [7651764627](https://github.com/pahlborn/agentarium/issues/147#issuecomment-7651764627) |

Die Meldungen sind reported_checkpoint. Für den lokalen Archivtest wurden die fünf zurückgelesenen Einträge mit einem isolierten GitHub-Nachbau in Chromium abgespielt. Das Projekt Big Quest zeigte fünf von fünf Ereignissen. Die Verbindungsanzeige im Bild gehört zum lokalen Test. Keine Live-Sitzung von Peter und keine Produktionsverbindung.

![Steckbrief bei der lokalen Wiedergabe in 820 × 1180](steckbrief.png)

## Erneute Prüfung

- Mit Node 24 im Stammverzeichnis `node .github/scripts/test-native-journal.cjs` ausführen. 28 Prüfungen bestanden. Das Werkzeug liest das aktive Ziel aus journal/quellen.json. Der Prüfkontext enthält URL und eine lokale Basisadresse für den bestehenden Adapter.
- Mit Playwright und Chromium `node tests/AG-LEXA-001-browser.cjs` ausführen. CHROMIUM_PATH kann die ausführbare Datei vorgeben. Beide Ansichten bestanden je vier Touch-Prüfungen mit 1366 × 768, 820 × 1180, 1180 × 820 und 390 × 844. Kontrolliert werden Platz, Überschneidungen des Namens mit anderen Namen, Öffnen und Schließen des Steckbriefs und die Bildschirmgrenzen. Der Test lädt nur lokale Dateien.
- Die Touchprüfung zeigte ein zusätzliches mouseleave nach dem Tippen. Beide Ansichten verwenden für das Einblenden per Maus nun Zeigerereignisse mit Prüfung des Eingabegeräts. Die Position des Steckbriefs wird horizontal begrenzt.

Kein Nachweis auf physischem iPad oder in Safari. Keine Aussage über die Vollständigkeit des gesamten historischen Journals.

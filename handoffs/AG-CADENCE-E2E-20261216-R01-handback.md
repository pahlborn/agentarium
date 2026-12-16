CADENCE_REPORT – AG-CADENCE-E2E-20261216-R01 (Rulebook/Process 1.4, Commit 33cff58)

**Einstufung:** Prozessbefund. Teilweise BLOCKED, mittlere Dringlichkeit.

**Beobachtungen**
- ATLAS-EL R03 lag mir nicht vor. README.md verweist nur auf R02 (0dfc671, Stand 16.12.2026). Die Handoff-Datei, AGENTS.md und CLAUDE.md fehlten im Arbeitsbereich. Ob R03 Peters Auftrag umsetzt, kann ich deshalb nicht beurteilen.
- Die beiden Fehler sind Atlas-Berichte; Originalbelege habe ich nicht gesehen. Bestehende Regeln decken beide Fälle ab:
  - Rulebook §2 Nr. 6: Atlas übernimmt keine Fachrolle stillschweigend.
  - Process „Who does the work“: Nova ist für Erlebnisfragen zuständig, Archibald für Unklarheiten.
  - Process §3: Atlas prüft jede neue Eingabe gegen das Ziel, „every time“. Reine Dokumentation ist davon nicht ausgenommen.
- Nach §7 liegt also ein Anwendungsfehler vor, kein Textfehler.
- Vermutung, noch zu bestätigen: Die Definition „small task“ (keine Wirkung auf Peters Gerät, kein Merge, keine zweite Rolle) lässt sich bei reiner Dokumentation als Freibrief lesen.

**Unsicherheiten:** R03-Text, Liste der Initiativen und Kosten sind unbekannt.

**Korrekturen**
1. **Mindestnachweis pro Initiative** (Atlas)
   - Ziel mit Nutzerproblem und Wertbeleg.
   - Startdatum.
   - Ein End-to-End-Nutzerablauf mit beobachtbarem Ergebnis.
   - Zuordnung jedes Ablaufschritts zu einem Epic; Lücken werden benannt.
   - Abgleich mit Hilfe und Handbuch: Abschnitt und Version oder „Abweichung: Verantwortliche/r“.
   - Mindestens ein epicübergreifender Abnahmetest je Ablauf: Normal- und Fehlerfall, mit festgelegter Testoberfläche.
   - Bestehende Initiativen ergänzen nur diese Angaben, und zwar beim nächsten Start oder bei der Wiederaufnahme. Kein rückwirkender Pflichttext; ruhende Initiativen bleiben unverändert.
2. **Fachautorschaft von Anfang an** (Atlas)
   - Jeder Aufgabeneintrag nennt vor dem ersten Entwurf die fachliche Autorin oder den fachlichen Autor.
   - Fachlich ist alles, was Nutzererlebnis, Anforderungen oder Inhalte von Hilfe und Handbuch über Redaktion hinaus verändert.
   - Atlas koordiniert und prüft. Vor jeder Vorlage an Peter vermerkt er: Ziel geprüft, Abnahmekriterien geprüft, Autor/in benannt.
3. **Zielprüfung auch bei reiner Dokumentation**: Eine Zeile im Format „passt/Backlog + Grund“ ist Pflicht.

**Nutzen/Kosten:** Wenig Text, weniger Nacharbeit, keine neue Regel. Etwas mehr Zeit bis zur ersten Fassung.

**Nächste Entscheidung**
- Peter und Atlas legen den R03-Wortlaut fest. Der Wortlaut ist eine wesentliche Prozessänderung.
- Atlas schickt mir den R03-Volltext und die Originalbelege zu beiden Fehlern über die Relay-Verbindung.

**Wirksamkeitsprüfung**
- Zeitpunkt: mein nächster Review-Lauf nach fünf abgeschlossenen Aufgaben.
- Kriterien: Alle fünf Aufgabeneinträge nennen vor dem Entwurf eine Fachautorin oder einen Fachautor, enthalten eine Zielprüfung (auch bei Dokumentation) und einen Prüfvermerk von Atlas. Peter muss null Mal erinnern.
- Abschluss: Bis dahin bleibt der Status „pending“. Wortlaut allein ist kein Wirkungsnachweis.
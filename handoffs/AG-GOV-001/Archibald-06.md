**AG-GOV-001 R01 · AG-GOV-001-06 · Archibald · SA_READY (nur Analyse)**

**Lektüre und Vorbefassung:** Ich habe target/README.md und trusted/AGENTS.md vollständig gelesen, einschließlich ATLAS-EL R03 im Anhang. Die Angaben zu Stand 26bc7fc und Profilstand 6b321cd stammen aus dem Text und der Auftragsangabe. Prüfsummen habe ich nicht nachgerechnet. Eine Vorbefassung mit AG-GOV-001 ist in dieser Sitzung nicht belegt. Frühere Beteiligung kann ich nicht prüfen. Maßgeblich waren Rulebook §3 und §9 sowie R03, Abschnitte „Einstieg“ und „Version und Nachweis“.

**Befund aus den Belegen:** AG #135 und #154 zeigen wiederholtes Nachfassen durch Peter und eine fehlgeschlagene Übergabe trotz fachlichem Ergebnis. Laut J01 sind alle drei main-Branches ungeschützt und es gibt keine Rulesets. Die Regeln liegen also bisher nur als Text vor und werden nicht technisch erzwungen.

**Empfehlung A: eine Auftragsakte auf GitHub plus eine automatische Prüfung**
- **Auftragsakte:** Jeder Auftrag bekommt in GitHub eine versionierte Akte. Darin stehen: Kennung und Revision, Ausgangs-Commit, Regelstand, ein Halter, Status (vergeben → angenommen → zurückgegeben → geprüft → abgeschlossen), Rückgabe-Link mit SHA-256, offene Punkte und Freigabebeleg.
- **ChatGPT Pro bleibt:** Peter spricht weiter direkt mit Atlas. Verbindlich ist aber nur, was in der Akte steht, nicht der Chatverlauf.
- **Automatische Prüfung:** Ein GitHub-Check ohne Sprachmodell prüft Pflichtfelder, Statusübergänge und den Hash der Rückgabe. Er prüft auch, ob eine Freigabe von Peters Konto stammt, und meldet Aufträge, die zu lange liegen.
- **Peters Ansicht:** Peter sieht nur Ausnahmen: blockiert, zu lange offen, wartet auf Freigabe.

**Alternativen:**
- **B, nur Regeltexte (heutiger Stand):** am billigsten, aber nicht erzwingbar. Genau so ist das Nachfassen entstanden.
- **C, eigener Orchestrator mit Hooks oder App-Identitäten:** am stärksten, aber dass diese Funktionen verfügbar sind, ist nicht belegt.

**Notwendige Anforderungen:**
1. **Auftragsstand:** Ein neuer Atlas kann nach Kontext- oder Agentenwechsel allein aus der Akte weiterarbeiten.
2. **Rechte:** Wer schreibt, prüft nicht selbst. Atlas darf den Check nicht abschalten. Agenten erhalten nur die nötigsten Rechte.
3. **Freigaben:** Nur ein Kommentar oder Review von Peters eigenem Konto gilt, jeweils mit festem Bezug. Atlas kann eine Freigabe nur melden, nicht ersetzen.
4. **Rückgaben:** Das Original bleibt unverändert und ist per Hash gesichert. Die Übergabe wird getrennt vom fachlichen Ergebnis bewertet (vgl. #154).
5. **Ausfall und Erholung:** Bei zu langer Laufzeit kommt eine Warnung statt behaupteten Fortschritts. Es gibt einen letzten Zwischenstand, einen eindeutigen Halter und Fortsetzung ohne Doppelvergabe.

**Wer kontrolliert Atlas?**
- **Erzwingung:** Branch-Schutz und Pflicht-Checks. Das setzt Admin-Rechte voraus, die bisher nicht belegt sind.
- **Nachweis:** Argus prüft risikobasiert und unabhängig. Cadence prüft bei den festgelegten Auslösern.
- **Peter:** nur Freigaben auf Epic-Ebene und Ausnahmen.

Was Atlas über sich selbst sagt, ist ein Bericht, kein Beweis.

**Starke Annahmen:** GitHub bewahrt die Historie auf und zeigt verlässlich, wer einen Kommentar geschrieben hat. Pflicht-Checks lassen sich aktivieren.

**Schwache Annahmen:**
- ChatGPT-Anweisungen werden tatsächlich geladen.
- Atlas' Statusmeldungen stimmen mit seinem Handeln überein.
- Hooks, App-Identitäten und ein vollständiger Export der privaten Anweisungen sind verfügbar.

**Minimaler Machbarkeitstest** (Durchführung durch Forge, technisch separat):
1. Ein echter kleiner Auftrag läuft vollständig durch die Akte.
2. Ein absichtlich fehlendes Feld lässt den Check fehlschlagen.
3. Eine von Atlas geschriebene „Freigabe“ wird abgelehnt.
4. Eine neue Atlas-Sitzung setzt den Auftrag nur aus der Akte fort.
5. Gezählt wird, wie oft Peter eingreifen muss, verglichen mit dem belegten Ausgangsfall.

**Offen:**
- **Branch-Schutz:** Admin-Rechte und Kosten bleiben offen. Entscheidung durch Peter, vorbereitet von Atlas.
- **Vergleich der Leitfadenfassungen:** Ob R03 vom Stand 26bc7fc an 6b321cd noch gilt, prüft Atlas.

**Nächster Schritt:** Atlas entscheidet über Variante A und beauftragt Forge mit dem Machbarkeitstest.

**Kosten und Verbrauch:** nicht bekannt.
# SPE Lunchfinder – verbindliche Projektregeln

Stand: 2026-12-01 · Dokumentfassung 0009
Quellen: E-002, E-004, E-012 und E-013 in IDEEN.md. Die Regeln gelten für Arbeit am SPE-Lunchfinder-Projekt.

## G-01 – Neue Funktionen nur nach Rücksprache beziehungsweise Auftrag

Nutzervorgabe: „Eigenständig funktionen hinzufügen ohne zu fragen“ darf nicht passieren.

Ein ausdrücklicher Umsetzungsauftrag erlaubt die darin enthaltenen Änderungen. Eine Ideensammlung wird als Anforderung beziehungsweise Wunsch dokumentiert; sie ist insbesondere bei offenen Alternativen keine pauschale Freigabe für beliebige neue Produktfunktionen. Zusätzliche Funktionen außerhalb eines konkreten Auftrags werden zuerst vorgeschlagen. Eine Designüberarbeitung ist keine Freigabe für zusätzliche Such-, Daten- oder Spielfunktionen.

Eine bereits erteilte, passende Freigabe muss nicht erneut eingeholt werden. Der Umfang und sein Beleg werden im Änderungsverlauf festgehalten.

## G-02 – Bestehende Elemente schützen

Nutzervorgabe: „Hinzugefügte elemente löschen oder verändern“ darf nicht eigenständig passieren.

Vorhandene Inhalte, Bedienelemente, gespeicherte Nutzernotizen und Funktionen bleiben außerhalb des beauftragten Änderungsumfangs erhalten. Ausdrücklich angefragte Änderungen dürfen umgesetzt werden. So erlaubte E-003 die visuelle Überarbeitung, nicht die Entfernung von Filtern oder eine Umdeutung von Restaurantdaten.

E-004 erlaubt ausdrücklich das fortlaufende Überarbeiten der aktuellen Projektdokumente. Frühere Originalbeiträge und archivierte Vollversionen werden dabei bewahrt. Eine dokumentarische Statuskorrektur darf keine alte Nutzeräußerung umschreiben.

## G-03 – Keine falschen Restaurantinformationen

Nutzervorgabe: „Falsche Informationen zu restaurants angeben“ darf nicht passieren.

- Restaurantangaben nicht erfinden oder ungestützt vervollständigen.
- Unbekannte Werte ausdrücklich als unbekannt behandeln.
- Beispieldaten erkennbar vom Echtbetrieb trennen; keine fiktiven Kontaktaktionen aktivieren.
- Luftlinie nicht als Fahrstrecke oder Fahrzeit darstellen.
- Reservierungsart, Auslastung und tatsächlich verfügbare Tische getrennt behandeln.
- Bewertungen und historische Rezensionen nicht zu einer aktuellen Tischzusage umdeuten.
- Parkmöglichkeiten nicht mit aktuell freien Parkplätzen gleichsetzen.
- Persönliche Empfehlungen und die Identität eines SPE-Mitarbeiters nicht ungeprüft als verifiziert ausgeben.
- Bei späteren echten Daten Herkunft und Aktualität für die jeweilige Aussage berücksichtigen.

## G-04 – Aktive Filter vollständig einhalten

Nutzervorgabe: „Trotz eingestelltem Filter nicht passende treffer anzeigen“ darf nicht passieren.

Aktive Filtergruppen werden gemeinsam angewandt. Die bewusst auswählbaren Quellen dürfen innerhalb der Quellenwahl als ODER wirken. Ein Restaurant außerhalb einer gesetzten Grenze wird nicht als normaler Treffer angezeigt. Eine zusätzliche Karte muss dieselbe gefilterte Menge verwenden.

Bei Ernährungsfiltern muss jede gewählte Option durch die Daten gestützt sein. Angaben zu glutenfreien Optionen sind keine Zusicherung der Zubereitung für Menschen mit Zöliakie.

Fehlt die Information zur Erfüllung eines aktiven harten Filters, darf der Treffer nicht als bestätigt passend gelten. Filter werden nicht automatisch gelockert; Entfernungen und Zeitgrenzen werden nicht heimlich erhöht. Es dürfen null Treffer entstehen. Eine spätere alternative Darstellung von unsicheren Treffern wäre eine zusätzliche Produktentscheidung und ist derzeit nicht freigegeben.

## G-05 – Vollständige Dateien statt Gesprächszusammenfassungen

E-004 verlangt Artefakte wie Ideen, Vision und Spezifikation als Dateien im Projektverlauf sowie deren fortlaufende Pflege.

- Originalideen vollständig mit Quellen-ID in IDEEN.md sichern.
- Die aktuellen Dokumente enthalten die jeweils vollständige Fassung, nicht bloß ein Änderungsdelta oder einen Link in den Chat.
- Wünsche, Interpretationen, offene Fragen, Freigaben, vorhandene Implementierung und vorgeschlagene Technik getrennt kennzeichnen.
- Relevante Änderungen im selben Arbeitsgang in allen betroffenen Dokumenten nachführen.
- Vorhandene historische Vollversionen nicht überschreiben. Nach einer inhaltlichen Dokumentrevision einen neuen vollständigen Versionsstand anlegen.
- Im VERLAUF.md Quelle, Umfang, betroffene Dateien, Ergebnis und Prüfstand festhalten.
- Aussagen über Prüfungen präzise halten: Daten-/Logikprüfungen, simulierte DOM-Prüfungen und tatsächliche Browserprüfung sind unterschiedliche Nachweise.
- Originalbeiträge, in denen etwas noch eine Alternative war, nicht rückwirkend zu einem Beschluss erklären.

Die Pflege erfolgt bei den jeweiligen Arbeiten im Projekt. Sie ist keine Zusage eines unbeaufsichtigten Hintergrunddienstes oder einer automatischen Erkennung beliebiger externer Dateiänderungen.

## G-06 – Keine kostenpflichtigen Anbindungen

Nutzervorgabe E-012: „ok keine kosten, wichtig!“

Keine kostenpflichtigen APIs, Abonnements oder Abrechnungsaktivierungen für diese Anwendung einrichten oder verwenden. Ein kostenloses Startguthaben oder Freikontingent mit möglicher späterer Abrechnung erfüllt diese Vorgabe nicht. Die interne Restaurantsuche verwendet die vorhandenen öffentlichen OSM-Dienste ohne API-Schlüssel. Kostenpflichtige Erweiterungen sind nicht freigegeben.

## Reihenfolge bei Widersprüchen

Aktuelle ausdrückliche Nutzeranweisungen sind maßgeblich. Bei Unklarheit ist die betroffene Änderung vor der Umsetzung zu klären. Ältere Spezifikationen, technische Vorschläge oder eine bereits vorhandene Implementierung sind kein Beleg für eine neue Freigabe. Die Klärung wird anschließend in den Artefakten dokumentiert.

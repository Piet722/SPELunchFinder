# SPE Lunchfinder – verbindliche Projektregeln

Stand: 2026-12-02 · Dokumentfassung 0019
Quellen: E-002, E-004, E-012, E-013 und E-017 in IDEEN.md. Die Regeln gelten für Arbeit am SPE-Lunchfinder-Projekt.

## G-01 – Neue Funktionen nur nach Rücksprache beziehungsweise Auftrag

Nutzervorgabe: „Eigenständig funktionen hinzufügen ohne zu fragen“ darf nicht passieren.

Ein ausdrücklicher Umsetzungsauftrag erlaubt die darin enthaltenen Änderungen. Eine Ideensammlung wird als Anforderung beziehungsweise Wunsch dokumentiert; sie ist insbesondere bei offenen Alternativen keine pauschale Freigabe für beliebige neue Produktfunktionen. Zusätzliche Funktionen außerhalb eines konkreten Auftrags werden zuerst vorgeschlagen. Eine Designüberarbeitung ist keine Freigabe für zusätzliche Such-, Daten- oder Spielfunktionen.

E-018 beauftragt das eigenständige Minispiel Tablett-Tour. E-022 beauftragt ein weiteres Spiel über „Spielpause“. E-023 beauftragt größere Abstände, eine höhere Schwierigkeit, Boosts, Sammelstücke und Hindernisse in diesem Spiel. E-024 beauftragt eine Spieleseite, 10 bis 12 zusätzliche Minispiele und größere Spielfenster. E-025 beauftragt eine grafische und animierte Ausgestaltung der Minispiele. E-026 beauftragt mehr Spiele mit Schwerpunkt auf Action und Geschick. Neue Spielfunktionen über den dokumentierten Umfang hinaus fallen unter die bestehenden Freigaberegeln.

Eine bereits erteilte, passende Freigabe muss nicht erneut eingeholt werden. Der Umfang und sein Beleg werden im Änderungsverlauf festgehalten.

## G-02 – Bestehende Elemente schützen

Nutzervorgabe: „Hinzugefügte elemente löschen oder verändern“ darf nicht eigenständig passieren.

Vorhandene Inhalte, Bedienelemente, gespeicherte Nutzernotizen und Funktionen bleiben außerhalb des beauftragten Änderungsumfangs erhalten. Ausdrücklich angefragte Änderungen dürfen umgesetzt werden. So erlaubte E-003 die visuelle Überarbeitung, nicht die Entfernung von Filtern oder eine Umdeutung von Restaurantdaten.

E-017 verlangt eine ausdrückliche Nutzerfreigabe, bevor eine bestehende Funktion entfernt, deaktiviert oder über ihren letzten Bedienweg unerreichbar gemacht wird. Ein allgemeiner Änderungs- oder Designauftrag reicht dafür nicht aus. Die konkrete Freigabe wird im Änderungsverlauf erfasst.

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
- Vorhandene historische Vollversionen nicht überschreiben. Für jede Projektänderung einen neuen vollständigen Versionsstand anlegen. Bei Änderungen an Anwendungs-, Konfigurations-, Start- oder Prüfdateien den vollständigen Projektquellstand mit benötigten Assets und SHA-256-Prüfsummen unter anwendung/ ablegen. Reine Dokumentstände können auf den letzten bytegleichen archivierten Anwendungsstand verweisen. Persönliche Laufzeitdaten, Zugangsdaten und Caches bleiben außerhalb des Archivs.
- Im VERLAUF.md Quelle, Umfang, betroffene Dateien, Ergebnis und Prüfstand festhalten.
- Aussagen über Prüfungen präzise halten: Daten-/Logikprüfungen, simulierte DOM-Prüfungen und tatsächliche Browserprüfung sind unterschiedliche Nachweise.
- Originalbeiträge, in denen etwas noch eine Alternative war, nicht rückwirkend zu einem Beschluss erklären.

Die Pflege erfolgt bei den jeweiligen Arbeiten im Projekt. Sie ist keine Zusage eines unbeaufsichtigten Hintergrunddienstes oder einer automatischen Erkennung beliebiger externer Dateiänderungen.

## G-06 – Keine zusätzlichen Kosten

Nutzervorgabe E-012: „ok keine kosten, wichtig!“

Keine kostenpflichtigen APIs, Abonnements oder Abrechnungsaktivierungen für diese Anwendung einrichten oder verwenden. Ein kostenloses Startguthaben oder Freikontingent mit möglicher späterer Abrechnung erfüllt diese Vorgabe nicht. Die interne Restaurantsuche verwendet die vorhandenen öffentlichen OSM-Dienste ohne API-Schlüssel. Die Regel aus E-017 gilt auch für neue Lizenzen, Hosting, kostenpflichtige Prüfwerkzeuge und andere projektbedingte Ausgaben. Vor einer neuen externen Nutzung die Konditionen für den geplanten Einsatz prüfen. Bei unklaren Kosten den betreffenden Schritt aussetzen.

## G-07 – Unabhängige Regelprüfung

Bei jedem Änderungsauftrag setzt der Hauptagent einen eigenständigen Sub-Agenten für eine lesende Abschlussprüfung ein. Die Prüfung umfasst Kosten, Versionsarchiv, Funktionsbestand und Freigaben, rechtlich relevante Änderungen sowie die Durchführung und Dokumentation der unabhängigen Prüfung selbst. Der Prüfer benennt pro Regel Nachweise oder offene Punkte. Er editiert keine Projektdateien und erteilt keine Nutzerfreigabe.

Der Hauptagent hält das Ergebnis im Änderungsverlauf oder im Prüfprotokoll des neuen Versionsstands fest. Bei Einwänden korrigiert er den Stand und lässt die betroffenen Punkte erneut prüfen. Ist die Delegation technisch nicht verfügbar, meldet er die unabhängige Prüfung als offen. Der Auftrag startet die Prüfung für die jeweilige Projektänderung.

## G-08 – Rechte, Datenschutz und externe Dienste

Vor einer betroffenen Änderung prüfen, ob Rechte an Code, Texten, Bildern und Daten vorliegen und welche Lizenz-, Quellen-, Datenschutz- und Nutzungsbedingungen gelten. Datenübermittlungen auf das für die Funktion Erforderliche begrenzen und Empfänger offenlegen. Personenbezogene Daten, vertrauliche Informationen und Veröffentlichungen nur mit geklärter Grundlage und erforderlicher Freigabe behandeln.

Bei ungeklärten Rechten oder rechtlichen Anforderungen den betroffenen Schritt aussetzen und Klärung einholen. Die Prüfung hält Quellen, geprüften Umfang und offene Punkte im Verlauf oder Prüfprotokoll fest. Maßgeblich sind die Bedingungen des konkreten Anbieters und Einsatzes.

## Reihenfolge bei Widersprüchen

Aktuelle ausdrückliche Nutzeranweisungen sind maßgeblich. Bei Unklarheit ist die betroffene Änderung vor der Umsetzung zu klären. Ältere Spezifikationen, technische Vorschläge oder eine bereits vorhandene Implementierung sind kein Beleg für eine neue Freigabe. Die Klärung wird anschließend in den Artefakten dokumentiert.

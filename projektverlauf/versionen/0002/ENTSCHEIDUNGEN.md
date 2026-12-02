# SPE Lunchfinder – Entscheidungen, Freigaben und offene Fragen

Stand: 2026-12-01 · Dokumentfassung 0002

## Erfasste Aufträge und Vorgaben

| ID | Inhalt | Beleg | Status |
| --- | --- | --- | --- |
| D-001 | Projekt für die beschriebene Restaurantentscheidung am Handy anlegen. | E-001 | Projekt angelegt; lokaler interaktiver Prototyp vorhanden. |
| D-002 | Aktualisierte sieben Wünsche einschließlich genauer Essensangabe, lokaler Quellen, Verkehrsmittel, Tischsituation, Essensart und Karte. | E-002 | Als Anforderungen dokumentiert; neue Funktionen noch nicht umgesetzt. Die Rückfrage zum Funktionsausbau blieb offen. |
| D-003 | Keine eigenständigen Funktionserweiterungen, keine unaufgeforderten Änderungen/Löschungen vorhandener Elemente, keine falschen Restaurantangaben, keine filterwidrigen Treffer. | E-002 | Verbindliche Grenzen; in REGELN.md ausgearbeitet. |
| D-004 | Bestehendes Design moderner und schöner gestalten. | E-003 | Visuell umgesetzt. Funktionsdateien und Restaurantdaten blieben unverändert. |
| D-005 | Ideen, Vision und Spezifikation vollständig als Dateien im Projektverlauf ablegen und bei Änderungen fortlaufend pflegen. | E-004 | Mit Dokumentfassung 0001 eingerichtet; mit 0002 fortgeführt; für weitere Arbeiten verbindlich. |
| D-006 | Website vollständig einschließlich Hintergrund neu gestalten und Hell-/Dunkelmodus hinzufügen. | E-005 | Umgesetzt: neues visuelles System und gespeicherte Farbauswahl. Bestehende Suchlogik und Restaurantdaten erhalten. |

## Bestehende Umsetzungsentscheidungen

Ein lokaler, abhängigkeitsfreier Prototyp mit markierten Beispieldaten war die beim ersten Projektaufbau gewählte Umsetzung. Hamburg ist ein Beispielort, keine vom Nutzer vorgegebene Region. Die sechs Restaurants und die genannten Beispielpersonen sind fiktiv. Die lokale Speicherung ist eine Prototypentscheidung und erfüllt noch keine gemeinsame SPE-Datenhaltung.

Die Detailentscheidungen „höchstens drei im Vergleich“, „240 Zeichen Notiz“ und die vorhandenen Budget-/Bewertungsstufen stammen aus dem bestehenden Prototyp. Sie sind im Ist-Stand dokumentiert, aber keine rückwirkend erfundenen Nutzerzitate.

Die aktuelle Farb-/Typografiewahl und Anordnung wurden innerhalb des vollständigen Designauftrags E-005 getroffen. Zwei Farbwelten, Orange als Akzent, ein dezentes Hintergrundraster und ein zweispaltiges Desktop-Kartenraster konkretisieren diesen Auftrag. Die initiale Systemdarstellung, lokale Speicherung der bewussten Auswahl und Speicherung getrennt von Nutzernotizen sind Umsetzungsentscheidungen für den ausdrücklich gewünschten Hell-/Dunkelmodus. Sie stellen keine gemeinsame Kontosynchronisierung dar. Ein Kartenanbieter oder ein externer Restaurant-/Routinganbieter wurde dadurch nicht gewählt.

## Offene Entscheidungen vor dem jeweiligen Ausbau

| ID | Frage | Bezug und Auswirkung |
| --- | --- | --- |
| O-001 | Werden lokale Hinweise als dritte Quellenwahl oder als gekennzeichnete lokale Internetquelle geführt? | E-002 lässt beide Möglichkeiten zu. Beeinflusst Filter, Quellenanzeige und Datenmodell. |
| O-002 | Wie werden konkrete Gerichte gesucht und nachgewiesen? | Erfordert geeignete Inhalte; eine bloße Küchenzuordnung genügt nicht. |
| O-003 | Was bedeutet „deftig“, und wie wird die Einordnung belegt? | Subjektive Definition; keine ungefragte universelle Zuordnung. |
| O-004 | Welche Preisbestandteile gehören zur Spanne, und sind freie Beträge/ein Mindestbudget gewünscht? | Bestehend sind diskrete Höchstbudgets pro Person. |
| O-005 | Wie werden Fastfood/Imbiss, Restaurant, Sitzmöglichkeit und zügiges Essen konkret auswählbar? | Diese Eigenschaften sind nicht identisch. |
| O-006 | Welche Quelle liefert echte Fuß-/Autorouten und Wegdauer? | Anbieter und Zugang offen; keine Ersatzminuten aus Luftlinie. |
| O-007 | Wie wird ein gesetzter Zeitfilter behandelt, wenn für einen neuen Standort keine Route vorhanden ist? | Bestehender automatischer Kilometerfallback widerspricht der strengen Lesart von G-04; Klärung und gesonderte Änderung nötig. |
| O-008 | Gibt es geeignete Live-Daten für Tischverfügbarkeit oder Auslastung? | Verfügbarkeit muss technisch geprüft werden; Anbieter und Bedingungen offen. |
| O-009 | Wie werden Hinweise aus Rezensionen mit Herkunft und zeitlicher Einordnung dargestellt? | Keine aktuelle Tischzusage aus historischen Erfahrungen. |
| O-010 | Welcher Kartenanbieter und welche konkrete Einbettung sollen verwendet werden? | Google Maps wurde als Beispiel genannt, nicht verbindlich ausgewählt. |
| O-011 | Welche SPE-Anmeldung und welcher gemeinsame Speicher stehen zur Verfügung? | Für echte Mitarbeiteridentität und teamweit sichtbare Empfehlungen erforderlich; im Prototyp nicht vorhanden. |
| O-012 | Wo soll ein späterer Echtbetrieb laufen und welche Suchanbieter sollen genutzt werden? | Hosting, Zugang, Nutzungsrechte, Limits und Attribution sind offen. |

Diese Liste ist eine Entscheidungsgrundlage, keine Aufforderung, alle Punkte jetzt zu beantworten, und keine Erlaubnis zur Umsetzung neuer Funktionen. Entscheidungen werden bei einem passenden konkreten Arbeitsauftrag ergänzt, mit Quelle belegt und in die betroffenen vollständigen Artefakte übernommen.

## Dokumentation ist freigegeben, Funktionsausbau nicht pauschal

E-004 erlaubt das fortlaufende Nachführen der aktuellen Dokumente. Dafür ist keine erneute Freigabe bei jeder redaktionellen Aktualisierung nötig. Eine Dokumentationsanpassung allein aktiviert aber weder eine neue Produktfunktion noch einen externen Dienst. Ein ausdrücklicher späterer Umsetzungsauftrag erlaubt den genannten Umfang; darüber hinausgehende Erweiterungen werden vorher geklärt.

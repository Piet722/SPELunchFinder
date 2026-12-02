# SPE Lunchfinder – vollständige Designspezifikation

Stand: 2026-12-01 · Dokumentfassung 0001
Quellen: mobile Bedienanforderung E-001 und Designauftrag E-003 in IDEEN.md; aktueller Stand von index.html und styles.css.

## Gestaltungsauftrag und Umfang

E-003 beauftragte ein moderneres, schöneres Design. Umgesetzt wurde eine visuelle Überarbeitung mit dunkelblauem Kopfbereich, Mint-Akzenten, klareren Karten und großzügigeren Bedienelementen. Inhalt, Restaurantdaten und Filterverhalten wurden dabei nicht geändert. Die aktuelle Optik ist eine umgesetzte Arbeitsfassung; eine ausdrückliche abschließende Nutzerabnahme des Designs ist nicht dokumentiert.

Das Design ergänzt keine Funktionen aus den noch offenen Ideen. Insbesondere gibt es noch keine interaktive Karte, freie Gerichtssuche, Verkehrsmittelwahl oder neue lokale Quellenwahl.

## Visuelles System

| Bestandteil | Aktueller Wert/Verwendung |
| --- | --- |
| Haupttext | Dunkles Blaugrün, #172A38 |
| Hintergrund | Sehr helles Grau, #F4F7F8 |
| Flächen | Weiß |
| Primäraktion | Blau, #245BE7; Hover #1947C1 |
| Dunkler Kopfbereich | Navy, #142D3E |
| Akzent im Kopfbereich | Mint, #C9F5D8 |
| SPE-Hinweise | Grün, #187364, auf #EDF7F3 |
| Internet-Hinweise | Blaue Kennzeichnung auf heller blauer Fläche |
| Lokaler eigener Tipp | Gesonderte warme Kennzeichnung „Mein Tipp · lokal“ |
| Schrift | Systemschrift: Segoe UI Variable, Segoe UI, Arial, sans-serif; keine extern geladenen Fonts |
| Grundschrift | 16 px mit etwa 1,55 Zeilenhöhe |
| Seitenbreite | Maximal 1140 px; responsive Seitenränder |
| Rahmen | Feine graublaue Linien; dezente Schatten |

Titel und Restaurantnamen erhalten die stärkste typografische Gewichtung. Bedienbeschriftungen und wichtige Angaben sind überwiegend 14–16 px groß; sekundäre Metadaten etwa 12 px. Responsive Sonderfälle stehen im Stylesheet. Bei Änderungen sind Lesbarkeit und Umbruch am Handy zu prüfen.

## Vollständiger Aufbau

### Kopfzeile

Typografische SPE-Marke und „lunchfinder.“ links; „Meine Tipps“ mit Zähler und „Tipp hinzufügen“ als Aktion. Auf kleinen Displays wird die Navigation in eine weitere Zeile gesetzt, statt die vorhandenen Aktionen zu entfernen. Die Marke verweist auf den Seitenanfang.

### Einstiegsbereich

Dunkler, abgerundeter Bereich mit „VON KOLLEGEN. FÜR UNTERWEGS.“, der zweizeiligen Hauptaussage „Guter Termin. Gutes Essen.“ und dem vorhandenen Einführungstext. Ein gezeichnetes Teller-/Besteckmotiv in einem mintfarbenen Kreis ist rein dekorativ. Auf kleinen Displays wird es verkleinert. Es wird nicht als Restaurantfoto ausgegeben.

### Sichtbarer Prototyphinweis

Unter dem Einstieg steht ein eigener Hinweis auf Beispieldaten und die fehlende Live-Suche. „Mehr dazu“ öffnet den vorhandenen Erklärdialog. Der Hinweis darf beim optischen Überarbeiten nicht unauffällig verschwinden oder in eine tatsächliche Datenanbindung umformuliert werden.

### Such- und Filterfläche

Eine zusammenhängende weiße Fläche enthält zuerst Adresse/PLZ, Suchaktion und Standortaktion sowie die aktuell verwendete Position. Daneben beziehungsweise am Handy darunter liegen Entfernung/Zeit-Einheit und Reichweitenregler. Der Hinweis zur Luftlinie oder Beispiel-Fahrzeit bleibt direkt bei dieser Auswahl.

Darunter folgen die beiden Quellenoptionen mit Checkbox, Symbol, Beschreibung und Anzahl. SPE erhält grüne, Internet blaue Akzente. Ausgewählte Quellen sind zusätzlich am Checkboxzustand erkennbar.

Im nächsten Abschnitt folgen Küchen-Kategorien als abgerundete Schaltflächen sowie Budget und Mindestbewertung. Die aktive Kategorie wird dunkel hervorgehoben. Dropdowns besitzen einen eingerückten Chevron und behalten ihr natives Auswahlverhalten.

### Ergebnisbereich

Trefferzahl, Reichweitenbeschreibung, Zurücksetzen und Sortierung stehen vor den Karten. Eine eigene Mitteilung kennzeichnet die Ansicht „Meine Tipps“. Bei null Treffern erscheint eine ausdrückliche Leeransicht mit einer passenden vorhandenen Aktion; das Design ergänzt keine ungefilterten Ersatztreffer.

### Restaurantkarten

Jede Karte zeigt die vorhandenen Bestandteile:

1. Eigenständige Essensillustration und Quellenkennzeichnungen.
2. Restaurantname, Küche und Beispieladresse.
3. Entfernung oder Beispiel-Fahrzeit in einer gesonderten kleinen Fläche mit klarer Einordnung.
4. Sternebewertung einschließlich Anzahl und Preisspanne pro Person.
5. Persönliche Empfehlung mit Verfasser; weitere Notizen lassen sich über das vorhandene Detailselement öffnen.
6. Parkangaben und Reservierungsart getrennt voneinander.
7. Die Aktionen Route starten, Anrufen und Reservieren, bei Demodaten sichtbar deaktiviert.
8. Vergleichsauswahl sowie vorhandene Aktion zum Ergänzen/Bearbeiten eines eigenen Tipps.
9. Hinweis auf Beispieldaten und deaktivierte Kontaktaktionen.

Quellen, Kollegennotiz, Reisedaten und Kontaktaktionen sind visuell getrennt. Hover-Schatten sind dezent; es gibt keine laufenden Dekorationsanimationen.

### Vergleich, Dialoge und Rückmeldungen

Bei ausgewählten Restaurants erscheint die bestehende Vergleichsleiste am unteren Rand. Ihr Platz wird im Seitenlayout berücksichtigt. Der Vergleichsdialog enthält eine auf kleinen Displays horizontal scrollbar bleibende Tabelle.

Der Notizdialog hat Beschriftungen, Längenanzeige, Speicherhinweis, Fehlermeldung und Abbrechen/Speichern. Die vorhandenen Dialoge haben sichtbare Schließen-Schaltflächen. Rückmeldungen erscheinen als kurze Statusmeldung. Browser-native Dialog- und Formularmechanismen bleiben erhalten.

## Responsive Darstellung und Zugänglichkeit

Das Stylesheet besitzt Anpassungen bei 1050, 780, 620 und 370 px. Standort und Quellen werden bei engeren Breiten untereinander angeordnet. Ergebnisdetails werden auf kleinen Displays gestapelt, Aktionen behalten große nutzbare Flächen. Lange Notizen können umbrechen. Tabellen dürfen horizontal scrollen, ohne die gesamte Seite über die Bildschirmbreite zu drücken.

Ein Sprunglink führt zu den Ergebnissen. Fokusmarkierungen bleiben sichtbar. Aktive Filter besitzen programmatische Zustände. Statusmeldungen sind für Screenreader vorgesehen. Reduzierte Bewegung wird respektiert. Druckregeln entfernen Bedienoberflächen und rein dekorative Teile aus dem Ausdruck, ohne Restaurantdaten zu erfinden.

## Pflege und Prüfstand

Vor einer weiteren Designänderung sind Funktionen und Inhalte außerhalb des konkreten Auftrags zu erhalten. Bei der letzten Überarbeitung wurden die Hashes von app.js, domain.js, data.js, README.md und tests.mjs verglichen; diese Dateien blieben unverändert. In index.html wurde nur die Browser-Themenfarbe geändert.

Die 20 automatisierten Projektprüfungen bestanden nach der Designänderung. Das ist ein Funktions-/Strukturnachweis, keine Behauptung einer abgeschlossenen visuellen Prüfung in einem echten mobilen Browser. Eine solche Browserprüfung ist für den aktuellen Designstand nicht dokumentiert.

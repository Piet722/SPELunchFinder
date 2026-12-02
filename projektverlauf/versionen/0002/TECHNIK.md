# SPE Lunchfinder – technische Spezifikation

Stand: 2026-12-01 · Dokumentfassung 0002
Grundlage: geprüfter aktueller Quellcode, package.json und bisherige README. Technische Zukunftsentwürfe sind ausdrücklich vom Ist-Stand getrennt.

## 1. Laufzeit und Projektdateien

Die Anwendung ist eine lokale, statische Weboberfläche ohne externe JavaScript-, CSS-, Bild- oder Schriftabhängigkeiten. index.html kann direkt geöffnet werden. Für Browserfunktionen, die einen geeigneten Sicherheitskontext benötigen, existiert ein optionaler lokaler Server.

| Datei | Aufgabe |
| --- | --- |
| index.html | Semantische Oberfläche, Symboldefinitionen, Filter und native Dialoge |
| styles.css | Responsive Darstellung mit hellen und dunklen Farbvariablen |
| theme.js | Früh angewandte Farbauswahl, Systemdarstellung, Speicherung und zugängliche Umschalter |
| data.js | Sechs fiktive Restaurants und vier Beispielausgangsorte; globales SPEDemoData |
| domain.js | Reine Datenlogik; globales SPECore |
| app.js | Ereignisse, Darstellung, Standortabfrage, Vergleich und lokale Notizen |
| server.mjs | Optionaler HTTP-Server für die statischen Dateien |
| tests.mjs | Einstieg für 20 Daten-, Link- und Strukturprüfungen plus Theme-Prüfungen |
| theme-tests.mjs | Zehn automatisierte DOM-Simulationen für die Farbauswahl |
| package.json | Projektversion 0.1.0, start-/test-Befehle, Node.js mindestens 20 |
| AGENTS.md | Projektbezogene Arbeits- und Dokumentationspflegevorgaben |
| projektverlauf/ | Vollständige aktuelle Artefakte und historische Vollversionen |

theme.js wird klassisch und synchron im Dokumentkopf vor styles.css ausgeführt, damit eine gespeicherte Darstellung schon vor der ersten Darstellung gesetzt ist. data.js, domain.js und app.js werden anschließend klassisch mit defer in dieser Reihenfolge geladen. Damit benötigt die direkte Dateiansicht kein Modul-Ladesystem. Der separate Weihnachtsfeier-Prototyp im übergeordneten Ordner gehört nicht zu diesem Projekt.

## 2. Start und lokaler Server

npm start startet node server.mjs; npm test startet node tests.mjs. npm install ist für diesen Stand nicht erforderlich. Der Server lauscht ausschließlich auf 127.0.0.1:4173. Er liefert nur die erlaubten statischen URLs /, /index.html, /styles.css, /data.js, /domain.js, /app.js und /theme.js. Andere Pfade erhalten 404; andere Methoden als GET/HEAD erhalten 405. Antworten verwenden passende Inhaltstypen, Cache-Control: no-store und X-Content-Type-Options: nosniff.

Dieser Server besitzt keine Restaurant-, Geocoding-, Routing-, Authentifizierungs- oder Speicher-API. Er veröffentlicht das Projekt nicht im Internet.

## 3. Tatsächliches Datenmodell

### Beispielstandort

id, label, query-Aliase, lat und lon. Die Anwendung ergänzt kind mit demo oder gps. Ein GPS-Standort kann accuracy enthalten. Er wird nur im aktuellen Anwendungszustand gehalten.

### Restaurantdatensatz

id, name, cuisine, tags, art, address, lat, lon, price mit from/to oder unbekannt, rating mit value/count/source oder unbekannt, sources, parking mit label/detail, reservation mit mode/label/phone/url, notes, demoMinutes nach Beispielort-ID und isDemo.

sources enthält im aktuellen Schema spe und/oder internet. Die neue Unterscheidung lokaler Quellen ist darin noch nicht enthalten. art wählt eine selbst gezeichnete Lebensmittelillustration; diese ist kein Foto des Restaurants. Alle sechs Datensätze haben isDemo: true. Verfügbarkeits- oder Auslastungsdaten sind nicht vorhanden.

### Ergänzte Ansichtsdaten

enrich ergänzt die berechnete distance, minutes, timeKind und localNote. minutes kommt ausschließlich aus passenden Demo-Fahrzeitwerten für einen Demo-Ausgangspunkt. Eine eigene lokale Notiz fügt im Prototyp die SPE-Quelle hinzu. Das ist noch keine serverseitig verifizierte Mitarbeiterempfehlung.

### Lokale Notizen

Einträge sind nach Restaurant-ID zugeordnet und enthalten text und author. Pro Restaurant existiert ein eigener lokaler Eintrag; ein erneutes Speichern aktualisiert ihn. Textgrenze 240 Zeichen, Namensgrenze 40 Zeichen. Ein leerer Name wird „Ich“. Es gibt keine zentrale Mitarbeiter- oder Autoren-ID.

## 4. Anwendungszustand

Der Ausgangszustand nutzt den Beispielort Hamburg/Zentrum, unit km, limit 5, kmLimit 5, minuteLimit 15, beide Quellen, cuisine all, budget 0, rating 0, sort distance, mine false und eine leere Vergleichsmenge.

Einheiten merken ihren jeweiligen letzten Grenzwert. Der Regler erlaubt 1–30 Kilometer oder 1–45 Beispielminuten. Der bestehende Wechsel von Minuten auf Kilometer bei einem GPS-Ausgangspunkt ohne Routendaten ist als Abweichung zur strengen Filtervorgabe in SPEZIFIKATION.md R-05 dokumentiert.

Die Vergleichsauswahl enthält maximal drei IDs und bleibt bei Filterwechsel bestehen. Notizen und ein Vergleich eröffnen keine Netzwerkanbindung.

## 5. Reine Logik

- validPoint prüft endliche Koordinaten und die zulässigen geographischen Wertebereiche.
- distanceKm berechnet Haversine-Luftlinie mit Erdradius 6371 km; ungültige Punkte liefern null.
- enrich ergänzt Ansichtsgrößen und vorhandene lokale Notizen.
- filterRestaurants verknüpft Quellen als ODER und Filtergruppen als UND; fehlende Werte erfüllen keine aktivierten entsprechenden Grenzen.
- sortRestaurants sortiert eine Kopie. Distanz und Minuten aufsteigend; Bewertung absteigend, bei Gleichstand höhere Bewertungsanzahl zuerst; Preis nach oberem Spannenende; unbekannte Größen hinten; Name als weiterer Gleichstandsauflöser.
- actionsFor deaktiviert sämtliche Aktionen bei isDemo. Für echte Koordinaten entsteht ein Google-Maps-Routenlink mit travelmode driving. Echte Telefonnummern werden auf ein zulässiges tel-Format geprüft. Ein HTTPS-Buchungslink oder die Telefonnummer kann eine Reservierungsaktion bilden.
- safeLink akzeptiert im aktuellen Stand nur HTTPS-Weblinks.
- normalizeNotes übernimmt nur bekannte Restaurant-IDs, begrenzt Text-/Namenslängen und verwirft ungeeignete Einträge.

## 6. Oberfläche, Speicherung und Fehlerverhalten

Benutzertexte werden vor dynamischer HTML-Ausgabe escaped; Eingaben in Formularfeldern werden als Werte gesetzt. Es werden keine Notizen als ausführbares HTML übernommen.

Der Speicherschlüssel für persönliche Notizen lautet spe-lunchfinder:notes:v1. Beim Start werden gespeicherte Notizen validiert. Ein gesperrter oder fehlerhafter Speicher verhindert die Bedienung nicht; beim Speichern wird ausdrücklich zwischen dauerhafter Speicherung auf diesem Gerät und einer Sitzungskopie unterschieden. Der Prototyp speichert keine Standortdaten in localStorage.

Geolocation verwendet enableHighAccuracy false, timeout 10000 und maximumAge 60000. Eine laufende Abfrage bekommt eine Kennung. Ändert sich der Standort bewusst, werden spätere Antworten einer alten Anfrage verworfen. Fehlerzustände werden im Standortbereich erklärt.

Freie Suchtexte werden nur gegen die hinterlegten Beispielorte geprüft. Unbekannte Adressen lösen keine erfundenen Ergebnisse und keine externe Suchabfrage aus. Leere Ergebnislisten und nicht ausgewählte Quellen sind normale Zustände.

Dialoge verwenden showModal/close. Der Vergleich wird aus denselben aktuellen Datensätzen aufgebaut. Ein viertes Restaurant wird nicht übernommen; die bereits gewählte Menge bleibt erhalten.

### Darstellung und eigener Speicher

theme.js hält eine optionale persönliche Wahl light oder dark getrennt vom Zustand der Restaurantsuche. Gültige gespeicherte Werte unter spe-lunchfinder:theme:v1 haben Vorrang vor matchMedia('(prefers-color-scheme: dark)'). Ungültige oder nicht lesbare Werte werden verworfen. Ohne matchMedia gilt Hell. apply setzt data-theme am Dokumentwurzelelement, style.colorScheme, die theme-color-Metadaten und aria-pressed der beiden [data-theme-choice]-Knöpfe.

Beim Laden im head wird die Darstellung sofort angewandt; die Ereignisbindung der noch nicht geparsten Knöpfe folgt einmalig nach DOMContentLoaded. Klicks aktualisieren den Sitzungszustand und versuchen die Speicherung. Speicherfehler werden abgefangen; sie verhindern die Bedienung nicht, erlauben aber keine Zusage über das Neuladen hinaus. Der Schlüssel für Notizen wird nicht gelesen, geändert oder gelöscht.

Änderungen der Systemdarstellung werden nur ohne persönliche Wahl übernommen. Ein storage-Ereignis zum Theme-Schlüssel oder ein Löschen des gesamten Speichers aktualisiert die Darstellung in anderen Tabs desselben Ursprungs; andere Schlüssel werden ignoriert. Diese Synchronisierung betrifft die Farbauswahl, keine gemeinsame SPE-Datenbank. CSS stellt einen System-Fallback ohne data-theme bereit und reduziert Übergänge bei prefers-reduced-motion.

## 7. Geplante Datenverträge für spätere Anbindungen

Die folgenden Verträge sind technische Entwürfe aus der bisherigen Planung, keine vorhandenen APIs und keine zusätzliche Funktionsfreigabe:

| Objekt | Benötigte Angaben für den vorgesehenen Zweck |
| --- | --- |
| Location | Bezeichnung, Koordinaten, Genauigkeit soweit bekannt, Herkunft GPS/Geocoding, Zeitpunkt |
| Restaurant | Interne ID, Provider-IDs, Name, Adresse, Koordinaten, Küchen-/Gerichtsinformationen soweit belegt, Preisspanne mit Herkunft/Zeitpunkt, Bewertung mit Skala/Anzahl/Herkunft, Parkhinweise, Telefonnummer und Reservierungs-URL |
| Recommendation | Restaurant-ID, verifizierte SPE-Autor-ID für eine echte SPE-Empfehlung, Text und Erstellungs-/Änderungsdatum; die Entscheidung über Sichtbarkeit ist offen |
| Route | Restaurant-ID, Ausgangspunkt, Verkehrsmittel, Wegkilometer, Minuten und Berechnungszeitpunkt; bei Fehler kein erfundener Ersatzwert |
| Availability | Anbieter, konkretes Datum/Uhrzeit, gegebenenfalls Personenanzahl, angebotene Slots und Abfragezeitpunkt; ohne geeignete Daten keine freie-Tisch-Aussage |
| Lokaler Quellenbeleg | Herkunftsseite, Bezug zum Restaurant, Inhalt der Empfehlung und zeitliche Einordnung; endgültiges Schema nach Quellenentscheidung |

Die neue genaue Gerichtssuche, Deftig-Einordnung, Essensart und Fuß-/Autowahl erfordern zusätzliche fachliche Festlegungen, bevor verbindliche Datenfelder oder Anbindungen implementiert werden. Der Kartenanbieter wurde nicht gewählt.

## 8. Frühere technische Ausbauvorschläge

Die bisherige README schlug SPE-Anmeldung, gemeinsame Datenbank, verifizierte Autoren, Rollen, Moderation, Löschen/Bearbeiten eigener Empfehlungen, freie Adresssuche, externe Restaurantdaten, Dublettenauflösung, Routing, verifizierte Kontaktinformationen sowie gegebenenfalls Verfügbarkeit vor. Außerdem wurden serverseitige API-Schlüssel, Cache, Quoten-/Timeout-Behandlung, Nutzungsrechte, Attribution, Löschregeln, Protokollierung mit sparsamen Standortdaten und Smartphone-Prüfung genannt.

Diese Punkte bleiben als vollständige Planung erhalten, sind aber nicht pauschal als Nutzerfreigabe oder als vorhandene Funktion zu lesen. Anbieter, vorhandene SPE-Identität, Hosting und Details sind offen. API-Schlüssel gehören bei einer später beauftragten Integration nicht in das öffentliche Frontend.

## 9. Prüfumfang und Grenzen

tests.mjs führt insgesamt 30 Prüfungen aus. Der bestehende Anteil umfasst 20 Prüfungen für eindeutige Beispieldaten, Distanz, Koordinatenvalidierung, Quellenlogik, Filterkombinationen, fehlende Bewertungen, Sortierung, Budget, Reichweite, nicht erfundene GPS-Fahrzeiten, Beispielzeitfilter, lokale Quellenzuordnung, Notizvalidierung, deaktivierte Demoaktionen, gültige und ungültige Links sowie HTML-Ziele und externe Laufzeitabhängigkeiten.

theme-tests.mjs ergänzt zehn reproduzierbare DOM-Simulationen: frühe Systemdarstellung, gespeicherter Vorrang, ungültige Werte, beide zugänglichen Knopfzustände und Speicherung, neue Seiteninitialisierung, Vorrang einer manuellen Wahl bei Systemänderung, automatische Systemänderung ohne Wahl, gesperrter Speicher, fremde Speicherereignisse einschließlich Löschen und ein Browser ohne matchMedia. Der bestehende Notizschlüssel wird im Test auf Erhalt geprüft. Alle 30 Prüfungen sind bestanden.

Bisherige zusätzliche DOM-Simulationen prüften Initialdarstellung, Filterereignisse und Leerzustände, Vergleichslimit, Dialogaufruf, Notizspeicherung und Escaping, Meine-Tipps-Filter, GPS-Zeitfallback, verspätete Geolocation-Antworten und gesperrten Speicher. Diese ad hoc ausgeführten Simulationen sind nicht als zusätzlicher installierter Testbestand auszugeben.

Eine abgeschlossene visuelle Browser-/Smartphoneprüfung, echte Providerintegration, echte Tischverfügbarkeit und SPE-Anmeldung sind nicht nachgewiesen. Dokumentationspflege darf diese Grenzen nicht in einen vermeintlichen Produktionsstand umschreiben.

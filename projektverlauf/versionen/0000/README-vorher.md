# SPE Lunchfinder

Mobiler Projektentwurf: Nach einem Termin schnell einen passenden Ort zum Essen finden. Kollegentipps, Parkmöglichkeiten und Reservierung sollen unmittelbar bei der Entscheidung helfen.

## Starten

- **Direkt:** index.html im Browser öffnen. Die Oberfläche benötigt keine Installation und lädt keine externen Schriftarten, Bilder oder Bibliotheken.
- **Mit lokalem Server:** Mit installiertem Node.js im Projektordner npm start ausführen, anschließend http://127.0.0.1:4173 öffnen. Beenden mit Strg+C.
- **Prüfungen:** npm test. Es werden nur Node-Standardmodule verwendet; npm install ist nicht erforderlich.

Standortzugriff hängt von den Berechtigungen und dem Sicherheitskontext des Browsers ab. Falls ein direkt geöffnetes HTML-Dokument den Standort nicht abrufen darf, den lokalen Server verwenden. Die vier Beispielstandorte funktionieren ohne Standortfreigabe.

## Erste Ideensammlung und Projektziel

**Leitfrage:** Wo kann ich jetzt in vertretbarer Entfernung gut essen – und welchen Tipp haben meine Kollegen dazu?

1. **Standort zuerst:** GPS oder PLZ/Adresse; maximale Strecke in Kilometern oder maximale Fahrzeit in Minuten. Luftlinie muss ausdrücklich als solche erscheinen.
2. **Zwei gleichberechtigte Quellen:** SPE-Empfehlungen und angebundene Internetsuche einzeln oder gemeinsam. Ein Restaurant kann beide Quellen haben und soll dennoch nur einmal erscheinen.
3. **Persönliche Tipps:** Kurze Notiz, Verfasser und Restaurant. Gute Parkmöglichkeiten, Lieblingsgerichte und Hinweise wie „mittags reservieren“ sind sofort sichtbar. Keine anonyme Empfehlung im Namen eines Mitarbeiters.
4. **Schnell eingrenzen:** Küche/vegetarische Optionen, Budget pro Person, Mindestbewertung; Bewertungsanzahl und Herkunft mit anzeigen.
5. **Entscheiden:** Küche, Luftlinie/Fahrzeit, geschätzter Preis, Bewertung, Parken und Reservierungsart. Bis zu drei Restaurants direkt vergleichen.
6. **Weiterkommen:** Route starten, anrufen oder Buchungsseite öffnen, sofern echte Daten vorhanden sind. Freie Tische nur mit aktueller Verfügbarkeit aus einer geeigneten Anbindung.

Die Oberfläche hat Standort und wichtigste Filter oben, darunter eine Liste. Am Handy sind die Karten untereinander; Quellen und Hinweise bleiben im Hauptfluss. Animationen sind auf kleine Hover-Übergänge beschränkt.

## Was dieser Prototyp bereits kann

| Funktion | Stand |
| --- | --- |
| Aktueller Standort | Browser-Geolocation nach Klick und Freigabe; Fehler und Zeitüberschreitung werden behandelt |
| PLZ/Adresse | Vier hinterlegte Beispielstandorte; unbekannte Eingaben werden nicht scheinbar aufgelöst |
| Entfernung | Tatsächliche Haversine-Luftlinie zwischen Standort und Beispielkoordinaten |
| Minuten | Feste, deutlich markierte Beispiel-Fahrzeiten für die vier Demo-Ausgangsorte; für GPS keine erfundene Fahrzeit |
| Quellen, Küche, Budget, Bewertung | Kombinierbare Filter; leere Auswahl und fehlende Werte werden berücksichtigt |
| Sortierung | Entfernung, Beispiel-Fahrzeit, Bewertung und Preis; unbekannte Werte zuletzt |
| Vergleich | Zwei bis drei Restaurants in einer Tabelle; Auswahl bleibt bei Filterwechsel bestehen |
| Persönlicher Tipp | Je Restaurant ein eigener Tipp, bis 240 Zeichen; Änderung möglich; Speicherung nur im Browser auf diesem Gerät |
| Meine Tipps | Eigene lokale Tipps filtern |
| Aktionen | Linkaufbau für echte Datensätze implementiert; fiktive Treffer haben bewusst keine aktiven Route-/Telefon-/Buchungslinks |

**Alle Restaurants, Adressen, Personen, Preise, Bewertungen und Fahrzeiten in data.js sind fiktiv.** Die Beispielkoordinaten dienen allein zur Distanzberechnung. Es sind keine Restaurantempfehlungen für eine reale Reise. SPE-Beispieltipp bedeutet keine verifizierte Mitarbeiteridentität. Eine Team-Anmeldung und ein gemeinsamer Speicher sind noch nicht angebunden.

Verfügbare Beispielsuche: 20095 Hamburg, 20457 Hamburg, Hamburg Hauptbahnhof und 22765 Hamburg. Standard: 5 km Luftlinie ab Hamburg-Zentrum, beide Quellen aktiv.

## Verbindliche Regeln für die nächste Version

- Keine Minuten aus Luftlinie oder einer pauschalen Geschwindigkeit ableiten. Fahrzeit benötigt eine Route, den Verkehrsträger und einen Datenzeitpunkt.
- Preisbudget: Aktuell muss das obere Ende der geschätzten Preisspanne im Budget liegen. Preise bleiben Schätzungen pro Person.
- „Vegetarisch“ meint mindestens vegetarische Optionen, nicht zwingend ein rein vegetarisches Restaurant.
- Fehlende Bewertungen sind keine Null-Sterne-Bewertungen. Mindestbewertung blendet sie aus; Sortierung stellt sie nach hinten. Bei gleicher Note entscheidet die größere Bewertungsanzahl.
- Quellenauswahl bedeutet ODER; unterschiedliche Filtergruppen werden mit UND kombiniert.
- Parkplatzinformation und verfügbare Parkplätze sind verschiedene Angaben. Es werden keine freien Stellplätze behauptet.
- Reservierungsart und freie Tische sind verschiedene Angaben. Ein Buchungslink ist noch keine bestätigte Verfügbarkeit.
- Fehlende Telefonnummern oder Buchungslinks werden nicht erfunden. Externe Links sind auf HTTPS begrenzt; Telefonnummern werden validiert.
- Nutzertexte werden als Text ausgegeben beziehungsweise vor HTML-Ausgabe escaped. Lokale Daten sind keine vertrauenswürdigen Serverdaten.
- Der aktuelle GPS-Standort wird nicht im lokalen Speicher abgelegt und im Prototyp nicht an einen Server übertragen. Eigene Tipps werden nur lokal gespeichert; bei gesperrtem Speicher gibt es einen ausdrücklichen Sitzungshinweis.

## Geplanter MVP: echte Anbindungen

1. **Identität und Teamdaten:** SPE-Anmeldung, Autor-ID, rollenbasierte Schreibrechte und gemeinsame Datenbank. Eigene Notizen ändern/löschen; Moderation für ungeeignete oder veraltete Angaben.
2. **Freie Standortsuche:** Geocoding für PLZ/Adresse, Auswahl bei Mehrdeutigkeit; Standort erst nach bewusster Übernahme ändern.
3. **Restaurantsuche:** Suchanbieter auswählen, Nutzungsrechte, Limits und Attribution prüfen. Provider-ID, Adresse und Koordinaten zur Dublettenauflösung nutzen. SPE-Notizen am kanonischen Restaurantdatensatz behalten.
4. **Routing:** Fahrzeit und Fahrstrecke je Treffer, abrufbar vom gewählten Ausgangsort; Timeout- und Quotenfälle ausdrücklich als „nur Luftlinie verfügbar“ behandeln.
5. **Bewertungen und Preise:** Herkunft, Bewertungsanzahl und Aktualität übernehmen; verschiedene Bewertungsskalen nicht ungeprüft mischen.
6. **Kontakt und Reservierung:** Verifizierte URLs/Telefonnummern; Verfügbarkeit nur mit geeignetem Anbieter und Zeitstempel. Sonst lediglich zur Buchungsseite weiterleiten.
7. **Betrieb:** API-Schlüssel ausschließlich serverseitig, Cache, Löschregeln, Protokollierung ohne unnötige Standortdaten und Prüfung auf echten Smartphones.

## Vorgeschlagene Datenverträge

- **Location:** Bezeichnung, Koordinaten, Genauigkeit (optional), Herkunft GPS/Geocoding, Zeitpunkt.
- **Restaurant:** interne ID, Provider-IDs, Name, Adresse, Koordinaten, Küchen-Tags, Preisspanne mit Herkunft/Zeitpunkt, Bewertungen mit Skala/Anzahl/Herkunft, Parkplatzhinweise, Telefonnummer und Reservierungs-URL.
- **Recommendation:** Restaurant-ID, verifizierte SPE-Autor-ID, Text, Erstellungs-/Änderungsdatum. Privat oder im Team geteilt explizit unterscheiden.
- **Route:** Restaurant-ID, Ausgangspunkt, Verkehrsmittel, Kilometer, Minuten, berechnet am; bei Fehler null und Fehlerstatus statt Schätzwert.
- **Availability:** Anbieter, Datum/Uhrzeit, Personenanzahl, angebotene Slots, Abfragezeitpunkt. Ohne dieses Objekt keine Aussage „Tisch frei“.

Die Interfaces sind ein Entwurf, keine bereits existierende Backend-API. Offen bleiben Such-/Routinganbieter, die vorhandene SPE-Anmeldung und der gewünschte Gastgeber für den späteren Live-Betrieb.

## Projektstruktur

- index.html – semantische Oberfläche, Filter und Dialoge
- styles.css – responsive Darstellung
- data.js – ausschließlich markierte Beispieldaten
- domain.js – Distanz, Filter, Sortierung, Linkvalidierung und Notizvalidierung
- app.js – Interaktionen, Standortabfrage, Vergleich und lokale Tipps
- server.mjs – optionaler lokaler Server, nur auf 127.0.0.1
- tests.mjs – automatisierte Prüfungen der Datenlogik und Dateiverknüpfungen

Die bestehende weihnachtsfeier.html im übergeordneten Ordner gehört nicht zu diesem Projekt und bleibt unverändert.

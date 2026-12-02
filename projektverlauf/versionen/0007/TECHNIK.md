# SPE Lunchfinder – technische Spezifikation

Stand: 2026-12-01 · Dokumentfassung 0007
Grundlage: aktueller Quellcode und E-006 bis E-012. Vorhandene Technik und künftige Planung bleiben getrennt.

## 1. Laufzeit und Dateistruktur

Statische Webanwendung ohne Buildschritt oder installierte Laufzeitpakete. index.html ist direkt nutzbar. Primäre Suche ist ein natives Google-Maps-Formular ohne API-Zugang; die bisherigen OSM-Funktionen sind optional. Externe Dienste werden erst durch bewusste Such-/Routenaktionen beziehungsweise Öffnen der Karte angesprochen. Für einen gültigen HTTP-Ursprung steht der lokale Node-Server bereit.

| Datei | Aufgabe |
| --- | --- |
| Lunchfinder starten.cmd | Windows-Doppelklickstarter für die direkte Dateiansicht, ohne Node-Abhängigkeit |
| index.html | Native Google-Maps-Suche; optionale Listenoberfläche, Datenmodus, Standort, Filter, Aktionen, Dialoge |
| styles.css | Responsive Darstellung und zwei Farbwelten |
| theme.js | Früh angewandte Farbauswahl und zugängliche Umschalter |
| data.js | Unveränderte sechs fiktive Restaurants, vier Orte und vorhandene Zusatzmerkmale |
| domain.js | Validierung, Anreicherung, Filter, Sortierung, Links und Notiznormalisierung |
| config.js | Austauschbare öffentliche Photon-, Overpass- und OSRM-Endpunkte |
| live.js | Provideradapter, serielle Abfragen, Sitzungscache, Fehler/Timeout und Normalisierung |
| map.js | Lazy-Laden von Leaflet, Kartenmarker, Fehlerbehandlung und Attribution |
| app.js | Gemeinsame Oberfläche, Zustände, Geolocation, Vergleich, Notizen |
| live-ui.js | Datenmodus, Adressauswahl, echte Suche und Routenaktionen mit Generationenschutz |
| server.mjs | Optionaler statischer HTTP-Server; exportierter Requesthandler für Tests |
| tests.mjs | Gesamter Testeinstieg |
| theme-tests.mjs | Zehn Theme-DOM-Simulationen |
| feature-tests.mjs | 15 Prüfungen der Sucherweiterungen und DOM-Ereignisse |
| live-tests.mjs | Provider-/UI-/Serverprüfungen mit simulierten Antworten |
| failover-tests.mjs | Neun Regressionstests für vollständige Koordinaten, Dienstwechsel, Gebietsauswahl, Abbruch und Fehlergrenzen |
| map-tests.mjs | Sechs Prüfungen der Karteninitialisierung, Marker und Fehlerpfade |
| package.json | Version 0.2.0, Node ≥ 20, start/test |
| AGENTS.md | Projektanweisungen |
| projektverlauf/ | Vollständige aktuelle Fachartefakte und historische Vollkopien |

theme.js läuft synchron vor dem Stylesheet. Defer-Reihenfolge: data.js, domain.js, config.js, live.js, map.js, app.js, live-ui.js. Alle Browserbausteine sind klassische Skripte und verwenden klar benannte globale Objekte. Keine Modulauflösung für die Dateiansicht erforderlich.

## 2. Start und HTTP-Server

Lunchfinder starten.cmd öffnet mit dem Windows-Befehl start die benachbarte index.html. %~dp0 bestimmt den Ordner der Startdatei; der Zielpfad ist vollständig in Anführungszeichen gesetzt. Eine Existenzprüfung meldet eine fehlende index.html und wartet vor dem Beenden. ASCII-Inhalt und CRLF-Zeilenenden sind für cmd.exe vorgesehen. Der Starter installiert nichts und benötigt weder Node noch PowerShell. Er startet keinen HTTP-Dienst. Für Straßenkacheln und den bisherigen localhost-Notizspeicher bleibt der folgende Serverstart erforderlich.

npm start startet node server.mjs; npm test startet node tests.mjs. npm install ist nicht erforderlich. Der optionale Server bindet ausschließlich 127.0.0.1:4173. Ein belegter Port erhält eine verständliche Meldung.

Ausgeliefert werden ausschließlich /, /index.html, /styles.css und die acht Laufzeitskripte data, domain, app, theme, map, config, live und live-ui. GET/HEAD erlaubt; andere Methoden 405 mit Allow, fremde Pfade 404. Passende MIME-Typen, Cache-Control: no-store und X-Content-Type-Options: nosniff. Private Projektdateien werden nicht veröffentlicht.

createServer und handleRequest sind testbar exportiert. Nur direkte Ausführung startet den Server. Er ist kein API-Proxy und speichert keine Standort-/Restaurantdaten. Der Echtmodus verwendet Browser-fetch mit CORS; bei gesperrten externen Diensten gibt es Meldungen, keine Ersatzdaten. Direkte Datei-Ansicht zeigt keine Straßenkacheln; für diesen Teil localhost nutzen.

In dieser Arbeitsumgebung fehlen node/npm im Shell-Suchpfad. Die bereitgestellte Node-Laufzeit kann Tests ausführen; daraus folgt keine dauerhafte Node-Installation beim Nutzer.

## 3. Datenmodelle

### Ausgangspunkt

id, label, lat, lon und kind (demo, gps, address); optional accuracy. Beispielorte besitzen query-Aliasse. Photon liefert höchstens fünf gültige Kandidaten aus GeoJSON. Kein Kandidat wird automatisch gewählt.

### Restaurant

id, name, cuisine, tags, art, address, lat/lon, price (from/to oder null), rating (value/count/source oder null), sources, parking (label/detail), reservation (mode/label/phone/url), notes und isDemo. Zusatzfelder: dishes (name/hearty), service (quick/sitdown), demoMinutes, demoWalkingMinutes, localTip, tableExperience. Bei echten Datensätzen außerdem website, sourceUrl, fetchedAt und optional route.

Echte IDs folgen osm-node|way|relation-ID. Nur benannte restaurant/fast_food/cafe-Objekte mit gültigen Koordinaten und positiver numerischer OSM-ID werden übernommen. Für Ways/Relations wird center verwendet. Doppelte IDs werden ausgeschlossen; andere mögliche reale Dubletten werden nicht ungeprüft zusammengelegt.

Küchenmapping ist konservativ, kein Gericht aus cuisine. Sitdown nur bei expliziten Sitzplatz-Tags, quick bei fast_food. Reservierungsart nur aus expliziter Angabe, nicht allein aus Telefonnummer. Preis, Bewertung, Gerichte und Parken bleiben im echten Adapter unbekannt. Alle externen Texte werden vor HTML-Ausgabe escaped; dynamische Adress-/Karteninhalte verwenden textContent.

### Route

originLat, originLon, transport, minutes, distanceKm, fetchedAt. OSRM-Sekunden werden durch 60, Meter durch 1000 geteilt. Negative/fehlende Werte, Fehlercode und Wegpunkt-Anknüpfungen über 150 m werden verworfen. Keine fallback_speed und keine aus Luftlinie berechneten Minuten.

Anreicherung verwendet eine echte Route nur bei exakt gleichem Ausgangspunkt und Transport. minutes bleibt sonst null. Die Anzeige rundet auf volle Minuten auf; die Filter vergleichen den ungerundeten Wert. Berechnung ist keine aktuelle Verkehrsmessung.

### Ansichtsgrößen und Notizen

enrich ergänzt distance (Haversine), minutes, routeDistance, timeKind (demo/route/null), localNote und gegebenenfalls Prototyp-SPE-Herkunft. Nur eigene Notizen bei Beispielrestaurants ergänzen wie bisher SPE; echte Notizen tun dies nicht.

Notizen enthalten text und author, je Restaurant-ID ein Eintrag. 240/40 Zeichen, trim, bekannter ID-Bereich. Reale IDs können über mehrere Suchläufe im Notizspeicher erhalten bleiben. „Meine Tipps“ arbeitet auf dem aktuell geladenen Restaurantbestand.

## 4. Zustand und Ereignisse

Die Grundlogik beginnt mit Hamburg/Zentrum, km=5, Minuten=15, allen drei Quellen, Küche/all, Budget/Rating=0, Gericht leer, Deftig/Essensart/Reservierung=all, Auto, Sortierung Distanz. live-ui schaltet beim Booten ohne Netzabfrage auf echte Daten.

Datenmodi behalten ihre Ausgangspunkte und Vergleichsmengen getrennt. Filter werden gemeinsam verwendet und beim Moduswechsel nicht gelockert. Die Vergleichsmenge ist maximal drei; Filterwechsel erhalten sie, neu geladene echte Daten entfernen nicht mehr vorhandene IDs aus der echten Vergleichsmenge.

Geolocation-Abfragen haben requestId. Externe Such-/Routenaktionen besitzen eine Generation und AbortController. Standort-/Moduswechsel machen alte Antworten ungültig. Eine neue Adresssuche ändert den Ursprung erst bei Auswahl. Echte Ortswechsel entfernen den zuvor geladenen Bestand und dessen Suchabdeckung.

Einheiten behalten Grenzwerte. Neue km-Bereiche oberhalb der geladenen Abdeckung verlangen erneutes Laden; kleinere werden lokal gefiltert. Zeitfilter werden nie automatisch auf km geändert. Keine Route bedeutet keine passenden Minuten-Treffer.

## 5. Reine Logik und Sicherheit

- validPoint prüft Endlichkeit und geographischen Wertebereich.
- distanceKm liefert Luftlinie oder null, Erdradius 6371 km.
- Preisspannen brauchen endliche Werte, from ≥ 0 und to ≥ from.
- Bewertungen brauchen endlichen Wert 0–5 und positive ganzzahlige Anzahl.
- Alle Filtergruppen wirken als UND, Quellen intern als ODER. Unbekannte Werte erfüllen keine aktive Grenze.
- Gerichtssuche normalisiert Akzente/ß/Satzzeichen. Alle Wörter und Deftig müssen auf dasselbe Gericht passen.
- Sortierung arbeitet auf einer Kopie; fehlende Werte hinten, Bewertungsgleichstand nach Anzahl, danach Name.
- actionsFor deaktiviert Demoaktionen. Echte Routenlinks tragen driving oder walking. Telefonnummern erlauben + und 5–16 Ziffern nach Entfernen üblicher Trennzeichen. Externe Links nur HTTPS.
- Eigene/extern gelieferte Texte werden nicht als ausführbarer Code behandelt.
- Netzwerkparameter enthalten validierte Koordinaten, numerischen Radius und URL-kodierte Suchtexte. Keine API-Schlüssel im Frontend.

## 6. Externe Provider und Grenzen

Endpunkte in config.js:
- Photon: https://photon.komoot.io/api/ – manuelles Geocoding, q, limit=5, lang=de.
- Overpass regional: https://ovp.dresel.systems/api/interpreter (Europa). Nur bei Ausgangspunkten 47 bis 55,5° N und 5 bis 16° E einschließlich Grenzen; dieser konservative Bereich und maximal 30 km Radius liegen innerhalb des Europa-Extrakts. Andere Ausgangspunkte verwenden die weltweiten Dienste.
- Overpass weltweit: https://overpass.private.coffee/api/interpreter; außerhalb des regionalen Bereichs als Hauptdienst.
- Ausweichdienst: regional → private.coffee; weltweit → https://overpass-api.de/api/interpreter. Maximal zwei Anbieter je Suchaktion.
- Abfrage: POST mit URL-kodierten Daten, amenity-Whitelist, Name, around-Radius, out body center 301, Timeout 25 s und maxsize 16 MiB. body erhält insbesondere Node-Koordinaten; der frühere tags-Ausgabemodus ließ diese weg. center ergänzt Mittelpunkte von Ways/Relations.
- FOSSGIS: routed-car beziehungsweise routed-foot unter https://routing.openstreetmap.de/, OSRM Route API. Der Endpunkt bestimmt das tatsächliche Profil; der OSRM-Pfad enthält bei beiden driving, entsprechend der dortigen API-Konvention.

Serielle Warteschlange pro Tab, mindestens 1,1 Sekunden zwischen Starts, 30 Sekunden Client-Timeout. Maximal 80 Cache-Einträge für zehn Minuten ausschließlich im Arbeitsspeicher. Cache-Rohantworten erhalten intern einen Abrufzeitpunkt; erneute Normalisierung ändert ihn nicht. credentials=omit. Nur bei Restaurantabfragen nach HTTP 502/503/504, Netzwerkfehler oder Timeout ein begrenzter Ausweichversuch mit unveränderter Abfrage. Kein Wiederholungszyklus und kein Dienstwechsel nach 429/403/400/406, ungültiger oder gültiger leerer Antwort. Anbieterfehler, HTTP 429, ungültige Antworten, Overpass-remark, Abbruch und Timeout werden kontrolliert behandelt.

Die Begrenzung ist pro Tab; es gibt keinen zentralen Quotendienst über mehrere Tabs/Nutzer. Default-Dienste sind für die lokale Erprobung gewählt. Für Team-/Dauerbetrieb sind geeignete Anbieter und eine zentrale Begrenzung zu bestimmen. Endpunkte sind austauschbar; es wird kein garantierter Produktionsdienst behauptet.

Restaurants: höchstens 300 OSM-Einträge, dauerhaft sichtbarer Hinweis auf Begrenzung/OSM-Unvollständigkeit. Routen: bewusst ausgelöste Folge für bis zu zwölf nächstgelegene Kandidaten unter den übrigen aktiven Filtern und im gewählten km-Suchbereich. Nicht geroutete Kandidaten erfüllen keinen Minutenfilter. Keine Vollständigkeitsbehauptung für erreichbare Restaurants.

Datentransfers: Photon erhält Eingabetext, die gewählten Overpass-Dienste erhalten Ausgangspunkt/Radius, FOSSGIS Ausgangspunkt/Ziel. Die regionalen Empfänger und der einmalige Ausweichversuch stehen vor der Suchaktion in der Oberfläche. Der Dresel-Dienst nennt in seiner FAQ unter anderem 14 Tage Aufbewahrung der Abfrage-/Zugriffsprotokolle; es werden keine Nutzernotizen übertragen. Kartenanbieter sehen den Kartenausschnitt. Suchlink und Kontaktaktionen öffnen externe Dienste erst nach Klick. Notizen bleiben lokal.

Primärquellen, am 2026-12-01 eingesehen:
- [Photon Projekt und Diensthinweise](https://github.com/komoot/photon)
- [Photon API](https://github.com/komoot/photon/blob/master/docs/api-v1.md)
- [Dresel: Endpunkte, Europaabdeckung und Nutzung](https://ovp.dresel.systems/)
- [Dresel: Nutzungsbedingungen und Datenschutz](https://ovp.dresel.systems/faq.html)
- [Private.coffee: Dienst und Datenschutz](https://overpass.private.coffee/)
- [Overpass-Ausgabeformate: body, tags und center](https://dev.overpass-api.de/overpass-doc/en/targets/formats.html)
- [Overpass Betrieb und Ressourcen](https://dev.overpass-api.de/overpass-doc/en/preface/commons.html)
- [FOSSGIS Routing-Hinweise](https://routing.openstreetmap.de/about.html)
- [Offizielle Routing-Endpunkte](https://github.com/fossgis-routing-server/osrm-frontend/blob/master/src/leaflet_options.js)
- [OSM-Kacheln](https://operations.osmfoundation.org/policies/tiles/)
- [OSM-Lizenz](https://www.openstreetmap.org/copyright)

Der öffentliche Nominatim-Dienst wurde nach Prüfung seiner gesonderten Nutzungsbedingungen nicht gewählt. Photon ist eine getrennte Anbindung. Die ausführliche FOSSGIS-Seite war über das Recherchewerkzeug durch den Seitenschutz unzugänglich; die offizielle About-Seite und Frontend-Konfiguration waren zugänglich.

## 7. Karte

Leaflet 1.9.4 JS/CSS werden erst beim Öffnen von unpkg mit fester SRI geladen. Initialisierung wartet auf beide; Timeout 12 s. Fehlversuche entfernen angehängte Assets; erneutes Öffnen kann wieder laden. Keine vorab extern geladenen Schriftarten oder Bilder.

OSM-Kacheln nur auf http/https, mit Attribution und strict-origin-when-cross-origin. Keine Kacheln unter file. Marker verwenden die gefilterte Menge, Popup-Inhalte entstehen per textContent, Ausgangspunkt separat. Filterupdate wird um 120 ms gebündelt. Kachelfehler bleiben bis zum nächsten Ladezyklus erkennbar. Kartenfehler beeinträchtigen die Restaurantliste nicht.

## 8. Persistenz, Darstellung und Dialoge

Beispielnotizen: spe-lunchfinder:notes:v1.
Echte Notizen: spe-lunchfinder:live-notes:v1.
Theme: spe-lunchfinder:theme:v1.

Lesen validiert Inhalte. Schreibfehler erhalten eine Meldung mit Sitzungsspeicherung. Keine dauerhafte Koordinaten-/Restaurantdatenbank; Cache/Routes verschwinden beim Neuladen. Notizen bleiben unabhängig von neuen Abfragen. Kein Login, keine Team-Synchronisierung.

theme.js ist gegenüber Arbeitsbeginn unverändert. Persönliche light/dark-Wahl hat Vorrang vor System. Frühe Anwendung vor CSS; DOMContentLoaded bindet die Knöpfe. data-theme, colorScheme, theme-color und aria-pressed werden synchron gesetzt. Ohne matchMedia gilt Hell. Systemwechsel nur ohne persönliche Wahl; storage-Synchronisierung betrifft nur Theme. Gesperrter Speicher erlaubt die Sitzungswahl. Notizschlüssel werden vom Theme nicht berührt.

Native showModal/close-Dialoge für Notiz, Vergleich und Erklärung. Notiztexte escaped, Felder als Werte gesetzt. Vier Beispielorte, GPS-Fehler, verspätete Antworten, maximale Vergleichsanzahl und Leerzustände behalten ihre eigene Behandlung.

## 9. Prüfumfang und Grenzen

tests.mjs bündelt Basis-, Theme-, Feature-, Live-, Karten- und Failovertests. Die Basis prüft IDs, Haversine, Validierung, Quellen, Filter, Sortierung, fehlende Zeiten, Notizen, Kontaktlinks und HTML-Struktur. Featuretests prüfen neue Kriterien, gleiche Gerichtszuordnung, Transport, Reset und GPS-Zeitfilter. Livetests simulieren Providerantworten, Caching, Abbruch, Datenmodus, Adressauswahl, sichere Ausgabe, Notiztrennung, Herkunft, begrenzte Abdeckung und Serverhandler. Kartentests simulieren Leaflet/DOM einschließlich Fehler und Retry.

83 automatisierte Prüfungen bestanden; Provider-/DOM-Antworten sind simuliert. Die neun neuen Regressionstests decken Koordinatenausgabe, 502/503/504, beide Dienste ausgefallen, Ablehnungen ohne Wechsel, leere/ungültige Antworten, Timeout/Netzfehler, Abbruch, regionale Abdeckung und Cache ab.

Zusätzlicher echter Browsernachweis am 2026-12-01: Edge unter http://127.0.0.1:4173, öffentlicher Ausgangspunkt Hamburg/Zentrum (53.5503, 10.0007), Radius 5 km, Standardfilter. ovp.dresel.systems lieferte 300 geladene OSM-Einträge; Oberfläche und zugänglicher Ergebnisbereich zeigten 300 passende Restaurants. Begrenzungshinweis sichtbar. Zuvor waren HTTP 502/429 des bisherigen Anbieters und Timeout des ersten Ausweichanbieters reproduzierbar.

Direkte Node-Abfragen waren weiterhin gesperrt; der Live-Nachweis erfolgte durch normale Browserbedienung. Keine echten Fuß-/Autorouten, Geocoding-, Karten-/Smartphoneprüfung oder umfassende visuelle Abnahme werden daraus abgeleitet. Zählstand und Ergebnis stehen im aktuellen Verlauf und Snapshot-Prüfprotokoll.

## 10. Offene technische Planung

Die ursprünglichen Ausbauvorschläge bleiben Planungen: SPE-Anmeldung, verifizierte Autoren, gemeinsamer Speicher, Rollen/Moderation, Bearbeiten/Löschen gemeinsamer Empfehlungen, Quellen-Dublettenauflösung, echte Preis-/Bewertungs-/Speisekartendaten, verfügbare Tische mit Datum/Uhrzeit/Personenzahl, belastbare Datenaktualität, Hosting und zentrale Quoten.

Vorgesehene Verträge: Restaurant mit Provider-IDs und Feldherkunft; Recommendation mit verifizierter Autor-ID und Zeitpunkt; Route mit Ursprung/Transport/Weg/Dauer/Zeitpunkt; Availability mit tatsächlichen Slots und Abrufzeitpunkt; lokaler Quellenbeleg mit URL, Restaurantbezug und zeitlicher Einordnung. Noch nicht vorhandene Daten bleiben null/unbekannt. Anbieterzugänge, serverseitige Geheimnisse, Nutzungsrechte, Aufbewahrung und Löschregeln sind vor einem entsprechenden Team-/Produktionsbetrieb zu konkretisieren.

## 11. Google Maps ohne kostenpflichtige API

**Auftrag und Kostenregel:** E-011 verlangt zuverlässigere Suche, E-012 verbietet Kosten. Implementiert ist Maps URLs als externe Suche; keine Places API, kein Cloud-Projekt, kein API-Schlüssel, keine Abrechnung und kein SDK. Es wurde kein neuer Provideradapter eingeführt.

**Formular:** index.html enthält google-search-form mit action=https://www.google.com/maps/search/, method=get, target=_blank und rel="noopener noreferrer". Das versteckte Feld api=1 bezeichnet das URL-Format; es ist kein API-Schlüssel und kein kostenpflichtiger API-Aufruf. Das sichtbare Suchfeld trägt name=query, required und maxlength=180. Der Browser kodiert den Suchtext beim Absenden. Die maximale Länge hält auch bei UTF-8-Kodierung Abstand zur dokumentierten 2.048-Zeichen-Grenze.

**Ausführung:** Kein eigener JavaScript-Handler, fetch, Geocoding, GPS-Abruf, Sitzungscache oder localStorage für diese Google-Suche. Keine Netzabfrage durch das neue Formular beim Seitenstart. Die Benutzeraktion öffnet einen neuen Tab; der vorhandene Lunchfinder bleibt geöffnet. Der Dateistarter funktioniert unverändert.

**Abgrenzung:** Keine Google-Daten werden zurückgelesen, importiert oder auf der Leaflet-Karte ausgegeben. Die vorhandenen OSM-Filter und gespeicherten Notizen werden nicht verändert. Öffnen/Absenden der Google-Suche hängt nicht von der Verfügbarkeit von Photon, Overpass oder OSRM ab. Die Google-Site selbst benötigt Internet; keine allgemeine Verfügbarkeitsgarantie.

**Darstellung:** Neue CSS-Regeln verwenden vorhandene Themevariablen und einen 650-px-Breakpoint. Sonstige Layoutregeln bleiben erhalten.

**Prüfungen:** 83 bestehende automatisierte Prüfungen erneut bestanden. Zusätzlich Formularziel, GET, neuer Tab, rel, api-/query-Feldnamen und fehlende neue externe Assets geprüft. Tatsächlich in Edge: lokale index.html im Dunkelmodus, öffentlicher Suchtext „Restaurants in Hamburg“, Klick auf den Knopf; neuer Tab mit Google Maps und Restauranttreffern. Kein privater Standort und kein API-Zugang für den Test verwendet. Kein umfassender Mobil-/Barrierefreiheitstest.

Primärquelle, am 2026-12-01 erneut geprüft: [Google Maps URLs – Format, Suche und Verwendung ohne API-Schlüssel](https://developers.google.com/maps/documentation/urls/get-started). Die in 0006 geprüfte kostenpflichtige API-Variante wird aufgrund E-012 nicht eingerichtet.

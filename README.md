# SPE Lunchfinder

Restaurants nach einem Termin direkt im Lunchfinder finden und vergleichen. Die Suche verwendet öffentliche OpenStreetMap-Dienste ohne API-Schlüssel oder Abrechnung.

## Starten

**Doppelklick auf [Lunchfinder starten.cmd](Lunchfinder%20starten.cmd)** öffnet den Lunchfinder direkt im Standardbrowser. Die Startdatei bleibt neben index.html im Projektordner; eine Node-Installation ist dafür nicht nötig. Dieser Start nutzt die Dateiansicht: Straßenkacheln benötigen weiterhin den lokalen Server, und Notizen aus localhost gehören zu einem getrennten Browserspeicher.

- **Ohne Installation:** [index.html](index.html) im Browser öffnen. Die Restaurant- und Adressabfragen benötigen Internet. In der direkten Dateiansicht zeigt die Karte Positionen ohne Straßenhintergrund.
- **Mit Straßenkarte und lokalem Server:** Node.js ab Version 20 installieren, dann im Projektordner `npm start` ausführen und [http://127.0.0.1:4173](http://127.0.0.1:4173) öffnen. Beenden mit Strg+C.
- **Tests:** `npm test`. Ein `npm install` ist nicht erforderlich.

Auf dem bei der Bearbeitung verwendeten Rechner waren Node und npm nicht im normalen Suchpfad verfügbar. Die automatisierten Tests liefen in der bereitgestellten Node-Laufzeit. Ein dauerhaft installierter System-Node wurde nicht eingerichtet.

## Restaurants finden

1. Startdatei doppelklicken. Hamburg/Zentrum ist vorbelegt. Für einen anderen Ort die Stadt, PLZ oder Adresse eingeben.
2. Bei Bedarf den Radius ändern und **Restaurants finden** wählen. Falls mehrere Orte vorgeschlagen werden, den passenden auswählen. Die Liste lädt in der App. Alternativ sucht der Standortknopf nach deiner Freigabe am aktuellen Standort.
3. Unter **Ernährung** lassen sich glutenfreie, vegetarische, vegane und laktosefreie Optionen kombinieren. Küche und Essensart stehen unter **Weitere Filter**. Für berechnete Geh- oder Fahrzeiten das Verkehrsmittel wählen und **Wegzeiten laden** nutzen. Bis zu zwölf nächstgelegene Kandidaten werden geprüft.

Die km-Angabe ist **Luftlinie**. Geladene Routen zeigen zusätzlich eine Wegstrecke und berechnete Dauer ohne Live-Verkehr. Der Minutenmodus sucht innerhalb des zuletzt gewählten km-Bereichs, anfangs 5 km. Er ist keine vollständige Suche über alle in dieser Zeit erreichbaren Orte. Eine Restaurantsuche lädt höchstens 300 OSM-Einträge; eine begrenzte Auswahl wird dauerhaft angezeigt.

OSM liefert in dieser Anbindung **keine Preise, Sternebewertungen, konkreten Speisekarten oder freien Tische**. Werden dafür Filter gesetzt, können null Treffer entstehen. Ein Telefonkontakt beweist keine telefonische Reservierung. Sitzplätze werden nur bei entsprechender OSM-Angabe angenommen. Daten können unvollständig oder veraltet sein; jeder echte Treffer verlinkt seine Quelle und zeigt den Abrufzeitpunkt.

Unter dem neuen Titelband steht am Desktop die Suche links und die Trefferliste mit aufklappbarer Karte rechts. Auf kleinen Bildschirmen folgen die Treffer unter der Suche. Zusatzangaben stehen in den Details jedes Treffers. Die Ernährungsfilter berücksichtigen dokumentierte Optionen im geladenen OSM-Bestand. Bei Zöliakie bitte die Zubereitung direkt beim Restaurant abklären.

## Beispiele und persönliche Tipps

**Beispiele** öffnet die sechs vorhandenen fiktiven Hamburger Restaurants. Damit lassen sich auch Gerichtssuche, Deftig-Einordnung, lokale Tipps, Budget und Bewertungen ausprobieren. Reale und fiktive Daten werden nicht gemischt. Kontaktaktionen bleiben bei Beispielen deaktiviert.

Eigene Notizen bleiben auf dem jeweiligen Gerät und Ursprung (Datei/localhost). Bestehende Beispielnotizen bleiben erhalten; Notizen zu echten Restaurants nutzen einen getrennten Speicher. Sie sind keine verifizierten SPE-Empfehlungen und werden nicht mit Kollegen synchronisiert. „Meine Tipps“ filtert die aktuell geladenen Restaurants. Hell/Dunkel bleibt separat gespeichert.

## Spielpause

Unter den Suchfiltern öffnet **Spielpause → Alle Spiele** die Spieleseite mit 17 Spielen. Oben stehen Pfannenfänger, Blechflitzer, Küchen-Kick, Krümel-Kurier und Snack-Pop. Sie verbinden schnelle Runden mit Tastatur- und Bildschirmsteuerung. Zu den weiteren Spielen gehören Paar-Tablett, Rezeptfolge, Zahlensprint, Falsche Zutat, Kassen-Knobelei, Servierroute, Küchenwaage, Suppentopf, Menü-Mischer und Ofenstopp. **Tablett-Tour** und **Krümel-Kletterei** sind auch direkt aus der Spielpause verfügbar und öffnen größere Spielfenster. Bei der Krümel-Kletterei springt ein Brötchen automatisch. Steuere es mit den Pfeiltasten links und rechts, A und D oder den beiden Bildschirmtasten auf die jeweils nächsten Regale. Mit der Höhe werden die Sprünge anspruchsvoller. Federn geben einen Schub, Krümel zählen je 15 Punkte und Dampfwolken beenden die Runde bei Berührung. Beim Fall aus dem Bild kannst du erneut starten. Bei der Tablett-Tour bewegst du stattdessen dein Tablett. Bring dein Tablett von der Küche zur Ausgabe und weiche den Servierwagen aus. Steuere mit Pfeiltasten, WASD oder den vier Richtungstasten am Bildschirm. Jeder Erfolg erhöht deinen Punktestand. Der Bestwert gilt bis zum Neuladen der Seite. Das Spiel läuft lokal im Browser.

## Externe Dienste

[config.js](config.js) enthält austauschbare öffentliche Endpunkte, keine API-Schlüssel:

- Adressen: [Photon von komoot](https://github.com/komoot/photon).
- Restaurants: [Dresel Overpass](https://ovp.dresel.systems/) im konfigurierten mitteleuropäischen Bereich, andernorts [Private.coffee](https://overpass.private.coffee/). Bei vorübergehendem Ausfall einmalig Private.coffee beziehungsweise [Overpass API](https://dev.overpass-api.de/overpass-doc/en/preface/commons.html).
- Routen: [OSRM / FOSSGIS](https://routing.openstreetmap.de/about.html).
- Karte: Leaflet 1.9.4 von unpkg und [OpenStreetMap-Kacheln](https://operations.osmfoundation.org/policies/tiles/).
- Datenlizenz: [OpenStreetMap / ODbL](https://www.openstreetmap.org/copyright).

Adress-, Restaurant- und Routenaktionen senden die jeweils benötigte Eingabe beziehungsweise Koordinaten an diese Dienste. Die Oberfläche erklärt dies vor der Abfrage. Persönliche Notizen werden nicht übertragen. Abfragen sind je Tab seriell, mit mindestens 1,1 Sekunden Abstand, 30 Sekunden Timeout und zehn Minuten Sitzungscache. Keine Hintergrundabfragen. Bei Restaurantabfragen nach HTTP 502/503/504, Netzwerkfehler oder Timeout höchstens ein Ausweichversuch mit unverändertem Suchbereich; kein Anbieterwechsel nach Anfragebegrenzungen, Zugriffs-/Abfrageablehnungen oder gültigen leeren Ergebnissen. Für Team- oder Dauerbetrieb sind geeignete Anbieter und eine zentrale Begrenzung über mehrere Nutzer/Tabs festzulegen. Die öffentliche Dienstverfügbarkeit ist nicht garantiert.

## Prüfstand und vollständige Dokumentation

121 automatisierte Prüfungen bestanden. Sie enthalten Prüfungen für die Spieleseite, ihre 17 Spiele und die lokalen Serverpfade. Die Daten-, DOM- und Spieladapterprüfungen verwenden simulierte Eingaben und Antworten.

Die visuelle Prüfung des Spiels war wegen fehlenden Browserzugriffs nicht möglich.

Eine bereits geöffnete Seite mit **Strg+F5** aktualisieren.

Der vollständige Stand einschließlich Originalaufträgen, Soll/Ist, offenen Punkten und Versionsarchiv steht im [Projektverlauf](projektverlauf/README.md). Einstieg: [Spezifikation](projektverlauf/SPEZIFIKATION.md), [Technik](projektverlauf/TECHNIK.md), [Regeln](projektverlauf/REGELN.md), [Entscheidungen](projektverlauf/ENTSCHEIDUNGEN.md). Die Arbeitsanweisung steht in [AGENTS.md](AGENTS.md). Jede Projektänderung erhält einen nummerierten Vollstand. Bei Anwendungsänderungen werden auch die vollständigen Quell- und Prüfdateien archiviert. Ein Sub-Agent prüft die Projektregeln für den jeweiligen Auftrag. Frühere Fassungen bleiben erhalten.

Der Weihnachtsfeier-Prototyp im übergeordneten Ordner gehört nicht zu diesem Projekt.

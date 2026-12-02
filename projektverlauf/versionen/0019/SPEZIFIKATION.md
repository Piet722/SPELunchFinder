# SPE Lunchfinder – vollständige Produktspezifikation

Stand: 2026-12-02 · Dokumentfassung 0019
Grundlagen: E-001 bis E-026 in IDEEN.md; aktueller Quellcode. Historische Fassungen bleiben unter versionen/ erhalten.

## 1. Geltung, Aufträge und Reifegrad

Diese Datei enthält fachlichen Soll-/Ist-Stand, Einschränkungen, offene Entscheidungen und Abnahmekriterien. **Vorhanden** bedeutet implementiert. **Beispiel** bedeutet ausschließlich fiktive Daten. **Offen** bedeutet nicht implementiert oder ohne geeignete Daten. Implementierung und erfolgreicher Live-Nachweis sind getrennte Aussagen.

E-003 und E-005 beauftragten Gestaltung und Hell-/Dunkelmodus; E-004 beauftragt laufende vollständige Dokumentation. E-006 beauftragt die Software anhand der Projektvorgaben, E-007 zusätzlich externe Restaurantdaten. E-008/E-009 beauftragen die Reparatur einer mit HTTP 502 scheiternden echten Suche. Technische Entscheidungen innerhalb dieses Umfangs sind keine rückwirkend behauptete Freigabe früherer Arbeit.

Beim Beginn dieses Schritts waren Gerichtssuche, Deftig, lokale Quellen, Essensart, Verkehrsmittelwahl, Reservierungsfilter und eine Karte bereits im nicht archivierten Arbeitscode vorhanden. Die Fachartefakte 0002 beschrieben sie noch als offen. Diese Diskrepanz wird mit H-006 ausdrücklich berichtigt. Der damalige Zeitpunkt und Auftrag dieser Zwischenänderungen werden nicht erfunden.

Die Hauptsuche beginnt im Modus **Echte Restaurants**, ohne automatisch Daten abzufragen. **Beispiele** bleibt separat erreichbar. Die sechs fiktiven Restaurants, vier Beispielorte und vorhandenen Notizen bleiben erhalten. Echte OSM-Einträge stammen aus Overpass, freie Adressen aus Photon, berechnete Routen aus OSRM/FOSSGIS. Die Implementierung ist automatisiert mit simulierten Antworten geprüft. Am 2026-12-01 wurden im echten Edge-Browser 300 OSM-Einträge für Hamburg/Zentrum im 5-km-Bereich geladen und 300 passende Treffer angezeigt. Dies bestätigt diesen Restaurantdurchlauf, keine umfassende visuelle Abnahme oder Live-Abnahme der übrigen Dienste.

### Restaurantliste als Hauptsuche

**Quelle:** E-013 und Kostenregel E-012. Ein Formular nimmt Ort, PLZ oder Adresse an. Der bekannte Ausgangspunkt Hamburg/Zentrum ist vorbelegt. „Restaurants finden“ lädt für einen bereits bekannten oder eindeutig gefundenen Ort direkt die Restaurants. Bei mehreren Kandidaten startet die Auswahl des passenden Orts auch die Restaurantabfrage. Nach erfolgreicher Standortfreigabe startet die Suche am aktuellen Standort.

Die Treffer erscheinen in der App. Statusmeldungen unterscheiden Ortssuche, Auswahl, Restaurantabruf und Dienstfehler. Radius und Verkehrsmittel stehen am Suchformular. Weitere Filter sind einklappbar und gelten auch geschlossen. Preise, Bewertungen und weitere unbekannte Merkmale erfüllen keine entsprechenden Filter. Die externe Google-Maps-Restaurantsuche aus 0007 wurde entfernt. Die getrennten Beispiele, Karte, Vergleich, lokalen Notizen und Route zu einem ausgewählten Restaurant bleiben verfügbar.

### Lokaler Start per Doppelklick

**Quelle:** E-010. Die Datei Lunchfinder starten.cmd im Projektordner öffnet die danebenliegende index.html im zugeordneten Standardbrowser. Der Pfad wird relativ zur Startdatei bestimmt, einschließlich Leerzeichen; kein fest eingebauter Benutzerpfad. Fehlt index.html, bleibt eine verständliche Meldung sichtbar. Kein Node erforderlich, kein Server und kein automatischer Restaurantabruf werden gestartet. Die bestehenden Grenzen der Dateiansicht (keine Straßenkacheln, von localhost getrennter lokaler Speicher) gelten weiterhin.

### Reparierte Restaurantabfrage und Dienstfehler

Die Abfrage fordert Tags und Koordinaten von Nodes sowie Mittelpunkte von Ways/Relations an. Suchpunkt, Radius und Filter bleiben beim Dienstwechsel gleich. In einem konservativ begrenzten mitteleuropäischen Bereich wird der Europa-Dienst ovp.dresel.systems verwendet; außerhalb dieses Bereichs die weltweite Instanz overpass.private.coffee. Die genauen Grenzen stehen in TECHNIK.md. Dadurch wird außerhalb Europas keine leere Europa-Antwort als weltweite Suche ausgegeben.

Bei HTTP 502/503/504, Netzwerkfehler oder Timeout erfolgt höchstens ein zweiter Versuch: regionaler Dienst → private.coffee, ansonsten private.coffee → overpass-api.de. HTTP 429, Zugriffs-/Abfrageablehnungen, ungültige Antworten, Overpass-Fehlermeldungen und gültige leere Ergebnisse lösen keinen Anbieterwechsel aus. Abbruch und Standortwechsel verhindern veraltete Treffer. Fortschritt und erfolgreicher Anbieter werden angezeigt. Scheitern beide Dienste, bleibt eine Fehlermeldung ohne Ersatzdaten.

## 2. R-01 – Budget und Preisspanne

**Quelle:** E-001 Abschnitt 3; E-002 Wunsch 1.

Budget pro Person und nachvollziehbare Preisspannen müssen sichtbar sein. Unbekannte Preise sind weder kostenlos noch günstig. Geschätzte Preise tragen eine entsprechende Kennzeichnung.

**Vorhanden:** Alle Preisklassen, bis ca. 15 €, 25 € oder 40 €. Der obere Spannenwert darf das Budget nicht übersteigen. Spannen müssen endliche, nicht negative Werte mit von ≤ bis enthalten. Unvollständige oder ungültige Spannen erfüllen keinen Budgetfilter. Preissortierung verwendet das obere Ende; unbekannte Werte stehen hinten.

Beispieldaten enthalten fiktive Spannen. Die echte OSM-Anbindung liefert keine verlässlichen Preisspannen; echte Treffer haben deshalb „Preis unbekannt“ und erfüllen keinen aktiven Budgetfilter.

**Offen:** Freie Beträge, Mindestbudget, Preisbestandteile und gerichtsspezifische statt allgemeiner Preise sowie eine geeignete echte Preisquelle.

## 3. R-02 – Küche, genaue Essensangabe und Deftig

**Quelle:** E-001 Abschnitt 3; E-002 Wunsch 2.

Auswahl einer Küche umfasst Alles, Italienisch, Burger, Asiatisch und Regional. Unter „Ernährung“ sind glutenfreie, vegetarische, vegane und laktosefreie Optionen einzeln oder gemeinsam auswählbar. Jede Auswahl steht für dokumentierte Optionen am Restaurant.

Die freie Gerichtseingabe wird normalisiert: Groß-/Kleinschreibung, Akzente, ß, Leerzeichen und Satzzeichen. Alle Suchwörter müssen als Teilzeichenfolgen im Namen desselben hinterlegten Gerichts vorkommen. Eine Eingabe ohne verwertbare Buchstaben/Ziffern liefert keine Treffer. Es gibt keine automatische Synonymerkennung und keine Ableitung eines Gerichts aus einer Küche.

Deftig ist eine ausdrücklich pro Gericht hinterlegte Einordnung: Ja = herzhaft/sättigend, Nein = eher leicht. Keine Nährwert- oder medizinische Aussage. Bei Kombination mit Gerichtssuche müssen beide Kriterien dasselbe Gericht erfüllen. Fehlende Einordnung erfüllt weder Ja noch Nein.

**Beispiel:** Konkrete fiktive Gerichte und deren Einordnung sind vorhanden.
**Echt:** Küchen stammen aus OSM-Tags. Pizza wird nicht pauschal als Italienisch ausgelegt; Ernährungsoptionen stammen aus passenden diet-Tags. Bei vegetarisch und vegan wird weiterhin auf passende Küchentags zurückgegriffen, falls der jeweilige diet-Tag fehlt. Widersprüchliche Angaben werden konservativ behandelt. Gluten- und Laktosefreiheit benötigen je einen eigenen positiven Eintrag. Die Option „Glutenfrei“ zeigt einen Hinweis zur Abklärung der Zubereitung bei Zöliakie. Speisekarten und Deftig-Belege werden nicht geliefert. Gericht-/Deftig-Filter ergeben deshalb für echte OSM-Einträge keine bestätigten Treffer.

**Offen:** Belegte Speisekarten, fachlich abgestimmte Einordnung echter Gerichte, Synonyme und weitere Kategorien.

## 4. R-03 – Quellen und Geheimtipps

**Quelle:** E-001 Abschnitt 2; E-002 Wunsch 3.

SPE, Internet und lokale Tipps sind drei gleichzeitig auswählbare Quellen. Innerhalb dieser Auswahl gilt ODER; keine aktive Quelle bedeutet null Treffer. Quellen bleiben auf den Karten sichtbar, mehrfach zugeordnete Datensätze werden nicht pro Quelle dupliziert.

**Beispiel:** Sechs fiktive Restaurants, vier mit SPE-, fünf mit Internet- und zwei mit lokaler Quelle. Eine eigene Beispielnotiz ergänzt wie bisher die Prototyp-SPE-Kennzeichnung. Beispielpersonen sind keine verifizierten Mitarbeiter. Lokale Hinweise heißen ausdrücklich fiktive Beispiele.

**Echt:** Overpass liefert OSM-Einträge als Internetquelle. Jeder Eintrag besitzt eine OSM-ID, einen direkten Quellenlink und einen Abrufzeitpunkt. Gleiche OSM-IDs werden dedupliziert. Verschiedene OSM-Objekte werden nicht ungesichert zusammengelegt; Dubletten im zugrunde liegenden OSM-Bestand bleiben möglich. OSM-Eintrag bedeutet keine kuratierte Empfehlung, Sternebewertung oder Geheimtipp. Eigene Notizen verleihen echten Restaurants keine SPE-Herkunft.

Der externe Link „Lokale Blogs & Stadtmagazine durchsuchen“ öffnet eine DuckDuckGo-Suche mit Orts- und Essensbezug. Er heißt ausdrücklich externe Suche; ihre Ergebnisse werden weder importiert noch als durch die App gefiltert ausgegeben.

**Offen:** Echte kuratierte lokale Quellen, Artikelbelege und deren Aktualität, verifizierte SPE-Empfehlungen und quellenübergreifende Dublettenauflösung.

## 5. R-04 – Standort und Adresssuche

**Quelle:** E-001 Abschnitt 1; E-002 Wunsch 4.

Browser-Geolocation erfolgt nach einem Klick, mit Genauigkeit soweit verfügbar. Fehlende Unterstützung, Ablehnung, ungültige Koordinaten und Zeitüberschreitung erhalten Meldungen. Veraltete GPS-Antworten dürfen keine neu gewählte Position überschreiben. Koordinaten werden nicht im lokalen Notiz- oder Themespeicher gespeichert.

**Beispiel:** Vier feste Ausgangsorte: 20095 Hamburg/Zentrum, 20457 Hamburg/HafenCity, Hamburg Hauptbahnhof, 22765 Hamburg/Altona. Nur deren Labels und definierte Aliasse werden akzeptiert. Unbekannte Eingaben erhalten eine erklärende Meldung.

**Echt:** Nach Absenden ab zwei Zeichen fragt Photon nach bis zu fünf Adresskandidaten. Ein eindeutiger Kandidat wird übernommen und startet die Restaurantabfrage. Bei mehreren Kandidaten startet die Abfrage erst nach der Ortsauswahl. Fehler oder leere Antworten erzeugen keine Koordinaten. Keine Suchabfrage während des Tippens.

Die Datenmodi behalten ihre jeweiligen Ausgangspunkte. Nach einem echten Standortwechsel wird die geladene Restaurantmenge entfernt; neu laden ist erforderlich. Laufende Suchantworten werden abgebrochen beziehungsweise verworfen. Ein bloßer GPS-Klick löst noch keine Restaurantsuche oder Routinganfrage aus.

## 6. R-05 – Entfernung, Zeit und Verkehrsmittel

**Quelle:** E-001 Abschnitt 1; E-002 Wunsch 4; G-04.

Auto und Zu Fuß sind auswählbar. km bezeichnet Haversine-Luftlinie, keine Fahrstrecke. Standard 5 km, Bereich 1–30 km. Minuten: Standard 15, Bereich 1–45. Beide Einheiten merken ihren letzten Grenzwert. Wechsel von Standort oder Verkehrsmittel lockert keine Grenze.

**Beispiel:** Getrennte feste Fahr- und Gehzeiten nach Beispielort-ID. Nur ein Beispielausgangspunkt hat diese Werte; GPS erzeugt keine erfundenen Zeiten.

**Echt:** „Wegzeiten laden“ berechnet über OSRM/FOSSGIS bis zu zwölf nächstgelegene Kandidaten, die die anderen aktiven Filter innerhalb des km-Suchbereichs erfüllen. Die Antwort muss eine gültige Route mit nicht negativer Dauer und Wegstrecke enthalten. Ein Anknüpfen an das Wegenetz über 150 m vom angegebenen Ausgangs- oder Zielpunkt wird nicht als passende Route akzeptiert. Route und Transportprofil sind an den exakten Ausgangspunkt gebunden.

Dauer wird in Minuten, Wegstrecke in Kilometern dargestellt. Die Anzeige rundet Minuten nach oben, der Filter vergleicht den ungerundeten Wert. Berechnete Zeiten enthalten keinen Live-Verkehr. Luftlinie bleibt zusätzlich erkennbar. Routenlinks zu Google Maps verwenden das gewählte Verkehrsmittel.

Im Minutenmodus gilt der zuvor gewählte km-Suchbereich, anfangs 5 km Luftlinie. Die Oberfläche benennt diese Suchabdeckung. Es wird keine vollständige Erreichbarkeitssuche behauptet. Nicht geladene/fehlerhafte Routen erfüllen keinen Zeitfilter; es können null Treffer entstehen. Ein fehlgeschlagener Teil der Routenladung lässt bereits passende Routen stehen und meldet die Einschränkung.

**Korrektur zu 0002:** Der automatische Minuten-zu-km-Fallback ist nicht mehr vorhanden. Der bei Beginn vorgefundene korrigierte Code wurde geprüft und im aktuellen Auftrag übernommen.

**Offen:** Vollständige Erreichbarkeitssuche, verkehrsaktuelle Fahrzeiten, geeigneter Anbieter für Team-/Dauerbetrieb. Die zwölf Routen sind eine offengelegte technische Begrenzung, keine Behauptung, weitere Restaurants seien ungeeignet.

## 7. R-06 – Tisch, Wartezeit, Reservierung und Rezensionen

**Quelle:** E-001 Abschnitt 4; E-002 Wunsch 5.

Reservierungsart, tatsächliche freie Tische für Zeitpunkt/Personenzahl, aktuelle Auslastung und historische Erfahrungen sind unterschiedliche Aussagen. Buchungslink oder Telefonnummer beweisen keine freie Kapazität. Unbekannte Wartezeit ist nicht null; Fastfood garantiert keine Sofortbedienung.

**Vorhanden:** Filter für alle, ohne Reservierung, telefonisch und online. In Beispielen sind die Arten fiktiv; reale Kontakte bleiben deaktiviert. Ein vorhandener Beispieltipp zur Tischsuche ist ausdrücklich eine Erfahrung und kein Live-Wert.

Echte Einträge erhalten eine Reservierungsart nur aus expliziten Daten: validierter Reservierungslink, reservation=no oder reservation=phone. Ein allgemeiner Telefonkontakt oder eine Homepage genügt nicht. Fehlende Angabe bleibt unbekannt und erfüllt keinen entsprechenden Filter. Eine Telefonnummer kann trotzdem eine Anrufaktion ermöglichen.

**Nicht vorhanden:** Live-Auslastung, verfügbare Tische, Wartezeitberechnung, systematische Rezensionsauswertung. Die gewählten OSM-Dienste liefern diese Aussagen hier nicht. Keine erfundenen Rezensionen, kein Auslastungswert aus einer Sternebewertung.

**Offen:** Geeigneter Verfügbarkeits-/Bewertungsanbieter, Datenzugang, Nutzungsrechte, Aktualität, Zeitpunkt/Personenzahl und Darstellung historischer Erfahrungen.

## 8. R-07 – Schnell essen oder hinsetzen

**Quelle:** E-002 Wunsch 6.

Filter: Egal, Schnellessen/Imbiss, Hinsetzen. Eigenschaften können sich überschneiden. Beispiel Bunwerk bietet beides, Falafelpunkt nur Schnellessen.

Echte Schnellessen-Zuordnung benötigt amenity=fast_food. „Hinsetzen“ benötigt indoor_seating=yes oder outdoor_seating=yes. Ein allgemeines Restaurant-Tag beweist in dieser Umsetzung keine Sitzplätze. Unbekannte Angaben erfüllen keinen gesetzten Filter.

Essensart, Sitzplatzangebot, Bedienung und Wartezeit bleiben getrennt. Es wird weder eine garantierte Geschwindigkeit noch ein freier Sitzplatz behauptet.

## 9. R-08 – Interaktive Karte

**Quelle:** E-002 Wunsch 7.

Aufklappbare Leaflet-Karte mit OpenStreetMap-Straßenhintergrund. Verschieben, Zoomen und Marker-Popups sind möglich. „Restaurant ansehen“ führt zum zugehörigen Kartentitel in der Liste. Karte und Liste erhalten dieselbe gefilterte Menge; der Ausgangspunkt ist ein eigener, anders gestalteter Marker. Fehlende Koordinaten erzeugen keinen Restaurantmarker.

Externe Kartenbibliothek und Stile laden erst beim Öffnen, mit fester Version und Integritätsprüfung. Erst nach Laden beider Ressourcen wird die Karte initialisiert. Netzwerkfehler erhalten eine Meldung und erneuter Versuch durch Schließen/Öffnen ist möglich. Fehlerhafte Straßenkacheln lassen Positionen und Liste nutzbar; der Hinweis bleibt nach Filteränderung sichtbar.

In der direkten Datei-Ansicht wird kein OSM-Straßenhintergrund geladen, da kein HTTP-Referer vorhanden ist. Positionskarte mit Erklärung; Straßenkarte über den lokalen Server. Quellenattribution bleibt sichtbar. Keine Offline-Kacheln und kein Bulk-Download.

## 10. R-09 – Trefferangaben, Bewertungen und Parken

**Quelle:** E-001 Abschnitte 3/4; E-002.

Karten zeigen Name, Küche, Adresse soweit vorhanden, Luftlinie/Dauer und bekannte Ernährungsoptionen mit Herkunft. Die Route, Vergleichsauswahl und Tippaktion sind direkt erreichbar. Die aufklappbaren Details zeigen Preis, Bewertung mit Anzahl, Quelle, Parken, Reservierung, lokale Notizen und Kontaktaktionen. Die Lebensmittelillustrationen sind keine Restaurantfotos. Echte Karten verwenden eine neutrale Illustration.

Bewertungsfilter: alle, ab 4,0, 4,5 oder 4,7. Gültige Bewertung benötigt eine endliche Zahl 0–5 und eine positive ganze Anzahl. Fehlende oder ungültige Werte stehen bei Sortierung hinten und erfüllen keinen Mindestwert. Die OSM-Anbindung setzt keine solchen Werte.

Parkmöglichkeiten sind keine aktuell freien Parkplätze. Beispiele enthalten eigenen Parkplatz, Straßenparkplätze, nahes Parkhaus oder unbekannt; Hinweise sind ihrer Beispielquelle zugeordnet. Im echten Adapter werden Parkangaben konservativ als unbekannt behandelt.

Der Abrufzeitpunkt eines OSM-Datensatzes ist kein Nachweis einer aktuellen Vor-Ort-Prüfung. Bei Nutzung des zehnminütigen Sitzungscaches bleibt der ursprüngliche Abrufzeitpunkt erhalten.

## 11. R-10 – Filter, Datenabdeckung und Sortierung

**Quelle:** E-001; E-002 Grenze 4; REGELN.md G-04.

Filtergruppen gelten gemeinsam als UND, Quellen intern als ODER. Küche ist eine Einzelauswahl. Alle gewählten Ernährungsoptionen müssen für dasselbe Restaurant vorliegen. Die Auswahl ist auch bei eingeklappten weiteren Filtern am Ergebniskopf sichtbar. Bei null Treffern mit geladenen Einträgen weist der Leerzustand auf mögliche Datenlücken hin. Budget, Bewertung, Gericht/Deftig, Essensart, Reservierungsart, Entfernung/Zeit und Meine Tipps bleiben bei Abfragen wirksam. Unbekannte Eigenschaften erfüllen keine aktive harte Bedingung. Keine automatische Lockerung, keine Beispielersatzdaten bei Netzwerkfehlern.

Die echte Restaurantsuche lädt höchstens 300 OSM-Einträge aus dem km-Bereich; die Abfrage fordert 301 zur Erkennung einer Begrenzung an. Bei Begrenzung wird dauerhaft auf eine unvollständige Auswahl hingewiesen. OSM ist auch darunter kein garantiert vollständiges Restaurantverzeichnis. Eine Vergrößerung des km-Bereichs entfernt die bisherige Menge und fordert erneutes Laden. Eine Verkleinerung filtert den vorhandenen Bestand.

Sortierungen: Luftlinie, verfügbare Wegzeit, Bewertung und oberes Preisende. Fehlende Werte hinten, Bewertungsgleichstand nach größerer Anzahl, weiterer Gleichstand nach Namen. Die Sortierung ändert die Filtermenge nicht. Leere Listen, Ladefehler und fehlende Zeitdaten werden ausdrücklich erklärt. „Filter zurücksetzen“ ist eine bewusste Nutzeraktion und setzt alle Filter einschließlich neuer Kriterien zurück.

## 12. R-11 – Persönliche Empfehlungen und Speicherung

**Quelle:** E-001 Abschnitt 2; E-002 Wunsch 3.

Eine lokale Notiz pro Restaurant, 1–240 Zeichen, Name optional bis 40 Zeichen; leerer Name wird „Ich“. Erneutes Speichern aktualisiert diese Notiz. Texte werden bereinigt, beschränkt und sicher als Text dargestellt. Bei gesperrtem Speicher gibt es einen Sitzungshinweis.

Bestehender Beispielschlüssel: spe-lunchfinder:notes:v1. Neuer getrennter Schlüssel für echte OSM-IDs: spe-lunchfinder:live-notes:v1. Eine neue Suche löscht gespeicherte Notizen nicht. „Meine Tipps“ zeigt passende Notizen innerhalb des aktuell geladenen Bestands; es ist kein Suchverzeichnis aller jemals gespeicherten Restaurants. Unterschiedliche Browser/Ursprünge besitzen getrennte lokale Speicher.

Keine Anmeldung, verifizierte SPE-Identität, gemeinsame Datenbank, Synchronisierung oder Moderation. Kein Formular für neue Restaurants außerhalb des jeweiligen Datenbestands. Eigene echte Notizen erzeugen keine SPE-Quelle. Vorhandene Beispielnotizen und der Theme-Schlüssel bleiben erhalten.

## 13. R-12 – Vergleich und direkte Aktionen

**Quelle:** E-001 Abschnitt 4.

Vergleich von zwei bis drei Restaurants. Ein viertes wird mit Hinweis abgewiesen. Filterwechsel lassen die Auswahl erhalten. Die Datenmodi besitzen getrennte Auswahlen; beim erneuten Laden des echten Bestands werden darin nicht mehr enthaltene IDs aus dessen Auswahl entfernt.

Die Vergleichstabelle zeigt Quelle, Küche, Luftlinie, Wegzeit mit Beispiel-/Berechnet-Kennzeichnung, Preis, Bewertung, Parken, Reservierung und Notiz. Bereits ausgewählte, aktuell ausgefilterte Restaurants dürfen im Vergleich bleiben; Liste und Karte bleiben filtertreu.

Route, Anrufen und Reservieren sind nur mit geeigneten Angaben aktiv. Routenlinks verwenden echte Koordinaten und ausgewähltes Verkehrsmittel. Telefonnummern werden validiert; externe Webseiten müssen HTTPS verwenden. Reservieren setzt eine belegte Buchungsadresse beziehungsweise explizite Telefonreservierungsart voraus. Keine Buchung oder Navigation wird ohne Klick ausgelöst. Alle Demoaktionen bleiben deaktiviert.

## 14. R-13 – Bedienung und Darstellung

**Quelle:** E-001; E-003; E-005; E-006/E-007.

Am Desktop bilden Such- und Trefferbereich zwei Spalten. Bis einschließlich 850 CSS-Pixel stehen sie untereinander. Die Trefferliste ist in beiden Layouts einspaltig und enthält die aufklappbare Karte. Ein nachtblaues Titelband eröffnet die Suche. Hell- und Dunkelmodus verwenden Creme- und Blautöne, Bernstein für den Suchknopf und Salbei für Ernährungslabels und Hinweise.

Native Dialoge bieten Schließen-/Abbrechenknöpfe, Formularzuordnungen, Fokusmechanismen und zugängliche Namen. Statusmeldungen und Leeransichten erklären Fehler. Die vollständige Gestaltung steht in DESIGN.md. Eine vollständige visuelle oder Barrierefreiheitsabnahme fehlt weiterhin.

## 15. R-14 – Hell-/Dunkelmodus

**Quelle:** E-005.

Navigation mit Hell/Dunkel und Sonne/Mond; aktiver Zustand visuell und aria-pressed. Mobile Beschriftungen sind platzsparend ausgeblendet, zugängliche Namen erhalten.

Die gespeicherte persönliche Wahl wird vor dem Stylesheet angewandt. Ohne gültige Wahl gilt die Systemdarstellung einschließlich Änderungen; ohne matchMedia gilt Hell. Bewusste Wahl hat Vorrang. Offene Tabs desselben Ursprungs übernehmen storage-Ereignisse; gesperrter Speicher erlaubt die Sitzungswahl. color-scheme und Browser-Themenfarbe wechseln mit.

Eigener Schlüssel spe-lunchfinder:theme:v1. Keine Änderung von Notizen, Restaurantdaten, Filtern, Standort oder Vergleich; keine serverseitige Kontospeicherung.

## 16. R-15 – Tablett-Tour

„Spielpause“ unter den Suchfiltern bietet die Spieleseite und direkte Einstiege in die bisherigen beiden Spiele. „Tablett-Tour“ führt zum Spiel mit Servierwagen. Die Spielfigur trägt ein Tablett von der Küche zur Ausgabe und weicht Servierwagen aus. Jede Ankunft gibt einen Punkt und bringt die Figur zurück in die Küche. Beim Zusammenstoß endet die Runde. Servierwagen werden mit dem Punktestand schneller und ändern zwischen Überquerungen ihre Startpositionen.

Die Steuerung funktioniert mit Pfeiltasten, WASD und vier Richtungstasten unter dem Spielfeld. Es gibt Start, Neustart, Pause und Schließen. Beim Wechsel in einen ausgeblendeten Tab pausiert die Runde. Der Bestwert gilt bis zur nächsten Seitenladung. Spiel und Restaurantdaten haben keine gemeinsame Speicherung oder Netzwerkverbindung.

## 17. R-16 – Krümel-Kletterei

„Krümel-Kletterei“ öffnet ein eigenständig gestaltetes Hüpfspiel. Ein Brötchen springt automatisch von Regalen ab. Die Kamera folgt nach oben, während weitere Regale erzeugt werden. Über Pfeiltasten, A und D oder die beiden gehaltenen Bildschirmtasten lässt sich das Brötchen lenken. Die Regalabstände und möglichen seitlichen Versätze nehmen stufenweise zu, während die Regale schmaler werden. Eine mittig getroffene Feder erhöht den nächsten Absprung. Jeder Krümel gibt 15 Punkte. Der Punktestand setzt sich aus der erreichten Höhe und den Krümelpunkten zusammen. Bei einer Kollision mit einer wandernden Dampfwolke oder beim Fall aus dem Bild endet die Runde. Die Pause wird manuell ausgelöst oder beim Wechsel in einen verdeckten Tab aktiviert. Der Bestwert gilt pro Seitenladung.

## 18. R-17 – Spieleseite

„Alle Spiele“ öffnet eine größere Spieleseite mit fünf Actionspielen im vorderen Abschnitt und zwölf weiteren Spielen im zweiten Abschnitt. Dazu gehören Tablett-Tour und Krümel-Kletterei. Die neuen Spiele bieten Aufgaben für Gedächtnis, Rechnen, Orientierung, Logik und Timing. Ein Spielstart zeigt eine eigene grafische Bühne, Aufgabenhinweis, Bedienelemente und Ergebnis. Die Grafik stellt den aktuellen Zustand dar. Kurze Animationen begleiten relevante Aktionen und folgen der Einstellung für reduzierte Bewegung. Die Spieleseite bietet den Wechsel zur Übersicht und den Neustart. Die beiden bestehenden Spiele öffnen größere Dialoge mit größeren Spielfeldern. Das Spielangebot funktioniert mit Maus, Touch und Tastatur und läuft im Browser.

## 19. R-18 – Actionspiele

Pfannenfänger, Blechflitzer, Küchen-Kick, Krümel-Kurier und Snack-Pop bieten zeitbegrenzte Echtzeitrunden. Sie kombinieren Fangen, Ausweichen, Ballspiel, Sammeln und Reaktion. Die Runden starten per Schaltfläche. Die Lenkung erfolgt per Tastatur oder Bildschirmtasten, bei Snack-Pop per Nummerntaste, Tap oder Klick. Punkte, Bestwert pro Seitenladung, Zeit und Herzen sind sichtbar. Spielpause, Neustart und Rückkehr zur Übersicht stehen zur Verfügung.

## 20. Abnahmekriterien und Nachweis

| ID | Kriterium | Aktueller Stand |
| --- | --- | --- |
| A-01 | Höchstbudget und gültige Spanne strikt prüfen. | Automatisiert; echte Preise fehlen. |
| A-02 | Küche, Budget und Bewertung gemeinsam erfüllen. | Automatisiert. |
| A-03 | Quellen-ODER ohne Duplikate; keine Quelle = null Treffer. | Automatisiert. |
| A-04 | Fehlende/ungültige Bewertung erfüllt keinen Mindestwert. | Automatisiert. |
| A-05 | GPS erzeugt keine fiktiven Wegzeiten. | Automatisiert. |
| A-06 | Zeitfilter bei Standortwechsel erhalten. | Automatisiert; frühere Abweichung korrigiert. |
| A-07 | Genaue Essenssuche benötigt hinterlegtes Gericht. | Automatisiert; echte Speisekarten offen. |
| A-08 | Gericht und Deftig müssen denselben Datensatz erfüllen. | Automatisiert; echte Klassifizierung offen. |
| A-09 | Lokale Tipps mit ehrlicher Herkunft. | Beispiele vorhanden; echte kuratierte Quellen offen. |
| A-10 | Routen nach Verkehrsmittel/Ausgangspunkt trennen. | Simulierte Provider- und Logiktests; Live-Nachweis offen. |
| A-11 | Erfahrung nicht als Live-Tischzusage ausgeben. | Beispiele gekennzeichnet; echte Auswertung offen. |
| A-12 | Essensart/Sitzplätze bei unbekannten Angaben ausschließen. | Automatisiert. |
| A-13 | Karte und Liste enthalten dieselben passenden Restaurants. | DOM-/Kartenadaptertests; visuelle Prüfung offen. |
| A-14 | Vergleich maximal drei; aktive Filter nicht verändern. | Bestehende Logik/DOM-Tests; Datenmodi getrennt. |
| A-15 | Notizen sicher darstellen und Speicherfehler melden. | Automatisierte Prüfung; getrennte echte/Beispielnotizen. |
| A-16 | Demorestaurants ohne echte Kontaktaktionen. | Automatisiert. |
| A-17 | Unbekannte/mehrdeutige Adresse nicht erfinden; alte Antworten verwerfen. | Provider-/DOM-Simulationen. |
| A-18 | Funktionen bleiben im Auftrag. | Nutzeraufträge und Auswahl sind in IDEEN.md dokumentiert. |
| A-19 | Vollständige aktuelle Dokumente und Archive erhalten. | Vollstand 0019 mit Manifest, Prüfprotokoll und archivierter Anwendung. |
| A-20 | Hell/Dunkel, zugängliche Zustände, gespeicherte Wahl. | Zehn Theme-Simulationen. |
| A-21 | Systemdarstellung und gesperrter Speicher. | Automatisiert. |
| A-22 | Farbwahl und alte Notizen erhalten. | Separate Schlüssel; die Browser-Themenfarben folgen der neuen Gestaltung. Die Daten und Notizschlüssel entsprechen dem bisherigen Stand. |
| A-23 | Echte Daten niemals mit Beispielen vermischen. | Provider-/DOM-Tests. |
| A-24 | Such- und Routenbegrenzung offenlegen, Fehler ohne Ersatztreffer. | Automatisierte Fehler-/Failoverfälle; UI-Hinweise; erfolgreicher Hamburg-Abruf im Browser. |
| A-25 | Datenauskunft mit Quellenlink und tatsächlichem Abrufzeitpunkt. | Adaptertests prüfen die Quelle und die Cachezeit. |
| A-26 | Kombinierte Ernährungsfilter, konservative Tag-Auswertung, gleiche Kandidaten für Karte, Liste und Wegzeit und vollständiges Rücksetzen. | Daten- und DOM-Adaptertests. |
| A-27 | Zwei Hauptbereiche am Desktop, gestapelt mobil und kompakte Treffer mit aufklappbaren Details. | Nachweise in H-012 und im Prüfprotokoll. |
| A-28 | Änderungen erfüllen die fünf Projektregeln aus E-017. | Unabhängige Prüfung und Nachweis im jeweiligen Versionsstand. |
| A-29 | Tablett-Tour öffnet über den normalen Einstieg und bietet Steuerung, Punkte, Pause und Neustart. | Spiel- und Serveradaptertests. Visuelle Browserprüfung offen. |

Der konkrete Zählstand und tatsächlich ausgeführte Nachweise stehen in VERLAUF.md und im Prüfprotokoll des jeweiligen Versionsstands. Tests mit simuliertem DOM oder Providerantworten ersetzen keine echte Browser-, Smartphone- oder Live-Abnahme.
| A-30 | Krümel-Kletterei öffnet aus der Spielpause und bietet Steuerung, Höhe, Pause und Neustart. | Spiel- und Serveradaptertests. Visuelle Browserprüfung offen. |
| A-31 | Größere Regalabstände, Sprungfeder, Krümelbonus und Dampfwolken sind spielbar. | Zeichnungs- und Spielsimulation mit deterministischer Regalfolge. |
| A-32 | Die Spieleseite bietet zehn neue Spiele, die zwei bisherigen Spiele und größere Spielfenster. | Spielfälle je Modell, Dialogadapter und Serverpfad. Browser-Sichtprüfung offen. |
| A-33 | Spielkarten und Bretter der zehn neuen Spiele zeigen lokale Illustrationen und bewegtes Zustandsfeedback. | DOM-Adapter mit Canvas-Aufrufen, Animationszuständen, Prüfung auf reduzierte Bewegung und Serverpfad. |
| A-34 | Action-Katalog bietet fünf Echtzeitspiele mit eigenständiger Mechanik und gemeinsamen Bedienfunktionen. | Modell- und Dialogprüfungen, Serveradapter. Visuelle Browserprüfung offen. |

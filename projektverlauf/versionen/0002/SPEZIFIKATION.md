# SPE Lunchfinder – vollständige Produktspezifikation

Stand: 2026-12-01 · Dokumentfassung 0002
Grundlagen: E-001 bis E-005 in IDEEN.md; aktueller Quellcode des Projekts.

## 1. Geltung und Status

Diese Datei ist die aktuelle fachliche Arbeitsfassung. Sie enthält ursprüngliche Anforderungen, ergänzte Wünsche, Grenzen, Abnahmekriterien und den tatsächlichen Implementierungsstand. Sie ersetzt nicht die Originalquellen.

**Vorhanden** bezeichnet implementiertes Verhalten. **Prototyp** bezeichnet Verhalten mit markierten Beispieldaten oder lokaler statt gemeinsamer Speicherung. **Wunsch/offen** bezeichnet den dokumentierten Zielumfang ohne Behauptung, er sei bereits umgesetzt. **Entscheidung offen** bezeichnet Alternativen, die der Nutzer noch nicht festgelegt hat. Ein dokumentierter Wunsch ist keine pauschale Freigabe für weitere Funktionen außerhalb eines konkreten Auftrags.

E-003 beauftragte die erste Designänderung. E-004 beauftragt die vollständige, laufend gepflegte Dokumentation. E-005 beauftragt eine vollständige Neugestaltung einschließlich Hintergrund sowie einen Hell-/Dunkelmodus. Dieser Umfang ist umgesetzt. Nach E-002 wurden die neuen Suchfunktionen bisher nicht umgesetzt; die damalige Rückfrage zum Funktionsausbau wurde nicht beantwortet. Die Funktionen aus dem ursprünglichen Prototyp bestehen weiter.

## 2. R-01 – Budget und Preisspanne

**Quelle:** E-001 Abschnitt 3; E-002 Wunsch/Ergebnis 1.

Der Nutzer legt fest, wie viel er pro Person ausgeben möchte. Jeder Treffer soll eine nachvollziehbare Preisspanne oder Preisklasse zeigen. Geschätzte Preise müssen als solche bezeichnet werden. Unbekannte Preise sind keine kostenlosen oder automatisch günstigen Angebote.

**Vorhanden:** Auswahl „Alle Preisklassen“, „Bis ca. 15 €“, „Bis ca. 25 €“, „Bis ca. 40 €“. Restaurantdatensätze besitzen eine Beispielspanne von/bis. Beim Budgetfilter muss das obere Ende der Spanne im Höchstbudget liegen. Fehlt die Spanne bei aktivem Budgetfilter, wird der Treffer ausgeschlossen. Preissortierung verwendet das obere Spannenende, unbekannte Preise stehen hinten.

**Offen:** Ob zusätzlich freie Beträge oder ein Mindestbudget gewünscht sind; welche Bestandteile der Preis enthält; wie bei einer konkreten Gerichtssuche der Gerichtspreis statt einer allgemeinen Restaurantspanne behandelt wird. Keine dieser Varianten ist als neue Funktion bereits freigegeben.

## 3. R-02 – Küche, Essenskategorie und genaue Essensangabe

**Quelle:** E-001 Abschnitt 3; E-002 Wunsch/Ergebnis 2.

Küche und Essenskategorien sollen auswählbar sein. Zusätzlich soll eine genaue Essensangabe möglich sein, beispielsweise ein bestimmtes Gericht. Gewünscht ist außerdem eine Einteilung wie „deftig ja/nein“.

Ein allgemeiner Küchentreffer darf nicht als belegter Treffer für ein konkretes Gericht gelten. Die Bedeutung von „deftig“ ist vor einer verbindlichen Filterlogik festzulegen. Eine unklare oder unbekannte Einordnung darf einen gesetzten Filter nicht scheinbar erfüllen.

**Vorhanden:** Eine Kategorie zur Zeit: Alles, Italienisch, Burger, Asiatisch, Vegetarisch, Regional. Der Vegetarisch-Filter bedeutet im bestehenden Prototyp vegetarische Optionen, nicht ausschließlich vegetarische Restaurants. Tags stammen aus Beispieldaten.

**Wunsch/offen:** Freie Gerichtseingabe, belegte Zuordnung aus Speisekarten oder anderen geeigneten Quellen, Deftig-Filter. Noch nicht entschieden sind genaue Suchsemantik, Synonyme und die fachliche Definition der Kategorien. „Vegan“ ist als Tag in einem Beispieldatensatz vorhanden, aber kein eigener auswählbarer Filter.

## 4. R-03 – Quellen und lokale Geheimtipps

**Quelle:** E-001 Abschnitt 2; E-002 Wunsch/Ergebnis 3.

Restaurants sollen über SPE-Empfehlungen und eine angebundene Internetsuche gefunden werden. Beide Quellen dürfen gleichzeitig aktiv sein; die Herkunft bleibt pro Treffer sichtbar. Ergänzend sollen lokale Seiten und deren Empfehlungen berücksichtigt werden. Der Nutzer hat ausdrücklich erwähnt, nicht nur bei Google zu suchen.

SPE-Mitarbeiterempfehlungen, lokale Hinweise und allgemeine Internetempfehlungen sollen unterscheidbar sein. E-002 lässt die Darstellung offen: lokale Tipps könnten eine eigene Auswahl sein oder bei Internettreffern markiert werden. Ein lokaler Artikel und eine SPE-Notiz können dasselbe Restaurant betreffen. Mehrere Quellen dürfen dadurch nicht ungeprüft mehrere Restaurantkopien erzeugen.

„Geheimtipp“ wird nicht allein aus einer guten Sternenote oder einem erfundenen Werbetext abgeleitet. Ein entsprechender Hinweis braucht eine nachvollziehbare lokale beziehungsweise persönliche Quelle.

**Vorhanden:** Zwei gleichzeitig auswählbare Quellen, SPE und Internet. Mehrere Quellen eines Datensatzes werden als getrennte Kennzeichnungen angezeigt. Es gibt sechs fiktive Restaurants, vier davon mit SPE-Quelle und fünf mit Internetquelle im Ausgangszustand. Die Auswahl der Quellen wirkt als ODER. Keine Quelle aktiv bedeutet keine Treffer. Eigene lokale Notizen ergänzen im Prototyp die SPE-Kennzeichnung; dies ist keine verifizierte Mitarbeiteridentität.

**Wunsch/offen:** Echte Internetsuche, lokale Seiten, Quellenlinks und Aktualität für echte Aussagen, verbindliche Klassifizierung lokaler Tipps. Die Darstellung als dritte Quellenwahl oder zusätzliches Merkmal ist noch nicht entschieden. Es gibt keine reale Google-, lokale Web- oder andere Suchanbindung.

## 5. R-04 – Standort und Eingabe

**Quelle:** E-001 Abschnitt 1; E-002 Wunsch/Ergebnis 4.

Der Nutzer kann den aktuellen Standort verwenden oder PLZ/Adresse eingeben. Uneindeutige oder unbekannte Eingaben dürfen nicht scheinbar exakt geocodiert werden.

**Vorhanden:** Standortabfrage per Browser nach einem Klick. Genauigkeit wird angezeigt, sofern verfügbar. Abgelehnte Freigabe, fehlende Unterstützung, ungültige Koordinaten und Zeitüberschreitung erhalten eine Meldung. Eine veraltete GPS-Antwort darf eine danach bewusst gewählte Beispieladresse nicht überschreiben. GPS wird nicht lokal gespeichert oder durch die Anwendung an einen Server übertragen.

Für die Adresseingabe sind vier Beispielorte hinterlegt: 20095 Hamburg/Zentrum, 20457 Hamburg/HafenCity, Hamburg Hauptbahnhof und 22765 Hamburg/Altona. Die Suchfunktion akzeptiert die definierten Aliasbezeichnungen. Andere Eingaben führen zu einer erklärenden Meldung und nicht zu erfundenen Koordinaten. Ein echter GPS-Standort außerhalb der Beispielregion kann zu null Treffern führen.

**Wunsch/offen:** Freie PLZ-/Adresssuche über Geocoding sowie die Behandlung mehrdeutiger Ergebnisse in der Oberfläche.

## 6. R-05 – Weg, Zeitgrenze und Verkehrsmittel

**Quelle:** E-001 Abschnitt 1; E-002 Wunsch/Ergebnis 4.

Der Nutzer stellt eine maximale Entfernung oder maximale Zeit bis zum Ziel ein. Als gewünschte Verkehrsmittel nennt E-002 „zu Fuß“ und „Auto“. Angaben müssen zum Ausgangspunkt und zum gewählten Verkehrsmittel passen.

Luftlinie, tatsächliche Wegstrecke und Wegdauer sind unterschiedliche Größen. Luftlinie ist zu kennzeichnen. Minuten dürfen nicht aus Luftlinie und pauschaler Geschwindigkeit erfunden werden. Liegen keine Routendaten vor, muss der Zeit-/Streckenmangel erkennbar sein.

**Vorhanden:** Haversine-Luftlinie in Kilometern; Standard 5 km, Bereich 1–30 km. Minutenmodus mit festen Beispielzeiten für die vier Beispielausgangsorte; Standard 15 Minuten, Bereich 1–45 Minuten. Diese Werte sind ausdrücklich Beispiel-Fahrzeiten und keine Live-Routen. Für einen echten GPS-Ausgangspunkt werden keine Minutenwerte erzeugt. Routenlinks für echte Datensätze wären derzeit auf Autofahrt festgelegt. Eine Auswahl zu Fuß/Auto und echte Wegkilometer fehlen.

**Bekannte Abweichung zur strengen Filtervorgabe:** Beim Wechsel von einem Demo-Ausgangspunkt mit aktivem Minutenfilter zu echtem GPS schaltet die aktuelle Implementierung automatisch auf den Kilometerfilter zurück. Die Oberfläche benennt Luftlinie, aber die Änderung der gesetzten Zeitbedingung wurde nicht eigens vom Nutzer bestätigt. Dieser bestehende Fallback ist unter G-04 zu klären und vor dem Echtbetrieb anzupassen; er wird durch diese Dokumentation nicht stillschweigend freigegeben oder verändert.

**Wunsch/offen:** Verkehrsmittelwahl, echtes Routing, Verwendung realer Wegstrecken und ein bestätigter Umgang mit fehlenden Routendaten bei gesetztem Zeitfilter.

## 7. R-06 – Tisch, Wartezeit, Reservierung und Rezensionen

**Quelle:** E-001 Abschnitt 4; E-002 Wunsch/Ergebnis 5.

Der Nutzer möchte wissen, wie schnell er einen Tisch bekommen kann und ob eine Reservierung nötig oder sinnvoll ist. Zu prüfen ist, ob echte Live-Auslastung oder Verfügbarkeit verfügbar ist. Erfahrungsberichte in Rezensionen können Hinweise darauf geben, wie leicht normalerweise ein Tisch zu bekommen ist.

Die Darstellung muss folgende Aussagen auseinanderhalten:

- Art der Reservierung: online, telefonisch, ohne Reservierung beziehungsweise unbekannt.
- Tatsächlich verfügbare Tische für einen konkreten Zeitpunkt und gegebenenfalls eine Personenzahl.
- Aktuelle Auslastung, sofern dafür geeignete echte Daten vorliegen.
- Historische Erfahrungen aus Rezensionen, einschließlich ihrer Quelle und zeitlichen Einordnung.

Eine hohe oder niedrige Auslastung ist keine automatische Tischzusage. Eine einzelne ältere Rezension ist kein Live-Wert. Ein Buchungslink beweist noch keine freien Plätze. Unbekannte Wartezeit ist nicht null Minuten. Fastfood ist keine garantierte Sofortbedienung.

**Vorhanden:** Markierte Beispiel-Reservierungsarten; Hinweise wie „Keine freien Tische bestätigt“ und „Wartezeiten sind nicht bekannt“. Keine echten Buchungslinks oder Telefonnummern in den Beispielen. Es gibt keine echte Live-Auslastung, Verfügbarkeit, Rezensionsauswertung oder Wartezeitberechnung.

**Wunsch/offen:** Technische und fachliche Verfügbarkeit geeigneter Live-Daten prüfen; Rezensionen nachvollziehbar auswerten. Anbieter, Datenzugriff, Aktualitätsanforderungen und konkrete UI-Darstellung sind nicht entschieden. Das Produkt darf eine solche Anbindung nicht behaupten, bevor sie existiert.

## 8. R-07 – Schnell essen oder hinsetzen

**Quelle:** E-002 Wunsch/Ergebnis 6.

Der Nutzer möchte zwischen Fastfood beziehungsweise Imbiss und Restaurants unterscheiden und passend zu einem schnellen Essen oder einem Essen im Sitzen filtern.

Betriebsart, Sitzmöglichkeiten, Bedienungsart und tatsächliche Wartezeit können voneinander abweichen. Ein Imbiss kann Sitzplätze haben; ein Restaurant kann schnelle Gerichte anbieten. Diese Eigenschaften werden nicht ohne Beleg miteinander gleichgesetzt.

**Wunsch/offen:** Noch keine entsprechenden Datenfelder oder Filter implementiert. Vor der Umsetzung sind die genaue Auswahl und deren Zuordnung festzulegen. Unbekannte Eigenschaften dürfen einen später aktiven harten Filter nicht erfüllen.

## 9. R-08 – Interaktive Karte

**Quelle:** E-002 Wunsch/Ergebnis 7.

Gewünscht ist ein interaktiver Kartenausschnitt, beispielsweise Google Maps. „Oder so“ lässt den Anbieter ausdrücklich offen.

Die Karte soll zur räumlichen Orientierung bei Standort und Restaurants dienen. Karte und Trefferliste müssen bei aktiven Filtern dieselbe passende Ergebnismenge verwenden. Ausgefilterte Restaurants dürfen nicht als normale passende Kartenmarker weiter erscheinen. Der Umgang mit fehlenden Koordinaten muss nachvollziehbar sein.

**Wunsch/offen:** Noch keine eingebettete Karte. Kartenanbieter, Einbettungsart, konkrete Interaktionen, API-Zugang und deren Bedingungen sind nicht festgelegt. Bereits vorbereitete externe Google-Maps-Routenlinks sind keine interaktive Karte im Produkt.

## 10. R-09 – Trefferangaben, Bewertungen und Parken

**Quelle:** E-001 Abschnitte 3 und 4; ergänzend E-002.

Pro Restaurant sind Name, Küche, Entfernung beziehungsweise Dauer, Preisspanne, Bewertung und Bewertungsanzahl darzustellen. Bekannte Parkmöglichkeiten sollen erscheinen: eigener Parkplatz, Straßenparkplätze, Parkhaus in der Nähe oder unbekannt. Persönliche Informationen, etwa eine Zufahrt hinter dem Haus, sind einem Hinweisgeber oder einer Quelle zuzuordnen.

Bewertungen ohne Anzahl sind weniger einordnungsfähig; eine fehlende Bewertung ist kein Wert von null Sternen. Bei späteren echten Daten müssen Quelle und verwendete Skala nachvollziehbar sein. Es werden keine freien Parkplätze aus bloßen Parkplatzangaben abgeleitet.

**Vorhanden:** Die Karten zeigen alle genannten Felder aus Beispieldaten, einschließlich unbekannter Angaben. Ein Restaurant hat keine Bewertung. Bewertungsfilter: alle, ab 4,0, ab 4,5 oder ab 4,7. Treffer ohne Bewertung werden bei aktivem Mindestwert ausgeschlossen. Parkplatzangaben und Reservierungsart stehen getrennt. Es gibt keine echte Auslastung von Parkplätzen.

## 11. R-10 – Quellenwahl, Filter und Sortierung

**Quelle:** E-001; E-002 Grenze 4; REGELN.md G-04.

Die aktiven Filtergruppen gelten gemeinsam als UND. Innerhalb der ausgewählten Quellen gilt ODER. Die Einzelheiten einer späteren Mehrfachauswahl weiterer Kategorien sind noch nicht festgelegt. Quellen bleiben je Treffer sichtbar.

Kein Treffer darf eine gesetzte Bedingung verletzen. Wenn relevante Informationen fehlen, ist er kein bestätigter passender Treffer. Filter werden nicht stillschweigend erweitert. Bei null Treffern soll eine erklärende Leeransicht erscheinen; der Nutzer kann dann selbst Einstellungen ändern.

Sortierung soll nach Entfernung beziehungsweise Zeit, Bewertung und Preis möglich sein. Fehlende Werte gehören nach hinten und werden nicht als null beziehungsweise besonders günstig ausgelegt.

**Vorhanden:** Kombinierte Filter für Quelle, Entfernung/Beispielzeit, einzelne Küche, Höchstbudget, Mindestbewertung und eigene lokale Tipps. Sortierung nach Luftlinie, Beispiel-Fahrzeit, Bewertung und oberem Preisende. Bei gleicher Bewertung entscheidet die größere Bewertungsanzahl; ansonsten stabilisiert der Name die Reihenfolge. Die Sortierung ändert die aktive Filtermenge nicht. Ausgenommen von einer pauschalen Erfüllungsbehauptung bleibt der dokumentierte Zeit-zu-GPS-Fallback aus R-05.

## 12. R-11 – Persönliche SPE-Empfehlungen

**Quelle:** E-001 Abschnitt 2; E-002 Wunsch/Ergebnis 3.

Eine Empfehlung ist einem Restaurant zugeordnet und enthält eine kurze persönliche Notiz. Sie kann Gerichte, Parken, Reservierung oder andere lokale Erfahrungen beschreiben. SPE-Mitarbeiterempfehlungen sollen als solche erkennbar sein. Eine beliebige lokale Eingabe ersetzt keine bestätigte SPE-Anmeldung.

**Vorhanden:** Eine eigene lokale Notiz pro Beispielrestaurant, bis 240 Zeichen, Name optional bis 40 Zeichen. Eingaben werden bereinigt, als Text sicher dargestellt und im lokalen Browserspeicher gespeichert. Bestehende eigene Notizen können im Formular aktualisiert werden. Bei fehlendem dauerhaftem Speicher gibt es einen ausdrücklichen Sitzungshinweis. „Meine Tipps“ filtert auf Restaurants mit einer eigenen lokalen Notiz. Weitere Beispielnotizen bleiben lesbar.

**Nicht vorhanden:** Anmeldung, überprüfte SPE-Autoren, gemeinsamer Speicher, Synchronisierung zwischen Mitarbeitern oder Geräten und ein Formular für neue Restaurants außerhalb der Datensätze. Die technische Planung solcher Anbindungen ist keine Behauptung über ihren aktuellen Stand.

## 13. R-12 – Vergleich und direkte Aktionen

**Quelle:** E-001 Abschnitt 4.

Treffer müssen anhand ihrer relevanten Eigenschaften vergleichbar sein. Der bestehende Prototyp besitzt zusätzlich eine direkte Vergleichstabelle für zwei bis drei ausgewählte Restaurants. Die Auswahl bleibt bei einem Filterwechsel bestehen; ein viertes Restaurant wird nicht automatisch hinzugefügt und ersetzt keine bestehende Auswahl.

Die Tabelle stellt Quelle, Küche, Luftlinie, verfügbare Beispielzeit, Preis, Bewertung, Parken, Reservierungsart und persönliche Notiz gegenüber. Ein Restaurant, das inzwischen durch Filter ausgeblendet wird, kann weiterhin bewusst Teil der bereits gewählten Vergleichsauswahl sein; dies verändert die aktuelle Trefferliste nicht.

„Route starten“, „Anrufen“ und „Reservieren“ sind nur mit passenden echten Angaben aktiv. Die Anwendung darf dafür keine Telefonnummer, Buchungsadresse oder Restaurantposition erfinden. Eine Verlinkung ist keine erfolgte Buchung oder ausgelöste Navigation ohne Nutzeraktion.

**Vorhanden:** Validierter Linkaufbau für echte Datensätze. HTTPS für externe Weblinks, validierte Telefonnummern für tel-Links. Reservierung kann auf einen echten Buchungslink oder die Telefonnummer verweisen. Die gesamte Demomenge hat deaktivierte Kontaktaktionen.

## 14. R-13 – Bedienung und Darstellung

**Quelle:** E-001 letzter Absatz; E-003 und E-005.

Die Oberfläche ist auf die schnelle Bedienung am Handy nach einem Termin ausgelegt. Standort und wichtigste Filter stehen vor der Trefferliste. Quellen, Bewertung mit Anzahl, lokale Notizen, Wegangaben sowie die Kontaktaktionen sind klar unterscheidbar.

Die vollständige Neugestaltung aus E-005 umfasst Hintergrund, Navigation, Einstieg, Suchbereich, Restaurantkarten, Vergleich, Dialoge und mobile Anordnung. Helle graue beziehungsweise dunkle anthrazitfarbene Flächen, warme Orange-Akzente und ein dezentes Hintergrundraster bilden das neue visuelle System. Größere Bildschirme zeigen ein zweispaltiges Kartenraster, mobile Geräte eine einzelne Spalte. Die bestehende Suchlogik und Restaurantinhalte sind unverändert; die ausdrücklich gewünschte Farbmodusfunktion ergänzt ein eigenes Skript. Der aktuelle vollständige Darstellungsstand steht in DESIGN.md. Der Beispielcharakter der Daten bleibt in der Oberfläche sichtbar. Modale Dialoge bieten einen Schließen-Button; die vorhandenen Formular- und Fokusmechanismen bleiben erhalten.

## 15. R-14 – Helle und dunkle Darstellung

**Quelle:** E-005; ausdrücklicher Auftrag zur Umsetzung.

Die Navigation bietet eine Auswahl zwischen Hell und Dunkel mit Sonne-/Mondsymbolen. Der aktive Modus ist visuell und über aria-pressed erkennbar. Auf schmalen Geräten werden die sichtbaren Beschriftungen platzsparend ausgeblendet; zugängliche Namen bleiben vorhanden. Der Wechsel betrifft sämtliche Oberflächen einschließlich Hintergrund, Texte, Bedienelemente, Hinweise, Vergleich und Dialoge.

**Vorhanden:** Die Auswahl wird unter einem eigenen Schlüssel im lokalen Browserspeicher abgelegt und vor dem Laden des Stylesheets angewandt. Ohne gültige gespeicherte Wahl folgt die Anwendung der Systemdarstellung und deren Änderungen. Eine ausdrückliche Auswahl hat Vorrang. Offene Tabs desselben Ursprungs übernehmen Änderungen per storage-Ereignis. Ist der Speicher gesperrt, funktioniert die Auswahl weiterhin in der geöffneten Sitzung; dauerhafte Speicherung ist dann nicht zugesagt. Ohne Unterstützung für die Systemabfrage ist Hell die Vorgabe. Formularsteuerung und Browser-Themenfarbe wechseln ebenfalls.

Die Farbwahl verändert keine Restaurantdaten, Filter, Standortwerte, Vergleichsauswahl oder persönlichen Notizen. Der bisherige Notizschlüssel bleibt erhalten. Es gibt keine zusätzliche Server- oder Benutzerkonto-Speicherung der Darstellung.

## 16. Abnahmekriterien und aktueller Nachweis

| ID | Kriterium | Aktueller Stand/Nachweis |
| --- | --- | --- |
| A-01 | Höchstbudget schließt einen Treffer mit höherem oberen Spannenende aus. | Implementiert; automatisierter Logiktest. |
| A-02 | Küche, Budget und Bewertung müssen gemeinsam erfüllt sein. | Implementiert; automatisierter Logiktest. |
| A-03 | Beide Quellen liefern eine gemeinsame Menge; keine ausgewählte Quelle liefert null Treffer. | Implementiert; automatisierte Logiktests. |
| A-04 | Fehlende Bewertung erfüllt keinen gesetzten Mindestwert. | Implementiert; automatisierter Logiktest. |
| A-05 | GPS-Daten erzeugen keine erfundenen Fahrzeitwerte. | Implementiert; automatisierter Logiktest. |
| A-06 | Ein gesetzter Zeitfilter wird beim Wechsel zu einem Standort ohne Routing nicht still durch einen anderen Filter ersetzt. | Bekannte Abweichung aus R-05; Änderung noch offen. |
| A-07 | Genaue Gerichtssuche zeigt nur nachweislich passende Gerichte. | Neue Funktion offen. |
| A-08 | Deftig-Einordnung erfüllt die noch festzulegende Bedeutung. | Definition und Umsetzung offen. |
| A-09 | Lokale Tipps besitzen belegte Herkunft und eine eindeutige Darstellung. | Für echte lokale Quellen offen. |
| A-10 | Fuß- und Autorouten stimmen mit dem ausgewählten Verkehrsmittel überein. | Verkehrsmittelwahl und Routing offen. |
| A-11 | Rezensionserfahrung erscheint nicht als aktuelle Tischverfügbarkeit. | Für geplante Auswertung offen; aktuelle Demokarten behaupten keine freien Tische. |
| A-12 | Schnellessen-/Restaurantfilter schließen unpassende und bei aktivem Kriterium unbekannte Angebote aus. | Neue Funktion offen. |
| A-13 | Karte und Liste enthalten dieselbe gefilterte Ergebnismenge. | Karte offen. |
| A-14 | Vergleich nimmt maximal drei Restaurants auf und verändert keine Filter. | Implementiert; bisherige DOM-Simulation geprüft. |
| A-15 | Eigene Notizen werden sicher dargestellt; Speicherfehler werden kenntlich gemacht. | Implementiert; Logikprüfung und bisherige DOM-Simulation. |
| A-16 | Demorestaurants lösen keine realen Kontaktaktionen aus. | Implementiert; automatisierter Logiktest. |
| A-17 | Unbekannte Eingabeadresse wird nicht scheinbar geocodiert; verspätetes GPS überschreibt keine neuere Standortwahl. | Implementiert; bisherige DOM-Simulation. |
| A-18 | Neue Produktfunktionen und Änderungen bleiben im beauftragten Umfang. | Verbindliche Arbeitsregel; jeder Änderungsauftrag ist zu dokumentieren. |
| A-19 | Aktuelle Dokumente bleiben vollständig und frühere Fassungen sind erhalten. | Mit 0001 eingerichtet; vollständiger Stand 0002 und frühere Archive erhalten. |
| A-20 | Hell und Dunkel lassen sich auswählen, der aktive Zustand ist zugänglich, die Wahl bleibt nach Neuladen erhalten. | Implementiert; automatisierte DOM-Simulationen. |
| A-21 | Ohne eigene Wahl gilt das System; gesperrter Speicher verhindert den Sitzungswechsel nicht. | Implementiert; automatisierte DOM-Simulationen. |
| A-22 | Farbwahl überschreibt keine Notizen; bestehende Filter-/Datenlogik bleibt erhalten. | Separater Speicherschlüssel getestet; app.js, domain.js und data.js per SHA-256 unverändert. |

30 automatisierte Projektprüfungen bestanden: 20 bestehende Daten-/Strukturprüfungen und 10 neue Prüfungen der Farbauswahl in einer DOM-Simulation. Ergänzend wurden der Erhalt der bisherigen HTML-IDs und Textinhalte sowie die Kontraste ausgewählter Text-/Flächenkombinationen geprüft. Dies ist kein Nachweis für noch nicht implementierte Wünsche oder eine vollständige visuelle Browserabnahme. Eine reale visuelle Browser-/Smartphoneprüfung steht weiterhin aus.

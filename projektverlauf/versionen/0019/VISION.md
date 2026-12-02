# SPE Lunchfinder – Produktvision

Stand: 2026-12-02 · Dokumentfassung 0019
Grundlage: E-001 und E-002 in IDEEN.md; E-005 ergänzt die Darstellungsanforderung; E-006 und E-007 beauftragen die Umsetzung und externe Restaurantdaten. Die folgende Arbeitsfassung formuliert die daraus abgeleitete Vision. Sie erteilt keine zusätzliche Funktionsfreigabe.

## Anlass und Zielgruppe

SPE-Mitarbeiter sind nach einem Termin unterwegs und möchten am Handy entscheiden, wo sie essen können. Dafür brauchen sie eine kompakte, verlässliche Entscheidungsgrundlage: passendes Essen, ein akzeptabler Preis, vertretbarer Weg und eine nachvollziehbare Einschätzung, wie ein Tisch zu bekommen ist. Teams sollen auch erkennen, wo ihre unterschiedlichen Ernährungswünsche berücksichtigt werden können. Das Wissen von Kollegen und lokalen Quellen soll bei dieser Entscheidung sichtbar helfen.

## Produktziel

Der Lunchfinder bringt die persönlichen Wünsche mit belegbaren Restaurantangaben zusammen. Ein Nutzer soll erkennen können, welche Treffer zu seinem Budget, seinem Essenswunsch, seinem Aufenthaltswunsch und seiner maximalen Anreise passen. Die Quelle und die Grenzen jeder Aussage müssen erkennbar bleiben.

Das Teamwissen ist ein wesentlicher Teil des Produkts: eine konkrete Empfehlung zu Parkplatz, Gericht oder Reservierung kann im Alltag mehr helfen als eine alleinstehende Sternebewertung. Deshalb stehen persönliche Hinweise unmittelbar beim Restaurant und sind einem Verfasser beziehungsweise einer Quelle zugeordnet.

## Fragen, die das Produkt beantworten soll

1. Was kostet mich das Essen ungefähr pro Person?
2. Gibt es die gewünschte Küche oder das konkret gesuchte Gericht?
3. Kennt jemand vor Ort oder aus dem SPE-Team einen passenden Geheimtipp?
4. Wie weit ist das Ziel entfernt, und wie lange brauche ich zu Fuß oder mit dem Auto?
5. Wie bekomme ich einen Tisch, und welche Aussagen über Wartezeit oder Auslastung sind tatsächlich belegt?
6. Passt der Ort für schnelles Essen oder für ein Essen im Sitzen?
7. Wo liegen die passenden Treffer auf einer interaktiven Karte?
8. Welche glutenfreien, vegetarischen, veganen oder laktosefreien Optionen sind für einen Treffer dokumentiert?

Die ersten sieben Fragen stammen aus E-002. Die achte konkretisiert den Auftrag E-014 und die Auswahl aus E-015. Noch fehlende Funktionen werden in der Spezifikation als offen geführt.

## Vorgesehener Nutzungsvorgang

Der Nutzer legt seinen Ausgangspunkt fest und wählt Budget, gewünschtes Essen und maximale Anreise. Er wählt auch das Verkehrsmittel sowie Schnellessen oder belegte Sitzplätze. Die ausgewählten Quellen liefern Kandidaten. Jeder Treffer muss die aktiven Bedingungen erfüllen; unbekannte Eigenschaften dürfen nicht stillschweigend als passend behandelt werden.

Desktopnutzer sehen Suche und Treffer gleichzeitig. Mobil stehen sie in Lesereihenfolge untereinander. Die Liste zeigt Name, Küche, Anreise und dokumentierte Ernährungsoptionen direkt. Zusatzangaben bleiben in den Restaurantdetails erreichbar. Die gewünschte Karte stellt dieselben gefilterten Restaurants räumlich dar. Persönliche SPE-Notizen und belegte lokale Hinweise ergänzen Preis, Küche, Weg, Bewertung, Parken und Reservierung. Sind echte Kontaktangaben vorhanden, kann der Nutzer die Route öffnen, anrufen oder zur Reservierung wechseln.

## Qualitätsmaßstäbe

- **Verlässlichkeit:** Tatsachen, Erfahrungsberichte, Schätzungen und Beispieldaten bleiben unterscheidbar.
- **Filtertreue:** Das Produkt zeigt bei einem aktiven harten Kriterium keinen Treffer, dessen Eignung dafür nicht belegt ist. Eine leere Trefferliste ist ein zulässiges Ergebnis.
- **Nachvollziehbarkeit:** Eine Bewertung braucht Anzahl und Herkunft; ein lokaler Tipp braucht eine Quelle; ein Verfügbarkeitshinweis braucht einen passenden Zeitpunkt und eine geeignete Datengrundlage.
- **Mobile Bedienbarkeit:** Standort und wesentliche Filter stehen vor den Ergebnissen. Texte und Aktionen sind am Handy lesbar und erreichbar.
- **Anpassbare Darstellung:** Die vollständig neu gestaltete Oberfläche bietet gemäß E-005 einen hellen und einen dunklen Modus. Die Auswahl wird auf dem Gerät gespeichert, soweit der Browser dies erlaubt; ohne eigene Auswahl folgt die Darstellung dem System.
- **Kontrollierter Ausbau:** Neue Funktionen und Änderungen an vorhandenen Elementen folgen dem vereinbarten Umfang und den ausdrücklichen Nutzeraufträgen.

## Gegenwärtiger Reifegrad

Gemäß E-010 öffnet die Startdatei Lunchfinder starten.cmd die lokale Anwendung per Doppelklick ohne Node-Installation. Dabei gelten die dokumentierten Grenzen der direkten Dateiansicht.

Es existiert ein lokal nutzbarer, interaktiver Prototyp mit markierten Beispieldaten. Er dient zur Erprobung von Struktur, Darstellung, Filtern, Vergleich und persönlichen Notizen. Standortfreigabe und Luftlinienberechnung arbeiten tatsächlich; die Restaurantinformationen und Fahrzeitwerte stammen aus fiktiven Datensätzen. Zusätzlich besteht ein getrennter Modus für echte OSM-Restaurants über Overpass, freie Adresssuche über Photon und berechnete Fuß-/Autorouten über OSRM/FOSSGIS. Die interaktive Karte nutzt Leaflet und OpenStreetMap. Externe Abfragen erfolgen nach einer Nutzeraktion. Preise, Bewertungen, Speisekarten, Tischverfügbarkeit und verifizierte Teamempfehlungen werden durch diese Anbindungen nicht geliefert. Die Implementierung ist mit simulierten Antworten geprüft. Nach der Fehlerbehebung E-008/E-009 wurden am 2026-12-01 im echten Edge-Browser 300 OSM-Einträge im öffentlichen Ausgangspunkt Hamburg/Zentrum bei 5 km geladen und als passende Treffer angezeigt. Der erfolgreiche Restaurantabruf ist ein einzelner Live-Nachweis, keine Garantie der öffentlichen Dienste. Adresssuche, Routen, Karte, Mobilansicht und umfassende visuelle Abnahme bleiben gesondert offen.

Die Vision beschreibt das Zielprodukt. Welche Teile schon vorhanden sind, welche Wünsche noch offen sind und wo Entscheidungen fehlen, wird vollständig in SPEZIFIKATION.md und ENTSCHEIDUNGEN.md gepflegt.

## Beauftragte Weiterentwicklung der Zuverlässigkeit

E-011 verlangte eine zuverlässigere Suche. E-012 setzt die verbindliche Grenze von 0 € für Anbindungen. E-013 stellt die Restaurantliste im Lunchfinder wieder in den Mittelpunkt und verlangt einen einfachen Einstieg. Ort, PLZ oder Adresse eingeben und „Restaurants finden“ wählen. Für den vorbelegten Ort reicht ein Klick. Eindeutige Adressen führen direkt zur Liste; bei mehreren Ortsvorschlägen bestimmt der Nutzer den Ausgangspunkt. Die Anwendung zeigt Treffer aus OpenStreetMap im selben Fenster. Die externe Google-Suche aus Version 0007 ist abgelöst.

## Optionale Spielpause

E-018 ergänzt die Kernaufgabe des Lunchfinders um eine freiwillige kurze Spielpause. Der Einstieg liegt unter den Suchfiltern. Das Spiel bleibt von Restaurantsuche, Restaurantdaten und persönlichen Tipps getrennt.

## Kurze Spielpause mit Auswahl

Unter „Spielpause“ stehen Tablett-Tour und Krümel-Kletterei zur Auswahl. Das zweite Spiel bietet eine kurze Runde mit automatisch springender Figur und Steuerung nach links und rechts.

Die Krümel-Kletterei steigert den Anspruch mit zunehmender Höhe. Sprungfedern und Krümel bieten Ziele für gezielte Landungen, wandernde Dampfwolken erfordern Ausweichbewegungen.

Die Spieleseite bietet zwölf kurze Spiele. Zehn neue Aufgaben ergänzen die beiden Bewegungsspiele um Gedächtnis, Logik, Rechnen, Orientierung und Timing.

Die zehn kurzen Brett-, Gedächtnis- und Zeitspiele zeigen ihren Zustand auch grafisch. Bildmotive und Animationen geben direktes Feedback auf Spielaktionen.

Fünf kurze Actionspiele ergänzen die Spielpause um Fangen, Ausweichen, Ballspiel, Sammeln und Reaktion. Diese Spiele stehen am Anfang der Übersicht.

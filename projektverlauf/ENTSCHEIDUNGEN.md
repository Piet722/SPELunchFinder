# SPE Lunchfinder – Entscheidungen, Freigaben und offene Fragen

Stand: 2026-12-02 · Dokumentfassung 0019

## Erfasste Aufträge

| ID | Inhalt | Beleg | Status |
| --- | --- | --- | --- |
| D-001 | Projekt zur Restaurantentscheidung am Handy anlegen. | E-001 | Ursprünglicher interaktiver Prototyp erhalten. |
| D-002 | Sieben aktualisierte Wünsche: genaue Essensangabe, lokale Quellen, Verkehrsmittel, Tischsituation, Essensart, Karte und Budget. | E-002 | Ursprünglich Anforderungen ohne pauschale Funktionsfreigabe. Umsetzung jetzt durch E-006/E-007 konkret beauftragt; Datenlücken bleiben offen. |
| D-003 | Keine eigenständigen Erweiterungen/Änderungen außerhalb des Auftrags, keine falschen Restaurantangaben, keine filterwidrigen Treffer. | E-002 | Verbindlich; REGELN.md gilt unverändert. |
| D-004 | Bestehendes Design moderner gestalten. | E-003 | Historischer Designstand in 0001 erhalten. |
| D-005 | Vollständige Ideen, Vision und Spezifikationen laufend als Dateien pflegen. | E-004 | Seit 0001 eingerichtet, bis 0019 fortgeführt. |
| D-006 | Vollständiges Redesign und Hell-/Dunkelmodus. | E-005 | In 0002 umgesetzt; Gestaltungskern und Theme erhalten. |
| D-007 | Software aufgrund der Daten und Vorgaben im Projektordner erstellen. | E-006 | Lokale Anwendung vervollständigt und geprüft; dokumentierte Zwischenänderungen übernommen. |
| D-008 | Zusätzlich echte Restaurants über externe Dienste anbinden. | E-007 | Photon, Overpass und OSRM/FOSSGIS implementiert; Restaurantabruf nach H-007 im echten Browser erfolgreich, übrige Live-Nachweise offen. |

E-006/E-007 autorisieren diesen Ausbau. Sie sind keine rückwirkende Freigabe sämtlicher früherer Änderungen. Am Arbeitsbeginn waren nicht in 0002 erfasste Erweiterungen vorhanden; deren Entstehungszeit/-auftrag ist nicht belegt. H-006 beschreibt diesen Befund und die aktuelle Übernahme.

## Bestehende und aktuelle Umsetzungsentscheidungen

Der bisherige Prototyp bleibt nutzbar. Hamburg ist ein Beispielort, keine vom Nutzer vorgegebene Region. Die sechs Restaurants und Beispielpersonen sind fiktiv. Begrenzung auf drei Vergleichseinträge, 240/40 Zeichen für Notiz/Name und diskrete Budget-/Bewertungsstufen stammen aus der bestehenden Umsetzung. Das sind keine erfundenen Nutzerzitate.

E-005 führte zwei Farbwelten, Orange, Hintergrundraster und responsive Karten ein. Lokale Themenwahl und Systemfallback bleiben getrennt von Restaurantdaten und Notizen. Daraus entstand keine SPE-Anmeldung oder gemeinsame Datenbank.

Innerhalb E-006/E-007 konkretisiert die Implementierung:
- Drei auswählbare Quellen: SPE, Internet, lokal. Echte OSM-Einträge sind Internetdaten; lokale persönliche Notizen sind keine verifizierten SPE-Quellen.
- Gerichtssuche über normalisierte Wörter im selben hinterlegten Gericht. Deftig ist eine explizite Eigenschaft dieses Gerichts, keine automatische Küchen- oder Nährwertableitung.
- Schnellessen und Sitzplätze sind unabhängige Merkmale. Echte Sitzplätze benötigen einen expliziten Datenbeleg.
- Leaflet/OSM für die interaktive Karte, erst bei Öffnung geladen. Anbieter war in E-002 offen; diese Auswahl konkretisiert jetzt den Umsetzungsauftrag.
- Photon für Adresskandidaten, Overpass für echte Restaurants und OSRM/FOSSGIS für berechnete Fuß-/Autorouten. Kein API-Schlüssel, kein kostenpflichtiger Vertrag und keine öffentliche Bereitstellung eingerichtet.
- Bewusste externe Abfragen und getrennte Datenmodi. Beispiele bleiben erhalten, echte unbekannte Werte werden nicht mit Beispieldaten aufgefüllt.
- Begrenzung auf 300 echte Einträge je Suche und zwölf Routen pro Aktion, offengelegt. Im Minutenmodus gilt der zuletzt gewählte km-Suchbereich. Dies ist keine vollständige Erreichbarkeitssuche.
- Echte OSM-Notizen separat speichern, vorhandenen Beispiel- und Theme-Speicher erhalten.
- Zeitfilter bei fehlender Route beibehalten, null passende Treffer zulassen. Der in 0002 beschriebene automatische km-Fallback ist beseitigt.

Diese Detailentscheidungen sind nachvollziehbare Umsetzungsentscheidungen, keine ausdrücklich vom Nutzer benannten Anbieter- oder Definitionspräferenzen. Ein späterer Wechsel bleibt möglich. Providerzugriff, Standortübermittlung und Grenzen sind in Oberfläche, README und TECHNIK.md benannt.

## D-009 – Bestehende echte Suche reparieren

**Quelle/Auftrag:** E-008/E-009, keine neue Produktfunktion. Der gemeldete HTTP-502-Fehler wurde im Browser nachvollzogen. Zusätzlich enthielt der bisherige Overpass-Ausgabemodus keine Node-Koordinaten; out body center behebt dieses unabhängige Verwerfen gültiger Restaurantpunkte.

Für Suchorte im konservativen mitteleuropäischen Bereich aus config.js wird ovp.dresel.systems gewählt, andernorts private.coffee. Bei vorübergehendem Ausfall darf genau ein weiterer geeigneter Anbieter mit denselben Parametern versucht werden. Sperren, Anfragebegrenzungen und ungültige/leere Antworten werden nicht durch Anbieterwechsel umgangen. Anbieterwahl und Grenzen sind Umsetzungsentscheidungen innerhalb der Fehlerbehebung, keine vom Nutzer ausdrücklich benannten Anbieterpräferenzen.

**Nachweis:** 300 echte OSM-Einträge in Hamburg/Zentrum bei 5 km im Edge-Browser; 83 automatisierte Prüfungen. Filter, Notizen und Beispiele bleiben erhalten.

## D-010 – Startdatei ohne zusätzliche Installation

**Quelle/Auftrag:** E-010. Lunchfinder starten.cmd öffnet die vorhandene index.html im Standardbrowser. Die Anwendung unterstützt die direkte Dateiansicht bereits; deshalb ist für diesen Starter keine neue Laufzeitinstallation erforderlich. Die vorhandenen Dateiansicht-Grenzen werden in README, Spezifikation und Technik benannt. Suchlogik, Daten, Gestaltung, Notizen und Server bleiben unverändert.

## D-011 – Zuverlässigeren Suchanbieter bevorzugt Google verwenden

**Quelle/Auftrag:** E-011, durch E-012 auf keine Kosten konkretisiert. In Version 0007 wurde deshalb die externe Google-Maps-Suche als primärer Einstieg umgesetzt. E-013 löst diese Entscheidung für die Hauptsuche ab. Native GET-Übermittlung des Suchtexts in einen neuen Tab, ohne API-Schlüssel/SDK und unabhängig von den optionalen OSM-Diensten. Ergebnisse erscheinen extern und werden nicht als intern filtergeprüfte Liste ausgegeben. Ein erfolgreicher Klick mit echten Google-Treffern ist nachgewiesen.

## D-012 – Kostenfreiheit verbindlich

**Quelle:** E-012. Keine kostenpflichtigen APIs, Abonnements, Abrechnungsaktivierungen oder Freikontingente mit späterer Kostenmöglichkeit. REGELN.md enthält diese Grenze als G-06. Die Auswahl von Maps URLs ist die technische Umsetzung dieser Vorgabe, kein vom Nutzer ausdrücklich vorgegebener Codeweg.

## Offene Entscheidungen und konkretisierter Status

| ID | Frage | Aktueller Status / Auswirkung |
| --- | --- | --- |
| O-001 | Lokale Tipps dritte Quelle oder Merkmal bei Internet? | Für diese Fassung dritte Quelle gewählt. Echte kuratierte Inhalte fehlen; die externe Websuche importiert keine Treffer. |
| O-002 | Wie konkrete Gerichte nachweisen? | Suche in explizit hinterlegten Gerichtsnamen implementiert. Echte Speisekartenquelle und Synonyme offen. |
| O-003 | Was bedeutet Deftig? | Für Beispiele explizit herzhaft/sättigend gegenüber eher leicht; keine Nährwertangabe. Echte belegte Einordnung offen. |
| O-004 | Preisbestandteile, freie Beträge, Mindestbudget? | Diskrete Höchstbudgets bleiben. Echte Preisquelle und zusätzliche Preisvarianten offen. |
| O-005 | Fastfood, Restaurant, Sitzplätze und zügiges Essen? | Schnellessen und belegte Sitzplätze getrennt; keine Zeitgarantie. Weitere Bedienungs-/Wartezeitdaten offen. |
| O-006 | Anbieter echter Fuß-/Autorouten? | OSRM/FOSSGIS implementiert, Profile getrennt. Live-Nachweis und Anbieter für Team-/Dauerbetrieb offen. |
| O-007 | Fehlende Route bei gesetzter Zeitgrenze? | Grenze bleibt aktiv; unbekannte Dauer ausgeschlossen. Automatisierter Nachweis. |
| O-008 | Live-Tischdaten/Auslastung verfügbar? | Keine geeignete Anbindung vorhanden. OSM/Photon/OSRM liefern hier keine Verfügbarkeit. Anbieter, Zugang und Zeitpunkt/Personenzahl offen. |
| O-009 | Rezensionserfahrung mit Quelle/Datum? | Fiktiver Erfahrungsbeleg separat markiert. Echte Rezensionsquelle und Auswertung offen. |
| O-010 | Kartenanbieter und Einbettung? | Leaflet/OSM umgesetzt, öffentliches Hosting nicht beauftragt. Echter Browser-/Smartphonenachweis offen. |
| O-011 | SPE-Anmeldung und gemeinsamer Speicher? | Nicht vorhanden. Identitätsanbieter, Sichtbarkeit, Rollen und Speicher offen. |
| O-012 | Hosting und Suchanbieter im Echtbetrieb? | Die App-Liste verwendet die vorhandenen öffentlichen OSM-Dienste (E-013). Keine kostenpflichtige API freigegeben (E-012). Team-Hosting offen. |

Weitere Datenqualität: Verschiedene OSM-Objekte können denselben Betrieb beschreiben. Gleiche IDs werden dedupliziert, unterschiedliche IDs werden ohne sichere Identität nicht automatisch zusammengelegt. OSM-Küche ist kein Nachweis einzelner Gerichte. Abrufdatum ist keine Vor-Ort-Verifikation.

## Prüfbeschluss und Grenzen

Reproduzierbare lokale Tests werden ausgeführt. Simulierte Providerantworten werden ausdrücklich nicht als Live-Abruf ausgegeben. Der in H-006 fehlende echte Restaurantnachweis wurde in H-007 durch native Edge-Bedienung erbracht: 300 geladene und passende OSM-Einträge in Hamburg/Zentrum. Die übrigen Dienste, Mobilansicht und umfassende visuelle Abnahme bleiben offen. Es wurde kein Produktionsrollout vorgenommen und keine SPE-Identität erfunden.

## Dokumentationspflege

E-004 autorisiert das Nachführen aller betroffenen vollständigen Artefakte. Originalbeiträge und frühere Fassungen bleiben erhalten. Version 0019 enthält acht aktuelle Fachartefakte, AGENTS-projekt.txt, Manifest und Prüfprotokoll. Weitere Funktionen außerhalb der konkreten Aufträge benötigen einen passenden Nutzerauftrag; ein Dokumentationswunsch allein aktiviert keinen Dienst.

## D-012 – Restaurantliste als Hauptansicht

E-013 priorisiert die interne Liste. Ein Ortsformular führt bei einem bekannten oder eindeutigen Ort direkt zur vorhandenen OSM-Suche. Mehrdeutige Orte bleiben auswählbar. G-06 schließt kostenpflichtige Anbindungen weiterhin aus.

## D-014 – Zwei Hauptbereiche und Ernährungsoptionen

E-014 wünscht weniger Hauptbereiche, übersichtliche Ergebnisse und Glutenfrei sowie weitere Filterideen. E-015 wählt „Suche und Treffer“ und die Gruppe „Ernährung“. E-016 autorisiert den dazu ausgearbeiteten Plan. Desktop zeigt Suche links und Treffer rechts. Mobil folgen die Treffer unter der Suche. Die Karte bleibt innerhalb der Treffer aufklappbar.

Der beschlossene Umfang umfasst glutenfreie, vegetarische, vegane und laktosefreie Optionen. Vegetarisch wechselt von Küche zu Ernährung. Mehrfachauswahl verlangt alle gewählten Optionen. Außensitzplätze und Rollstuhlzugang wurden als Alternative angeboten. Ihre Aufnahme als zusätzliche Filter ist offen. Die kostenfreien Datenquellen und die getrennten Beispieldaten gelten weiter.

## D-015 – Verbindliche Projektregeln und unabhängige Abschlussprüfung

E-017 beauftragt kostenfreie Projektarbeit, einen nummerierten Versionsstand je Änderung, eine unabhängige Sub-Agentenprüfung, den Schutz bestehender Funktionen und die Prüfung rechtlich betroffener Schritte. G-02, G-05 und G-06 wurden präzisiert. G-07 und G-08 ergänzen die unabhängige Prüfung und den Umgang mit Rechten, Datenschutz und externen Diensten.

Projektstand 0010 archiviert die bestehende Anwendung erstmals als vollständigen, geprüften Quellstand. Bei späteren Änderungen der Anwendung wird der jeweils aktuelle Quellstand archiviert. Die Prüfung wird pro Änderungsauftrag erneut aktiviert.

## D-016 – Tablett-Tour als eigenständiges Minispiel

E-018 beauftragt ein kleines Ausweichspiel. Die eigene Umsetzung verwendet eine Kantine, ein Tablett und Servierwagen mit eigens im Code gezeichneter Grafik. Sie ist über die Spielauswahl „Spielpause“ unter den Filtern erreichbar. Die Entscheidung für einen Bestwert pro Seitenladung vermeidet ein neues Speicherformat. Ein Konto, externe Inhalte, Kaufmechaniken oder eine Rangliste sind nicht Teil dieses Stands.

## D-017 – Grundlegende Neugestaltung

E-019 autorisiert die Neugestaltung des SPE Lunchfinders. Für die Umsetzung wurden ein gemeinsames pflaumenfarbenes Titelband, Lavendel- und Pflaumentöne und Serifenschriften für die wichtigsten Überschriften gewählt. Die visuellen Änderungen betreffen Einstieg, Navigation, Suchpanel, Trefferliste, Karte, Vergleichsleiste und Dialoge.

## D-018 – Neue Farbpalette in beiden Modi

E-020 beauftragt die Änderung der Farben. Gewählt wurden Petrol, warmes Weiß und Salbei. Die Farbpalette umfasst beide Modi, Titelband, Browser-Themenfarbe und Kartenmarker.

## D-019 – Farben nach ihrer Rolle einsetzen

E-021 konkretisiert den Farbauftrag. Creme unterstützt die Lesbarkeit im Hellmodus, Nachtblau prägt Titelband und Dunkelmodus und Bernstein hebt die Suche hervor. Salbei bleibt bei Ernährungsangaben und SPE-Hinweisen. Blaue Akzente kennzeichnen weiterhin Auswahl und Fokus.

## D-020 – Krümel-Kletterei als zweites Spiel

E-022 beauftragt ein Hüpfspiel in der Spielpause. Die Umsetzung verwendet die allgemeine Mechanik aufsteigender Plattformen und eine selbst entworfene Brötchenfigur mit Regalen. Im gemeinsamen Menü sind beide Spiele erreichbar. Bestwerte gelten je Seitenladung. Spielcode und Grafik werden mit der Anwendung ausgeliefert.

## D-021 – Schwierigkeit, Federn, Krümel und Dampfwolken

E-023 beauftragt einen anspruchsvolleren Aufstieg. Die gewählte Umsetzung kombiniert größere und breiter gestreute Sprünge sowie schmalere Regale mit Sprungfedern, Krümeln und wandernden Dampfwolken.

## D-022 – Zehn zusätzliche Minispiele und größere Spielflächen

E-024 beauftragt eine Spieleseite mit zehn bis zwölf weiteren Minispielen. Umgesetzt sind zehn neue Spiele, sodass die Übersicht insgesamt zwölf Einträge bietet. Die Seite verwendet den vorhandenen Hell- und Dunkelmodus. Die beiden bestehenden Spiele behalten ihre direkten Einstiege und werden zusätzlich in der Übersicht geöffnet.

## D-023 – Eigene Illustration und Bewegung je Spiel

E-025 beauftragt Grafik und Animation in der Spieleseite. Die zehn aktuellen Spielregeln bleiben Grundlage der neuen Darstellung. Eigene Canvas-Motive und CSS-Bühnen bilden Zustände wie Kartenaufdeckung, Spielfeldposition, Füllstand, Waage, Ofenhitze und Abschluss ab.

## D-024 – Actionspiele in den Vordergrund stellen

E-026 beauftragt weitere Spiele mit Unterhaltungs- und Geschicklichkeitsfokus. Fünf neue Echtzeitspiele stehen im ersten Abschnitt der Spieleseite. Die zwölf bisherigen Spiele sind in „Weitere Spiele“ erreichbar.

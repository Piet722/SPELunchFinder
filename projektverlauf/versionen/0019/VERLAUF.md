# SPE Lunchfinder – fortlaufender Projekt- und Änderungsverlauf

Stand der Erfassung: 2026-12-02 · Dokumentfassung 0019

Die bisherigen Schritte wurden rückwirkend in Gesprächsreihenfolge erfasst. Das Erfassungsdatum ist nicht als minutengenauer Zeitstempel der früheren Arbeiten zu lesen. Originalquellen stehen vollständig in IDEEN.md. Neue Einträge werden angehängt; historische Aussagen werden nicht rückwirkend umgeschrieben. Korrekturen bekommen einen eigenen Eintrag.

## H-001 – Projekt angelegt

**Quelle/Auftrag:** E-001.

**Umfang:** Lokaler SPE-Lunchfinder-Prototyp mit Standort, zwei Quellen, Küche/Budget/Bewertung, Distanz-/Beispielzeitfilter, Restaurantkarten, lokalen persönlichen Tipps und Vergleich. Projektdateien index.html, styles.css, data.js, domain.js, app.js, server.mjs, tests.mjs, package.json und README.md angelegt.

**Datenstand:** Sechs fiktive Restaurants und vier Hamburger Beispielorte. Echte Geolocation und Luftlinienberechnung; keine echte Suche, kein Routing, keine Tischverfügbarkeit und keine SPE-Anmeldung. Lokale Notizen sind keine gemeinsame Teamdatenbank.

**Nachweis:** 20 automatisierte Prüfungen bestanden; zusätzliche simulierte DOM-Prüfungen für Filter, Vergleich, Notizen und Standortfälle. Keine abgeschlossene visuelle Browserabnahme dokumentiert.

## H-002 – Wünsche und Grenzen präzisiert

**Quelle/Auftrag:** E-002.

**Inhalt:** Genaue Essensangabe und „deftig“, lokale Quellen/Geheimtipps, Fuß-/Autowahl, Tischsituation und Rezensionen, Schnellessen/Restaurant sowie interaktive Karte. Vier verbindliche Grenzen ergänzt.

**Umsetzung:** Bestehenden Stand gelesen und Änderungsumfang vorgeschlagen. Zu diesem Zeitpunkt keine Projektdateien geändert. Rückfrage, ob nur Dokumentation oder auch Funktionsausbau erfolgen soll, blieb offen.

**Folge:** Neue Wünsche sind im Zielumfang erfasst, aber nicht pauschal als bereits umgesetzte oder freigegebene Funktionen zu behandeln.

## H-003 – Design modernisiert

**Quelle/Auftrag:** E-003.

**Umfang:** Dunkelblauer Kopfbereich, Mint-Akzente, Typografie, Quellenflächen, Restaurantkarten, Formular-/Dialogdarstellung und mobile Abstände überarbeitet. Geändert: styles.css und die theme-color-Angabe in index.html.

**Erhalt:** Hashvergleich bestätigte unveränderte app.js, domain.js, data.js, README.md und tests.mjs. HTML-Inhalte blieben bis auf die Themenfarbe unverändert. Kein neuer Funktionsumfang und keine Änderung von Restaurantdaten.

**Nachweis:** 20 bestehende Prüfungen bestanden. Eine reale visuelle Browserprüfung ist für diesen Designstand nicht dokumentiert.

## H-004 – Vollständige Artefakte und laufende Pflege eingerichtet

**Quelle/Auftrag:** E-004.

**Umfang:** Die Originalbeiträge wurden vollständig mit Quellen-IDs gesichert. Vision, Produktspezifikation, Design, Technik, Entscheidungen, verbindliche Regeln und dieser Verlauf wurden als eigenständige vollständige Dateien angelegt. README verweist auf den Projektverlauf. AGENTS.md hält die Pflegevorgaben für künftige Arbeiten fest.

**Versionierung:** Die bisherige README wird unverändert als Baseline 0000 aufbewahrt. Dokumentfassung 0001 enthält vollständige Kopien aller acht aktuellen Fachartefakte sowie ein Manifest mit Dateihashes. Es handelt sich nicht lediglich um Änderungsnotizen.

**Fachliche Klarstellung:** Der vorhandene automatische Wechsel von Minutenfilter auf Kilometer beim Wechsel zu GPS ist als bekannte Abweichung zu G-04 dokumentiert. Die Anwendungslogik wurde in diesem Dokumentationsauftrag nicht geändert. Weitere offene Fragen sind in ENTSCHEIDUNGEN.md festgehalten.

**Prüfplan dieses Schritts:** Vollständigkeit der vier Originalbeiträge, interne Verweise, Übereinstimmung von aktuellen Artefakten und Vollkopien sowie unveränderte Anwendungsdateien werden vor Abschluss kontrolliert. Das konkrete Ergebnis steht im Prüfprotokoll der Version 0001.

## Schema für künftige Einträge

Jeder neue Eintrag enthält eine fortlaufende H-ID, Erfassungsdatum, Quelle beziehungsweise ausdrücklichen Auftrag, konkreten Umfang, betroffene Dateien, Umsetzungsstand, offene Entscheidungen und tatsächlich ausgeführte Prüfungen. Bei fachlicher Änderung wird zusätzlich eine neue Vollversion der Artefakte unter versionen/ angelegt. Die aktuellen Dateien behalten ihre festen Namen, damit sie als laufende Arbeitsgrundlage verwendet werden können.

## H-005 – Vollständiges Redesign und gespeicherter Hell-/Dunkelmodus

**Erfassungsdatum:** 2026-12-01. **Quelle/Auftrag:** E-005; laufende Dokumentationspflege gemäß E-004.

**Umfang:** Vollständig neues visuelles System mit hellem Grau beziehungsweise Anthrazit, warmen Orange-Akzenten, statischem Hintergrundraster, offenem Einstieg und neu angeordneten Restaurantkarten. Header, Suchpanel, Quellenflächen, mobile Anordnung, Dialoge, Vergleich und Statusflächen wurden neu gestaltet. Die Navigation bietet die ausdrücklich gewünschte Hell-/Dunkelwahl. Ein eigener Theme-Baustein wendet gespeicherte Einstellungen vor dem Stylesheet an, folgt ohne persönliche Wahl dem System und hält die Farbauswahl getrennt von persönlichen Tipps.

**Geänderte Anwendungsdateien:** index.html, styles.css, server.mjs und tests.mjs. Neu: theme.js und theme-tests.mjs. Der lokale Server liefert auch theme.js aus; npm test umfasst die neuen Theme-Prüfungen. README ergänzt die Bedienung der Farbauswahl. app.js, domain.js und data.js sind per SHA-256 gegenüber dem Arbeitsbeginn unverändert. Alle bisherigen statischen HTML-IDs und sichtbaren Textinhalte bleiben erhalten; hinzugefügt wurden die beauftragten Theme-Steuerelemente.

**Prüfergebnis:** 30 automatisierte Prüfungen bestanden, davon 20 bestehende Daten-/Strukturprüfungen und 10 neue DOM-Simulationen zu Systemdarstellung, Speicherung, Knopfzustand, Neustart, Speicherfehlern und Tab-Synchronisierung. 40 ausgewählte aktive Text-/Flächenkombinationen wurden rechnerisch auf Kontrast geprüft; Minimum 4,73:1. Eine zunächst schwache Hilfstextfarbe wurde vor Abschluss abgedunkelt. Eine reale visuelle Browser-/Smartphoneprüfung ist nicht abgeschlossen. Die Tests ersetzen keine vollständige Browser- oder Barrierefreiheitsabnahme.

**Dokumentation und Versionierung:** E-005 vollständig aufgenommen, Vision, Produktspezifikation, Design, Technik und Entscheidungen fortgeschrieben. Die verbindlichen Regeln bleiben inhaltlich unverändert. Version 0002 enthält alle acht Fachartefakte als Vollkopien, die gültige Pflegeanweisung, Manifest und Prüfprotokoll. Die bisherigen Versionen 0000 und 0001 bleiben erhalten.

**Offene Punkte:** Vorhandene Produktwünsche und bekannte Abweichungen bleiben mit ihrem bisherigen Status dokumentiert. Insbesondere wurden weder die offene Karte und Suchanbindungen noch der bekannte Minuten-zu-GPS-Fallback geändert. Eine abschließende Nutzerabnahme des neuen Designs steht aus.

## H-006 – Software vervollständigt und echte Restaurantdienste angebunden

**Erfassungsdatum:** 2026-12-01. **Quelle/Auftrag:** E-006 und ausdrückliche Ergänzung E-007; Dokumentationspflege gemäß E-004 und AGENTS.md.

**Ausgangsbefund / Korrektur früherer Statusaussagen:** Der Arbeitsordner enthielt bereits zusätzliche Gericht-/Deftig-/Quellen-/Essensart-/Reservierungsfilter, getrennte Beispiel-Gehzeiten, eine Leaflet-Karte und die Korrektur des automatischen GPS-Zeitfallbacks. Dazu existierten 15 Featuretests; insgesamt bestanden beim Arbeitsbeginn 45 Tests. Diese Zwischenänderungen waren in Dokumentfassung 0002 noch nicht erfasst. Ihr früherer Zeitpunkt und Auftrag werden nicht nachträglich behauptet. Im aktuellen Auftrag wurden sie geprüft, übernommen und vollständig dokumentiert.

**Umfang:** Getrennte Datenmodi für echte Restaurants und erhaltene Beispiele. Photon-Adresssuche mit bewusster Kandidatenauswahl; Overpass-Suche nach realen benannten Restaurants/Imbissen/Cafés; Quellenlinks, ursprünglicher Abrufzeitpunkt und unbekannte Datenfelder; OSRM/FOSSGIS-Routen für Auto und Fuß mit strikt getrennten Ursprüngen/Profilen. Externe Dienste werden erst nach Nutzeraktion abgefragt. Serielle Anfragen, Sitzungscache, Timeout, Abbruch und Schutz gegen verspätete Antworten. Filter bleiben aktiv. Echtbetrieb verwendet keine Demoersatzdaten.

**Weitere Änderungen:** Unvollständige Preise/Bewertungen validieren; Notizen zu echten Restaurants separat speichern und nicht als verifizierte SPE-Quelle ausgeben; Vergleich und Ausgangspunkte je Datenmodus erhalten. Karteninitialisierung wartet auf Skript und CSS, Fehlerpfade sind erneut nutzbar und Kachelfehler bleiben sichtbar. Echte/Beispielkennzeichnung auch in Karte und Vergleich. Server liefert neue Skripte und besitzt einen testbaren Handler.

**Begrenzungen:** Höchstens 300 OSM-Einträge je Suche; mögliche Begrenzung bleibt sichtbar. Routenaktion für höchstens zwölf nahe Kandidaten innerhalb des gewählten km-Suchbereichs. Minutenmodus ist keine vollständige Erreichbarkeitssuche. Berechnete Zeiten enthalten keinen Live-Verkehr. Preise, Sternebewertungen, echte Speisekarten, Tischverfügbarkeit, kuratierte lokale Quellen und gemeinsame/verifizierte SPE-Empfehlungen fehlen weiterhin. Öffentliche Dienste sind austauschbar; Team-/Dauerbetrieb ist nicht eingerichtet.

**Geänderte Anwendungsdateien:** app.js, domain.js, index.html, styles.css, map.js, server.mjs, tests.mjs, package.json. **Neue Anwendungs-/Prüfdateien:** config.js, live.js, live-ui.js, live-tests.mjs und map-tests.mjs. README.md sowie die betroffenen vollständigen Fachartefakte wurden aktualisiert. data.js, theme.js, theme-tests.mjs, feature-tests.mjs und AGENTS.md sind per SHA-256 gegenüber dem Arbeitsbeginn unverändert. REGELN.md bleibt inhaltlich und byteweise erhalten.

**Tatsächlich durchgeführte Prüfungen:** 74 automatisierte Prüfungen bestanden: 20 Basis-, 10 Theme-, 15 Feature-, 23 Live-/UI-/Serverhandler- und sechs Kartenadapterprüfungen. Providerantworten und UI sind dabei simuliert. Ausführung über die bereitgestellte Node-Laufzeit; node und npm waren in der normalen PowerShell nicht verfügbar. Lokaler Server auf 127.0.0.1:4173 gestartet; GET auf /, /live.js, /live-ui.js und /map.js mit HTTP 200 und nicht leeren Antworten geprüft.

**Nicht abgeschlossene Prüfungen:** Direkte externe Testabfragen wurden mit EACCES blockiert. Der Browserhost war nicht verfügbar; die native Browserprüfung scheiterte am Ablauf der App-Freigabe. Kein erfolgreicher Live-Durchlauf, keine reale Desktop-/Smartphoneprüfung und keine vollständige Barrierefreiheits- oder Druckabnahme werden behauptet. Dies ist keine rein dokumentarische Änderung; Anwendungsdateien wurden ausdrücklich geändert.

**Versionierung und Dokumentprüfung:** E-006/E-007 im Wortlaut aufgenommen, aktuelle Vollfassungen und Index auf 0003 gestellt. Neuer unveränderlich aufzubewahrender Ordner 0003 mit acht Vollkopien, AGENTS-projekt.txt, README, SHA-256-Manifest, automatisierten Testergebnissen und Prüfprotokoll. Alte Originalbeiträge und Versionen bleiben erhalten. Interne Dateiverweise, Quellenvollständigkeit und Snapshot-Gleichheit werden im zugehörigen Prüfprotokoll nachgewiesen.

## H-007 – Leere Restaurantsuche und HTTP 502 repariert

**Erfassungsdatum:** 2026-12-01. **Quelle/Auftrag:** E-008/E-009; Dokumentationspflege gemäß E-004 und AGENTS.md.

**Befund:** Der gemeldete HTTP-502-Abbruch war im bestehenden Browserzustand sichtbar. Ein Test über den bisherigen Dienst ergab HTTP 429; private.coffee antwortete bei einem weiteren Test nicht innerhalb des Client-Timeouts, der anschließende alte Dienst mit HTTP 502. Zusätzlich forderte die Abfrage mit out center tags keine Node-Koordinaten an. Solche gültigen Restaurantpunkte wurden von der Koordinatenvalidierung verworfen.

**Reparatur:** out body center erhält Tags und Node-Koordinaten sowie Mittelpunkte von Ways/Relations. In einem konservativ begrenzten mitteleuropäischen Bereich ist ovp.dresel.systems Hauptdienst; außerhalb private.coffee. Ein vorübergehender Ausfall (502/503/504, Netzwerkfehler, Timeout) erlaubt höchstens einen weiteren geeigneten Dienst mit derselben Abfrage. Kein Ausweichen nach 429/403/400/406, ungültigen oder gültigen leeren Antworten. Keine gelockerten Filter, kein Beispielersatz. Fortschritt und erfolgreicher Anbieter erscheinen in der bestehenden Statusfläche; Empfängerhinweise sind angepasst.

**Betroffene Anwendungsdateien:** config.js, live.js, live-ui.js, index.html, live-tests.mjs und tests.mjs; neu failover-tests.mjs. README.md sowie sieben aktuelle Fachartefakte und Dokumentindex fortgeschrieben. REGELN.md bleibt byteweise unverändert. Datenmodell, Filterlogik, data.js, Notizenverwaltung, Theme, Karte, Stile und Server wurden nicht verändert. Die Anwendungsprüfsummen werden mit dem vorherigen Manifest verglichen.

**Tatsächlich durchgeführte Prüfungen:** 83 automatisierte Prüfungen bestanden: 20 Basis-, 10 Theme-, 15 Feature-, 23 Live-/UI-/Serverhandler-, sechs Karten- und neun neue Failoverprüfungen. Providerantworten/DOM sind hier simuliert. Frische Modulstände wurden in der bereitgestellten Node-Laufzeit ausgeführt; ein temporärer Testeinstieg wurde danach entfernt. GET auf /, /config.js, /live.js und /live-ui.js jeweils HTTP 200 mit Inhalt.

**Echter Browsernachweis:** Native Bedienung von Edge, http://127.0.0.1:4173, neuer Testtab mit öffentlichem Hamburg/Zentrum (53.5503, 10.0007), Radius 5 km, Standardfilter. ovp.dresel.systems lieferte 300 OSM-Einträge. Status, Quellenanzahl und zugängliche Ergebnisüberschrift zeigten 300 passende Restaurants; der Hinweis auf die begrenzte Auswahl war sichtbar. Suchpanel, Lade-/Fehlerzustände und Erfolgsstatus wurden bei 1520 × 904 im Dunkelmodus tatsächlich betrachtet. Der ursprüngliche Tab mit Nutzerstandort wurde nicht für die neuen Dienste verwendet.

**Korrektur des bisherigen Prüfstands:** H-006 bleibt als damaliger Stand unverändert. Der dort fehlende Live-Nachweis ist nun für diesen Restaurantabruf erbracht. Die öffentlichen Dienste bleiben ohne Verfügbarkeitsgarantie; keine vollständige Restaurantabdeckung behauptet. Adresssuche, echte Auto-/Fußrouten, Karte, Mobilansicht, Dialoge, Druck und umfassende Barrierefreiheit sind nicht durch diesen Test abgenommen.

**Dokumentation und Versionierung:** E-008/E-009 im Wortlaut angehängt. Vollfassungen und Index auf 0004 fortgeschrieben; REGELN inhaltlich unverändert übernommen. Neuer Ordner 0004 enthält acht vollständige Fachartefakte, AGENTS-projekt.txt, README, SHA-256-Manifest, Testergebnisse und Prüfprotokoll. Alte Originalbeiträge und Versionen bleiben erhalten. Interne Dateiverweise, Quellen, unveränderte Dateien, alte Manifeste und Übereinstimmung der acht Snapshot-Kopien werden im Prüfprotokoll ausgewiesen.

## H-008 – Startdatei zum Doppelklicken abgelegt

**Erfassungsdatum:** 2026-12-01. **Quelle/Auftrag:** E-010; Dokumentationspflege gemäß E-004 und AGENTS.md.

**Umfang und Ergebnis:** Neue Datei Lunchfinder starten.cmd im Projektordner. Öffnet die benachbarte index.html im Standardbrowser, unabhängig vom aktuellen Arbeitsverzeichnis und ohne Node-Installation. Quoted %~dp0-Pfad unterstützt den vorhandenen Ordnernamen mit Leerzeichen. Bei fehlender index.html verständliche Meldung mit Pause. Keine Installation und kein HTTP-Serverstart. Die bekannten Dateiansicht-Grenzen bleiben: keine Straßenkacheln und ein von localhost getrennter Browserspeicher.

**Betroffene Dateien:** Neue Startdatei; README.md, Dokumentindex sowie IDEEN.md, VISION.md, SPEZIFIKATION.md, TECHNIK.md, ENTSCHEIDUNGEN.md und dieser Verlauf fortgeschrieben. DESIGN.md und REGELN.md unverändert. Bestehende Anwendungsdateien einschließlich Suchlogik, Daten und Server bleiben per SHA-256 gegenüber 0004 unverändert.

**Prüfungen:** Startdatei auf Zielpfad, Anführungszeichen, Existenzprüfung und CRLF geprüft. index.html sowie ihre lokalen Skript-/Stylesheetziele sind vorhanden. Keine erneute App-Testsuite für diese kleine Startdatei; 83 Tests und der erfolgreiche Restaurantabruf aus H-007 bleiben historische Nachweise. Kein tatsächlicher Doppelklick-/Browserdurchlauf des neuen Starters behauptet.

**Versionierung:** E-010 im Wortlaut ergänzt, neuer Vollstand 0005 mit allen acht Fachartefakten, AGENTS-projekt.txt, README, SHA-256-Manifest und Prüfprotokoll. Quellen, unveränderte Anwendungsdateien, interne Verweise und Snapshot-Gleichheit werden kontrolliert; frühere Versionen bleiben erhalten.

## H-009 – Google-Anbieterwechsel geprüft, Ausführungsvariante offen

**Erfassungsdatum:** 2026-12-01. **Quelle/Auftrag:** E-011; laufende Dokumentationspflege gemäß E-004.

**Befund und Vorbereitung:** Nutzer meldet erneut häufige Suchausfälle und verlangt einen zuverlässigeren Anbieter wie Google. Bestehende Provider-/UI-/Serverstruktur und Startdatei geprüft; keine eingerichtete Google-Konfiguration im Projekt gefunden. Offizielle Google-Dokumentation zu Places-Zugang, Abrechnung, Nearby Search, Attribution und schlüssellosen Maps URLs geprüft.

**Offene Konkretisierung:** Rückfrage, ob Google-Treffer innerhalb der App mit Google-API-Zugang und möglicher Abrechnung gewünscht sind oder eine externe Google-Maps-Suche ohne API-Zugang. Noch keine Antwort und kein bereitgestellter API-Zugang; keine Zustimmung zu Kosten behauptet. Die bestehende Suche wurde noch nicht umgestellt. Keine Google-Suche als erfolgreich ausgegeben.

**Geänderte Dateien:** README.md, Dokumentindex und sieben aktuelle Fachartefakte einschließlich E-011 im Wortlaut. REGELN.md bleibt unverändert. Alle Anwendungs-/Prüfdateien und die Startdatei bleiben per SHA-256 gegenüber 0005 unverändert.

**Prüfungen:** Dokumentations-/Quellen-/Verweisprüfung und Anwendungsintegrität; kein App-Testlauf und keine neue Browser-/Google-Live-Prüfung. Historische Testergebnisse bleiben als solche erhalten.

**Versionierung:** Vollstand 0006 mit acht Fachartefakten, AGENTS-projekt.txt, README, SHA-256-Manifest und Prüfprotokoll. Alte Originalbeiträge und Versionen bleiben erhalten.

## H-010 – Kostenfreie Google-Suche als Hauptsuche umgesetzt

**Erfassungsdatum:** 2026-12-01. **Quelle/Auftrag:** E-011 und Kostenbedingung E-012; laufende Dokumentationspflege nach E-004.

**Umsetzung:** Neues natives GET-Formular vor den bisherigen Suchfunktionen. Restaurant/Küche und Ort als Suchtext, vorbelegt mit „Restaurants in Hamburg“. Öffnet Google Maps im neuen Tab mit api=1 und query. Kein API-Schlüssel, SDK, Cloud-Projekt, kostenpflichtiger Zugang oder Abrechnung. Die neue Suche funktioniert ohne JavaScript und ohne Node und benötigt keinen OSM-/Photon-Abruf.

**Erhaltene Funktionen und Grenzen:** Die bisherigen OSM-Listen, Filter, Vergleich, Notizen und Beispiele bleiben vollständig unter einem ausdrücklich optionalen Abschnitt erhalten. Kein Google-Import und keine Übernahme/Erfüllung der lokalen Filter behauptet. Direkt am neuen Formular stehen Datenübertragung bei Klick, externer neuer Tab und Filtergrenzen. Die neue Oberfläche verwendet bestehende Themefarben und wird unter 650 px einspaltig.

**Geänderte Anwendungsdateien:** index.html und styles.css. Alle übrigen bisherigen Laufzeit-/Prüfdateien und Lunchfinder starten.cmd bleiben per SHA-256 gegenüber 0006 unverändert. Keine gespeicherten Nutzernotizen bearbeitet.

**Prüfungen:** 83 vorhandene automatisierte Prüfungen erneut bestanden; zusätzlich natives Formularziel, Methode, Tab-Verhalten, rel, Parameter und fehlende neue externe Assets statisch geprüft. Keine zusätzlichen implementierungsidentischen Tests angelegt.

**Echter Browsernachweis:** Native Edge-Bedienung. Nach anfänglichem Inventar-Timeout war der Zugriff verfügbar. Lokale index.html als Datei geöffnet, neue Fläche bei 1520 × 904 im Dunkelmodus betrachtet. Mit unverändertem öffentlichem Testtext „Restaurants in Hamburg“ den Suchknopf betätigt. Neuer Tab öffnete die richtige Google-Maps-Suche und zeigte Restauranttreffer. Keine Anmeldung, API-/Abrechnungsaktivierung oder Übertragung eines privaten Nutzerstandorts veranlasst. Kein vollständiger Mobil-, Druck- oder Barrierefreiheitstest.

**Dokumentation:** E-012 im Wortlaut erfasst; alle acht aktuellen Fachartefakte nachgeführt, Kostenregel G-06 ausdrücklich aufgenommen. README und Index erklären Hauptsuche, optionale Liste und Einschränkungen. 0007 enthält acht Vollkopien, AGENTS-projekt.txt, README, Testergebnisse, Manifest und Prüfprotokoll. Frühere Quellen und Versionen bleiben unverändert.

## H-011 – Restaurantliste wieder als Hauptsuche

**Erfassungsdatum:** 2026-12-01. **Quelle:** E-013 mit Kostenregel E-012 und Dokumentationsauftrag E-004.

**Befund und Ergebnis:** Die externe Suche hatte die OSM-Liste in einen optionalen Bereich verschoben. Das Ortsformular lädt jetzt die gefilterte Restaurantliste im Lunchfinder. Die Auswahl eines von mehreren Ortsvorschlägen setzt die Suche fort. Weitere Filter und Quellen sind einklappbar. Die vorhandenen OSM-Dienste, Beispiele und lokalen Notizen werden weiter verwendet.

**Dateien:** index.html, styles.css, app.js, live-ui.js, live-tests.mjs sowie Projekt-README, Projektindex und acht Fachartefakte in Vollstand 0008.

**Prüfungen:** 84 automatisierte Prüfungen bestanden. Sie enthalten simulierte Adress-/Restaurantantworten und prüfen den neuen Formularablauf, die Auswahl bei mehrdeutigen Orten, aktive Filter, veraltete Antworten und den bisherigen Anbieterwechsel. Für diese Fassung liegt kein erfolgreicher Browser- oder Live-Nachweis vor. Der Vollstand wurde auf Quellen, interne Links und bytegleiche Artefakte geprüft.

## H-012 – Zwei Hauptbereiche und kombinierbare Ernährungsfilter

**Erfasst am** 2026-12-01. **Quelle** E-014, Auswahl E-015 und Umsetzungsauftrag E-016. Die laufende Dokumentationspflege folgt E-004.

**Ergebnis.** Auf breiten Bildschirmen stehen Suche und Treffer nebeneinander, mobil untereinander. Die Karte ist Teil des Trefferbereichs. Kompakte Karten heben Namen, Weg und bekannte Ernährungsoptionen hervor. Details enthalten Preis, Bewertung, Quellen und weitere bisherige Angaben. Die vier Ernährungsfilter greifen gemeinsam auf dokumentierte OSM- bzw. vorhandene Beispielangaben zu. Der Filter gilt für Liste, Karte und Wegzeit-Kandidaten.

**Betroffene Dateien.** index.html, styles.css, app.js, domain.js, live.js, live-ui.js, live-tests.mjs sowie Projekt-README, Projektindex und die acht Fachartefakte in Vollstand 0009.

**Prüfungen.** 86 automatisierte Prüfungen in Node.js v24.22.1 über den Test-Einstieg tests.mjs. Neue Fälle prüfen OSM-Tags, Kombination und Ausschluss, Zurücksetzen und den Einsatz derselben Kriterien für Liste, Kartenadapter und Wegzeit-Kandidaten. Der lokale HTTP-Server antwortete mit Status 200. Der Browserzugriff stand nicht zur Verfügung und Edge konnte im Headless-Test seinen Grafikprozess nicht initialisieren. Visuelle Desktop-/Mobilprüfung und Live-Abruf sind daher offen.

**Archivierung.** Der neue Vollstand enthält acht bytegleiche Fachartefakte, die Pflegeanweisung, einen Index, ein Prüfprotokoll und das SHA-256-Manifest. Ältere Stände bleiben erhalten.

## H-013 – Fünf Projektregeln verbindlich ergänzt

**Erfasst am** 2026-12-01. **Quelle** E-017.

**Umfang und Ergebnis.** AGENTS.md und REGELN.md schreiben Kostenfreiheit, Versionierung, unabhängige Sub-Agentenprüfung, Funktionserhalt und Prüfung rechtlich betroffener Schritte verbindlich vor. Der Projektindex, die Projekt-README und die Fachartefakte wurden nachgeführt. Die Anwendung, Endpunkte und vorhandenen Funktionen haben denselben Stand wie vor der Änderung. Es wurde keine Abrechnung eingerichtet, kein Dienst gekauft und kein neuer externer Dienst eingebunden.

**Dateien.** AGENTS.md, README.md, aktueller Projektindex und acht Fachartefakte. Vollstand 0010 enthält zusätzlich die 19 unveränderten Anwendungs-, Konfigurations-, Start- und Prüfdateien als Quellstand.

**Prüfungen.** Anwendungsquellen und 112 vorher vorhandene Archivdateien mit der Ausgangsfassung per SHA-256 verglichen. Aktuelle Artefakte und Snapshot, Nutzerwortlaut und interne Verweise geprüft. Reiner Regel- und Archivauftrag, daher wurde die App-Testsuite nicht erneut ausgeführt. Die unabhängige Prüfung und der Umfang der Quellenprüfung stehen im Prüfprotokoll 0010.

## H-014 – Minispiel Tablett-Tour ergänzt

**Erfasst am** 2026-12-01. **Quelle** E-018, Projektregeln E-017.

**Ergebnis.** Optionaler Spiel-Dialog unter den Suchfiltern mit eigenem Kantinen-Spielfeld, bewegten Servierwagen, Punkten, Bestwert pro Seitenladung und Tastatur- und Bildschirmsteuerung. Das Spiel verwendet lokalen Code und programmgenerierte Grafik. Die bestehende Restaurantsuche und ihre Datenflüsse bleiben erhalten.

**Betroffene Dateien.** game.js, game-tests.mjs, index.html, styles.css, server.mjs und tests.mjs sowie das Projekt-README, der Dokumentindex und die Fachartefakte. Vollstand 0011 enthält den vollständigen Quellstand.

**Prüfungen.** 91 automatisierte Prüfungen einschließlich fünf neuer Fälle für Einstieg, Bewegung, Kollision und Punkte, Pause, Schließen und Auslieferung des Spielskripts. Die visuelle Browserprüfung war wegen fehlenden Browserzugriffs nicht möglich. Die unabhängige Prüfung und der Vergleich der archivierten Dateien stehen im Prüfprotokoll 0011.

## H-015 – SPE Lunchfinder grundlegend neu gestaltet

**Erfasst am** 2026-12-02. **Quelle** E-019, Projektrahmen E-017.

**Ergebnis.** Neuer Titelbereich mit CSS-Ringen, Lavendel und Pflaume für Hell- und Dunkelmodus, neu gewichtete Suche und Trefferliste sowie überarbeitete Flächen für Navigation, Karte, Vergleich und Dialoge.

**Dateien.** index.html, styles.css, theme.js, theme-tests.mjs sowie aktuelle Projektdokumentation und Vollstand 0012.

**Prüfungen.** 91 automatisierte Prüfungen bestanden. Die Browserprüfung endete, weil der Browserzugriff die lokale Adresse in Edge nicht sicher erkennen konnte. Die unabhängige Prüfung und der Vergleich des archivierten Anwendungsstands sind im Prüfprotokoll 0012 dokumentiert.

## H-016 – Farbpalette auf Petrol und Salbei umgestellt

**Erfasst am** 2026-12-02. **Quelle** E-020, Projektrahmen E-017.

**Ergebnis.** Warme helle Flächen, Petrol für Titelband und Primäraktionen sowie Salbeiakzente. Der Dunkelmodus verwendet dunkle Grünflächen und helle Salbeiakzente.

**Dateien.** styles.css, index.html, theme.js, theme-tests.mjs sowie aktuelle Projektdokumentation und Vollstand 0013.

**Prüfungen.** 91 automatisierte Prüfungen bestanden. Die berechneten Text- und Aktionskontraste sowie die lesende Regelprüfung sind im Prüfprotokoll 0013 dokumentiert. Die visuelle Prüfung dieser Fassung ist offen.

## H-017 – Nachtblau, Creme und Bernstein kombiniert

**Erfasst am** 2026-12-02. **Quelle** E-021, Projektrahmen E-017.

**Ergebnis.** Nachtblaues Titelband mit abwechselnd blauen und warmen Ringen, helle Cremeflächen, blaue Fokus- und Auswahlanzeigen sowie ein bernsteinfarbener Suchknopf. Salbei kennzeichnet Ernährungsoptionen und SPE-Hinweise. Der Dunkelmodus verwendet tiefblaue Flächen mit hellen Texten und demselben Bernstein für die Suche.

**Dateien.** styles.css, index.html, theme.js, theme-tests.mjs sowie aktuelle Projektdokumentation und Vollstand 0014.

**Prüfungen.** 91 automatisierte Prüfungen bestanden. Kontraste und Regelprüfung sind im Prüfprotokoll 0014 dokumentiert. Die visuelle Prüfung dieser Fassung ist offen.

## H-018 – Krümel-Kletterei ergänzt

**Erfasst am** 2026-12-02. **Quelle** E-022, Projektrahmen E-017.

**Ergebnis.** Zweites Minispiel in der Spielpause mit Originalfigur, aufsteigenden Regalen, Lenkung per Tastatur und Bildschirmtasten, Höhenanzeige, Pause und Wiederholung. Die vorhandene Tablett-Tour bleibt in der Spielauswahl verfügbar.

**Dateien.** index.html, styles.css, jump.js, jump-tests.mjs, game-tests.mjs, tests.mjs, server.mjs, Projekt-README, Projektindex und Fachartefakte in Vollstand 0015.

**Prüfungen.** 96 automatisierte Prüfungen einschließlich fünf neuer Fälle für Spielauswahl, Sprungablauf, Steuerung, Pausen- und Rundenverhalten sowie Serverauslieferung. Die Browser-Sichtprüfung ist offen.

## H-019 – Krümel-Kletterei anspruchsvoller gestaltet

**Erfasst am** 2026-12-02. **Quelle** E-023, Projektrahmen E-017.

**Ergebnis.** Progressiv größere Abstände und Versätze, schmalere Regale, Federn für hohe Absprünge, Krümel mit 15 Punkten und seitlich wandernde Dampfwolken. Höhe und Punktestand werden separat angezeigt.

**Dateien.** jump.js, jump-tests.mjs und index.html sowie Projekt-README, Projektindex und Fachartefakte in Vollstand 0016.

**Prüfungen.** 98 automatisierte Prüfungen bestanden. Sie decken unter anderem die ansteigenden Abstände, den Einmalbonus, den verstärkten Sprung und die Hinderniskollision ab. Die Prüfung im echten Browser ist offen.

## H-020 – Spieleseite und zehn zusätzliche Spiele ergänzt

**Erfasst am** 2026-12-02. **Quelle** E-024, Projektrahmen E-017.

**Ergebnis.** Neue Spieleseite mit zwölf Einträgen, davon zehn neue Mini-Spiele. Größere Fenster und sichtbare Spielflächen für Tablett-Tour und Krümel-Kletterei. Alle neuen Spiele laufen im gemeinsamen Dialog mit Rückkehr und Neustart.

**Dateien.** arcade.js, arcade-tests.mjs, index.html, styles.css, server.mjs, tests.mjs sowie Projektdokumentation im Vollstand 0017.

**Prüfungen.** 111 automatisierte Prüfungen bestanden. Sie enthalten 13 zusätzliche Fälle für Spielübersicht, alle zehn Spielmodelle, Dialognavigation und lokale Skriptauslieferung. Die Browser-Sichtprüfung ist offen.

## H-021 – Spieleseite illustriert und animiert

**Erfasst am** 2026-12-02. **Quelle** E-025, Projektrahmen E-017.

**Ergebnis.** Zwölf illustrierte Vorschauen, zehn farblich differenzierte Spielbühnen, gezeichnete Zutaten und Spielobjekte, animierte Karten, Figurenbewegung, Füllstand, Waage, Ofen und Erfolgsrückmeldung. Die Regeln, Einstiege und Steuerung bleiben erhalten.

**Dateien.** arcade.js, arcade-art.js, arcade-tests.mjs, index.html, styles.css, server.mjs sowie Projektdokumentation im Vollstand 0018.

**Prüfungen.** 113 automatisierte Prüfungen bestanden. Sie enthalten Prüfungen der Zeichenaufrufe und Szenenzustände, der Einstellung für weniger Bewegung, der Dialogsteuerung und der lokalen Skriptauslieferung. Die Browser-Sichtprüfung ist offen.

## H-022 – Fünf grafische Actionspiele ergänzt

**Erfasst am** 2026-12-02. **Quelle** E-026, Projektrahmen E-017.

**Ergebnis.** Pfannenfänger, Blechflitzer, Küchen-Kick, Krümel-Kurier und Snack-Pop stehen vor den älteren Spielen. Sie haben animierte Canvas-Felder, kurze Runden, Punkte, Bestwerte und Tastatur- beziehungsweise Touch-Bedienung.

**Dateien.** arcade-action.js, arcade-action-ui.js, arcade-action-tests.mjs, arcade.js, arcade-tests.mjs, index.html, styles.css, server.mjs und tests.mjs sowie Projektdokumentation im Vollstand 0019.

**Prüfungen.** 121 automatisierte Prüfungen bestanden. Sie enthalten acht zusätzliche Fälle für Spielablauf, Dialogsteuerung und lokale Skriptauslieferung. Die Browser-Sichtprüfung ist offen.

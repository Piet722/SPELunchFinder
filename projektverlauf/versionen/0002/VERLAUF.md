# SPE Lunchfinder – fortlaufender Projekt- und Änderungsverlauf

Stand der Erfassung: 2026-12-01 · Dokumentfassung 0002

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

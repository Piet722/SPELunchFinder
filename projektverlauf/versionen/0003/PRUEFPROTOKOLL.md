# Prüfprotokoll – Version 0003

Datum: 2026-12-01 · Aufträge E-006/E-007.

## Anwendung und Tests

- 74 automatisierte Prüfungen bestanden: 20 Basis, zehn Theme, 15 Features, 23 Provider-/Live-UI-/Serverhandler und sechs Kartenadapter.
- Ausführung von tests.mjs über die bereitgestellte Node-Laufzeit. Ein Aufruf von node/npm in PowerShell scheiterte am fehlenden Suchpfadeintrag; dies wird nicht als erfolgreicher npm-Aufruf dargestellt.
- Vollständige Prüfnamen stehen in [TESTERGEBNISSE.json](TESTERGEBNISSE.json).
- Providerantworten, DOM und Leaflet sind in diesen Tests simuliert. Sie prüfen insbesondere strikte Filter, unbekannte Preise/Bewertungen/Gerichte, profilig und örtlich passende Routen, Adressauswahl, verspätete Antworten, Notiztrennung, HTML-Escaping, Kartenmarker, CSS-Ladefehler und erneuten Ladeversuch.
- Lokaler Server auf 127.0.0.1:4173 gestartet. Tatsächliche HTTP-GETs mit Invoke-WebRequest auf /, /live.js, /live-ui.js und /map.js: jeweils HTTP 200 und nicht leere Inhalte.
- Alle statischen getElementById-/Dollar-Referenzen in app.js, live-ui.js, map.js und theme.js besitzen HTML-Ziele. Dynamisches leaflet-style wird separat angelegt.

## Quellen, Erhalt und Vollkopien

- Sieben Nutzerquellen E-001 bis E-007 vorhanden. E-006 und E-007 enthalten den aktuellen Auftrag und die konkrete Ergänzung im Wortlaut.
- Frühere Originalbeiträge E-001 bis E-005 gegenüber IDEEN.md aus 0002 unverändert; nur der aktuelle Dokumentkopf wurde aktualisiert und neue Quellen angehängt.
- Alle acht Fachartefakte sind bytegleich zwischen laufendem Stand und Snapshot.
- AGENTS-projekt.txt ist bytegleich mit AGENTS.md.
- data.js, theme.js, theme-tests.mjs, feature-tests.mjs und AGENTS.md sind gegenüber Arbeitsbeginn per SHA-256 unverändert.
- REGELN.md ist bytegleich mit der vorherigen Fassung.
- Alle 16 manifestierten Fachartefakte der historischen Versionen 0001 und 0002 stimmen weiterhin mit ihren damaligen SHA-256-Werten überein.
- Interne Dateiverweise der aktuellen Dokumente und des neuen Snapshots werden auf vorhandene Ziele geprüft. Das abschließende Prüfresultat wird beim Erstellen dieses Protokolls kontrolliert.
- [MANIFEST.json](MANIFEST.json) enthält SHA-256 und Größe aller acht Fachartefakte, Pflegeanweisung, ergänzende Nachweise sowie Anwendungsprüfsummen vor/nach der Arbeit.

## Grenzen des Nachweises

- Externe direkte Testabfragen: blockiert mit EACCES; keine erfolgreichen echten Photon-/Overpass-/OSRM-Antworten nachgewiesen.
- Browserhost nicht verfügbar. Native Edge-App-Steuerung: App-Freigabe abgelaufen. Kein Screenshot-/Browsernachweis.
- Keine vollständige Smartphone-, Druck-, Barrierefreiheits-, Produktions- oder Teamabnahme.
- Keine öffentliche Veröffentlichung, keine SPE-Anmeldung, keine gemeinsame Datenbank.
- Preise, Bewertungen, Speisekarten, Tischverfügbarkeit und kuratierte lokale Quellen werden nicht durch die ausgewählten OSM-Adapter geliefert. Diese Daten werden nicht ergänzt oder erfunden.
- Öffentliche Endpunkte sind für lokale Erprobung vorgesehen. Quoten über mehrere Tabs/Nutzer sind nicht zentral abgesichert; entsprechende Anbieter-/Betriebsentscheidungen bleiben offen.

Die Prüfungen belegen implementierte Logik und lokale Auslieferung. Sie ersetzen keinen erfolgreichen Live-Durchlauf.

## Abschließendes Ergebnis

39 interne Dateiverweise geprüft: alle Ziele vorhanden. Acht aktuelle Fachartefakte und ihre Snapshot-Kopien sind bytegleich. Die Originalquellen, historischen Manifeste und genannten unveränderten Dateien sind erfolgreich geprüft.

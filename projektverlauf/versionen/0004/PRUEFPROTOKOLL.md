# Prüfprotokoll 0004

Datum: 2026-12-01. Auftrag: E-008/E-009; vollständige Pflege gemäß E-004.

## Automatisierte Anwendungstests

83 Prüfungen bestanden (20 Basis, 10 Theme, 15 Feature, 23 Live-/UI-/Serverhandler, 6 Karte, 9 Failover). Ausgeführt mit frischen Modulständen über die bereitgestellte Node-Laufzeit. Providerantworten, DOM und Leaflet sind simuliert. Der temporäre Testeinstieg wurde entfernt. Vollständige Prüfnamen stehen in TESTERGEBNISSE.json. Kein System-Node installiert.

Neue Regressionen: Node-Koordinaten und Way-Mittelpunkte im Abfrageformat; 502/503/504 mit genau einem Ausweichversuch; zwei fehlgeschlagene Dienste; keine Umgehung von 429/403/400/406; keine Ausweichsuche bei leeren/ungültigen Antworten; Netzwerkfehler/Timeout; Abbruch; regionale Begrenzung; Cache. Bestehende Tests prüfen weiterhin strikte Filter, keine erfundenen Daten und veraltete UI-Antworten.

## Echte Browserprüfung

Native Edge-Steuerung unter http://127.0.0.1:4173. Neuer Testtab, öffentlicher Ausgangspunkt Hamburg/Zentrum (53.5503, 10.0007), Radius 5 km, Standardfilter, Dunkelmodus, Fenster 1520 × 904. Nach Klick auf Restaurants hier laden meldete die Anwendung: 300 OSM-Einträge in 5 km Suchbereich geladen über ovp.dresel.systems. Die Quellenfläche zeigte 300, die zugängliche Ergebnisüberschrift 300 passende Restaurants. Begrenzungshinweis sichtbar. Kein Beispielmodus oder Fixture wurde für diesen Live-Nachweis verwendet.

Vorher reproduziert: alter Dienst HTTP 502/429, private.coffee Timeout und anschließender alter Dienst HTTP 502. Der ursprüngliche Tab mit Nutzerstandort blieb für neue Diensttests unangetastet. Direkte Diagnose-GETs ergaben keine verwendbaren Restaurantdaten; der erfolgreiche Nachweis stammt aus dem normalen POST-Abruf der Anwendung.

Keine umfassende visuelle Abnahme, kein Mobil-, Dialog-, Druck- oder Barrierefreiheitstest. Kein Live-Nachweis für Adresssuche, Routen oder Karte. Ein erfolgreicher Restaurantabruf ist keine Dienstverfügbarkeits- oder Vollständigkeitsgarantie.

## HTTP und Integrität

Lokaler GET auf /, /config.js, /live.js und /live-ui.js jeweils HTTP 200 mit Inhalt. styles.css, data.js, domain.js, app.js, theme.js, map.js, server.mjs, theme-tests.mjs, feature-tests.mjs, map-tests.mjs und package.json stimmen per SHA-256 mit dem vorherigen Manifest 0003 überein. AGENTS.md und REGELN.md ebenfalls unverändert. Kein Eingriff in gespeicherte Notizen.

## Dokumentprüfung

- Neun Originalquellen E-001 bis E-009 vorhanden; E-008/E-009 vollständig angehängt.
- Vorherige IDEEN- und VERLAUF-Inhalte bleiben bis auf die aktuelle Kopfversionsnummer wortgleich erhalten.
- Acht aktuelle Fachartefakte und Snapshot-Kopien bytegleich.
- 24 historische Artefakte aus 0001–0003 anhand ihrer Manifeste bestätigt; drei dort manifestierte Zusatzdateien ebenfalls bestätigt.
- 38 interne Dateiverweise in aktuellen Dokumenten und Snapshot geprüft; keine fehlenden Ziele. Manifest und dieses Protokoll wurden beim Aufbau berücksichtigt und abschließend auf Existenz geprüft.
- Snapshot enthält AGENTS-projekt.txt, README, dieses Protokoll, Testergebnisse und SHA-256-Manifest. Frühere Versionsordner wurden nicht verändert.

Dies war eine autorisierte Anwendungsreparatur mit begleitender Dokumentationspflege, kein reiner Dokumentationsauftrag.

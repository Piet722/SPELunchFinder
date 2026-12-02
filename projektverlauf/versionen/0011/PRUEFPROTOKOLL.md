# Prüfprotokoll 0011

- 91 automatisierte Prüfungen in Node.js v24.22.1 bestanden. Fünf neue Fälle führen den lokalen Spielcode mit simulierten Eingaben und einem Canvas-/DOM-Adapter aus und prüfen den lokalen HTTP-Handler.
- Der Browserzugriff stand nicht zur Verfügung. Die visuelle Prüfung in Desktop- und Mobilansicht ist offen.
- Aktuelle Artefakte, Quellwortlaut, interne Links und SHA-256 des Vollstands geprüft.

| Projektregel | Nachweis für E-018 |
| --- | --- |
| Keine zusätzlichen Projektkosten | Kein Kauf, keine externe Anbindung, keine neuen Pakete. Das Spiel läuft lokal. |
| Änderungen versionieren | Acht Fachartefakte, Projektanweisung und 21 vollständige Anwendungsdateien mit SHA-256. |
| Unabhängiger Sub-Agent | Der lesende Sub-Agent prüfte Baseline, Implementierung und Vollstand 0011 ohne blockierenden Einwand. Er führte die 91 Prüfungen eigenständig aus. |
| Funktionen schützen | Restaurantlogik, Daten, Konfiguration, Startdatei und bestehende App-Prüfungen erhalten. HTML, CSS, lokaler Serverpfad und Test-Einstieg wurden additiv erweitert. |
| Rechte und Datenschutz | Eigener Name, eigenes Kantinen-Spielfeld und per Canvas erzeugte Grafik. Das Spiel verwendet keine fremden Grafiken und übermittelt keine Daten. |

Alle 91 Prüfungen liefen auch im archivierten Anwendungsordner erfolgreich. Startseite und game.js lieferten in einem lokalen HTTP-Test den Status 200. Der Testserver wurde im selben Test beendet. Der Prüfer bestätigte die Übereinstimmung der 143 älteren Archivdateien mit seiner Ausgangsmessung.

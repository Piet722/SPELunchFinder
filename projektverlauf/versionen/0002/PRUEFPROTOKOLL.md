# Prüfprotokoll – vollständiger Stand 0002

Erfasst am 2026-12-01. Auftrag E-005, Dokumentationspflege E-004.

## Anwendung

- 30 automatisierte Prüfungen bestanden, ausgeführt durch Import des Projekteinstiegs tests.mjs in Node.js. npm test verwendet denselben Einstieg.
- 20 bestehende Prüfungen betreffen Daten, Distanz, Quellen-/Filterlogik, Sortierung, fehlende Werte, lokale Notizen, sichere Aktionen und HTML-Struktur.
- 10 neue Prüfungen in theme-tests.mjs simulieren DOM, Speicherdienst, Systemdarstellung und Speicherereignisse. Geprüft: frühe Systemdarstellung, gespeicherte Wahl, ungültiger Speicherwert, beide Knöpfe mit aria-pressed, Erhalt des Notizschlüssels, Neuinitialisierung mit gespeicherter Wahl, Systemänderungen mit und ohne eigene Wahl, gesperrter Speicher, fremde Speicherereignisse/Leeren und fehlendes matchMedia.
- app.js, domain.js und data.js stimmen per SHA-256 sowohl mit dem Arbeitsbeginn als auch dem Manifest der Version 0001 überein. Suchlogik und Restaurantinformationen sind unverändert.
- Sämtliche bisherigen statischen HTML-IDs sind enthalten und eindeutig. Nach Herausnehmen der neuen Theme-Gruppe sind die bisherigen HTML-Textinhalte identisch (Tags entfernt, Zwischenräume normalisiert).
- theme.js steht vor styles.css im Dokumentkopf. Die Server-Allowlist enthält /theme.js. Kein neuer externer Laufzeitdienst wurde eingebunden.

## Kontrastprüfung

40 zentrale aktive Text-/Flächenkombinationen wurden mit relativer sRGB-Luminanz berechnet. Minimum 4,73:1. Die hellen Hilfs-/Sekundärtextfarben wurden vor Abschluss abgedunkelt. Die Prüfung umfasst keine vollständige Barrierefreiheitsabnahme und keinen Nachweis aller Zustände oder grafischen Bedienelemente.

| Modus | Text / Fläche | Verhältnis |
| --- | --- | --- |
| light | text/surface | 15.32:1 |
| light | text/page | 14.13:1 |
| light | muted/surface | 5.55:1 |
| light | soft/surface | 5.34:1 |
| light | on-accent/accent | 5.33:1 |
| light | accent-text/surface | 6.65:1 |
| light | spe-text/spe-bg | 6.05:1 |
| light | web-text/web-bg | 5.93:1 |
| light | local-text/local-bg | 5.32:1 |
| light | error-text/error-bg | 6.29:1 |
| light | muted/page | 5.12:1 |
| light | soft/page | 4.93:1 |
| light | muted/surface-2 | 4.92:1 |
| light | soft/surface-2 | 4.73:1 |
| light | muted/input | 5.30:1 |
| light | soft/input | 5.10:1 |
| light | muted/spe-bg | 4.97:1 |
| light | soft/spe-bg | 4.78:1 |
| light | muted/web-bg | 4.97:1 |
| light | soft/web-bg | 4.79:1 |
| dark | text/surface | 14.27:1 |
| dark | text/page | 16.16:1 |
| dark | muted/surface | 8.38:1 |
| dark | soft/surface | 7.04:1 |
| dark | on-accent/accent | 9.01:1 |
| dark | accent-text/surface | 9.62:1 |
| dark | spe-text/spe-bg | 9.13:1 |
| dark | web-text/web-bg | 8.29:1 |
| dark | local-text/local-bg | 9.90:1 |
| dark | error-text/error-bg | 8.27:1 |
| dark | muted/page | 9.49:1 |
| dark | soft/page | 7.97:1 |
| dark | muted/surface-2 | 7.31:1 |
| dark | soft/surface-2 | 6.14:1 |
| dark | muted/input | 8.70:1 |
| dark | soft/input | 7.30:1 |
| dark | muted/spe-bg | 7.00:1 |
| dark | soft/spe-bg | 5.87:1 |
| dark | muted/web-bg | 6.64:1 |
| dark | soft/web-bg | 5.57:1 |

## Dokumentation und Erhalt

Alle acht Fachartefakte sind als vollständige Kopien enthalten und stimmen mit ihren aktuellen Arbeitsdateien überein. Originalbeiträge E-001 bis E-004 und bestehende Verlaufseinträge sind unverändert erhalten; E-005 ist vollständig ergänzt. Interne Dateilinks wurden auf Existenz geprüft. Das Manifest enthält SHA-256 und Byteanzahl der Fachartefakte, die Pflegeanweisung sowie Hashes des aktuellen Anwendungscodes.

Die Fachartefakte in 0001 sowie die alte README in 0000 stimmen weiterhin mit den vorhandenen Manifesthashes überein. REGELN.md bleibt inhaltlich unverändert; die Dokumentfassung dieser Datei bleibt 0001 innerhalb der Zusammenstellung 0002. Der separate Weihnachtsfeier-Prototyp wurde in diesem Auftrag nicht bearbeitet.

## Nicht abgeschlossene Nachweise

Keine reale visuelle Prüfung in einem Desktop-/Smartphonebrowser oder des Drucklayouts abgeschlossen. Die Theme-Tests sind Simulationen, keine Browserautomatisierung. Es gibt keine Prüfung echter Restaurantanbieter, Routen, Buchungen oder Tischverfügbarkeit, da diese Anbindungen nicht Teil des Prototyps sind. Die bekannte Zeitfilter-/GPS-Abweichung bleibt dokumentiert. Eine Nutzerabnahme des neuen Designs ist nicht behauptet.

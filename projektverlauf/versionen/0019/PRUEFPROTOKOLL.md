# Prüfprotokoll – Vollstand 0019

Erfasst am 2026-12-02. Quelle E-026, Regeln E-017.

- Die Node-Testsuite meldete 121 bestandene Prüfungen. Die zusätzlichen Fälle prüfen Fangen und Schaden, Spurwechsel, Ball und Schieber, Sammeln und Schadensschutz, Trefferauswahl, Zeitlimit und Anhalten der Animation beim Verlassen.
- Die fünf Actionspiele stehen oben in der Übersicht. Die bisherigen zwölf Spiele bleiben erreichbar. Die Restaurantsuche und die zugehörigen Datenflüsse entsprechen dem vorherigen Stand.
- Grafiken und Animationen entstehen im lokalen Zeichencode. Die Erweiterung führt keine Abhängigkeiten, Fremdassets, externen Dienste oder persistent gespeicherten Spielstände ein.
- Die unabhängige lesende Prüfung bestätigte Archive, lokale Ausführung und Funktionserhalt. In Edge wurden Reihenfolge, Start, Pause, Fortsetzen und Escape geprüft. Zwei Befunde wurden korrigiert. „Neue Runde“ startet die Actionrunde sofort, kurze Richtungstasten-Tipps erzeugen einen kurzen Bewegungsimpuls. Ein Test auf einem physischen Touchgerät steht aus.
- Das SHA-256-Manifest erfasst alle Fachartefakte und Anwendungsdateien. Der Erzeugungsschritt prüft jede Kopie gegen ihre Quelle.

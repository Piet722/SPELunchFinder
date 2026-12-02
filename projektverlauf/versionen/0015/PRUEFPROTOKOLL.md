# Prüfprotokoll – Vollstand 0015

Erfasst am 2026-12-02. Quelle E-022, Regeln E-017.

- Die Node-Testsuite meldete 96 bestandene Prüfungen. Die fünf neuen Fälle decken Spielauswahl, automatische Sprünge und Höhengewinn, Tastatur- und Pointer-Steuerung, Pause, Neustart, Aufräumen beim Schließen und Auslieferung des lokalen Skripts ab.
- Die bisherige Tablett-Tour hat weiterhin ihren eigenen Dialog und ihren Spielcode. Die Spielpause stellt beide Einstiege in einer aufklappbaren Auswahl bereit.
- Die Krümel-Kletterei verwendet lokal programmierte Mechanik und Canvas-Grafik eigener Gestaltung. Es werden für das Spiel keine Fremdassets, externen Dienste, Konten, Netzwerkanfragen oder persistenten Speicherzugriffe eingeführt.
- Die unabhängige lesende Prüfung nach E-017 ist abgeschlossen. Sie bestätigte die Kostenfreiheit, den Funktionserhalt, die lokal gezeichneten Grafiken, den lokalen Datenfluss, 96 bestandene Prüfungen sowie die Übereinstimmung des Vollstands. Die Darstellung, Touch-Bedienung und native Dialogfokussierung im echten Browser bleiben offen.
- Das SHA-256-Manifest erfasst alle Fachartefakte und die Anwendungs-, Konfigurations-, Start- und Prüfdateien. Der Erzeugungsschritt prüft jede Kopie gegen ihre Quelle.

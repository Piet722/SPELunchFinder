# Arbeitsanweisungen für SPE Lunchfinder

Diese Datei gilt für das Projekt spe-lunchfinder. Grundlage sind die Nutzeranweisungen E-002, E-004 und E-017, vollständig gespeichert in projektverlauf/IDEEN.md.

## Quellen und Freigaben

- Vor projektbezogenen Änderungen projektverlauf/README.md und REGELN.md lesen. Danach die betroffenen Bereiche von SPEZIFIKATION.md sowie ENTSCHEIDUNGEN.md und den letzten Verlaufseintrag prüfen.
- Keine zusätzlichen Produktfunktionen eigenständig ergänzen. Ein konkreter ausdrücklicher Nutzerauftrag autorisiert seinen Umfang; dafür nicht nochmals um dieselbe Freigabe bitten. Ideen mit offenen Alternativen sind keine pauschale Umsetzungsfreigabe.
- Vorhandene Elemente, Inhalte und Nutzernotizen außerhalb des beauftragten Umfangs erhalten. Designaufträge nicht als Erlaubnis zur Änderung der Suchlogik oder Restaurantdaten auslegen.
- Keine Restaurantangaben erfinden; aktive Filter nicht stillschweigend lockern. Bekannte Abweichungen dokumentieren und ihre Behebung im passenden Änderungsauftrag klären.

## Verbindliche Prüfung bei jeder Projektänderung

- Keine zusätzlichen Kosten auslösen. Keine kostenpflichtigen Dienste, Abrechnung, Abos oder Freikontingente mit Kostenrisiko aktivieren. Vor einer neuen externen Anbindung die Konditionen für den konkreten Einsatz prüfen. Bei unklaren Kosten den betreffenden Schritt aussetzen.
- Bestehende Funktionen nur mit ausdrücklicher Nutzerfreigabe entfernen. Das gilt auch für das Deaktivieren oder Entfernen des letzten Zugangs über die Oberfläche. Die Freigabe mit Quelle im Verlauf dokumentieren.
- Bei betroffenen Änderungen Rechte an Code, Daten und Medien, Lizenz- und Quellenhinweise, Nutzungsbedingungen externer Dienste, Datenschutz und Freigaben zur Veröffentlichung prüfen. Bei ungeklärten Rechten, Datenübermittlungen oder rechtlichen Fragen den betreffenden Schritt aussetzen und eine Klärung einholen.
- Für jeden Änderungsauftrag einen unabhängigen, ausschließlich lesenden Sub-Agenten zur Regelprüfung beauftragen. Er prüft vor Abschluss die fünf Vorgaben aus E-017 anhand von Änderungen, Prüfnachweisen und Versionsstand. Bei einem Regelverstoß korrigieren und erneut prüfen lassen. Falls die unabhängige Prüfung nicht möglich ist, den offenen Status im Verlauf und in der Abschlussmeldung benennen.
- Für jede abgeschlossene Projektänderung einen neuen Vollstand nach dem folgenden Verfahren anlegen. Sobald sich Anwendungs-, Konfigurations-, Start- oder Prüfdateien ändern, den vollständigen Quellstand einschließlich benötigter Projektassets in `anwendung/` mit archivieren. Bei einer reinen Dokumentrevision genügt der Verweis auf den letzten bytegleichen archivierten Anwendungsstand.

## Vollständige Dokumente fortlaufend pflegen

Der Nutzer hat ausdrücklich verlangt, Ideen, Vision und sämtliche Spezifikationen als vollständige Dateien im Projektverlauf abzulegen und bei Änderungen mitzuführen. Die Dokumentationspflege ist dauerhaft autorisiert; dafür keine erneute Freigabe pro Bearbeitung verlangen.

1. Neue relevante Nutzerbeiträge mit einer fortlaufenden E-ID vollständig in projektverlauf/IDEEN.md anhängen. Alte Originalbeiträge nicht umschreiben. Bekannte Erfassungsdaten verwenden; fehlende frühere Zeitstempel nicht erfinden.
2. Die betroffenen aktuellen Artefakte vollständig aktualisieren: VISION.md, SPEZIFIKATION.md, DESIGN.md, TECHNIK.md, ENTSCHEIDUNGEN.md und REGELN.md. Kein bloßer Chatabriss und kein alleiniger Verweis auf eine alte Unterhaltung.
3. Wünsche, eigene Ausarbeitungen, offene Entscheidungen, ausdrückliche Aufträge und tatsächlich implementiertes Verhalten getrennt halten. Keine nachträgliche Freigabe behaupten.
4. In VERLAUF.md einen neuen H-Eintrag mit Quelle/Auftrag, Datum, Umfang, betroffenen Dateien, Ergebnis und tatsächlich durchgeführten Prüfungen anhängen. Korrekturen früherer Aussagen als neuen Eintrag führen.
5. Für jede Projektänderung den nächsten freien Ordner projektverlauf/versionen/NNNN/ anlegen. Alle acht aktuellen Fachartefakte vollständig kopieren; Index, Manifest mit SHA-256 und Prüfprotokoll ergänzen. Frühere Versionsordner niemals überschreiben. AGENTS.md als AGENTS-projekt.txt mit ablegen, damit auch die damaligen Pflegevorgaben rekonstruierbar bleiben. Archivierte Anwendungsdateien ebenfalls im Manifest erfassen und geänderte Dateien auf Übereinstimmung mit dem Vollstand prüfen. Laufzeitdaten, Nutzernotizen, Zugangsdaten und Caches nicht archivieren.
6. Den Index projektverlauf/README.md auf den neuen Stand aktualisieren. Die Projekt-README bleibt Einstieg für Startbefehle und die vollständige Dokumentation.
7. Vor Abschluss interne Verweise, Quellenvollständigkeit und Übereinstimmung von aktuellen Artefakten und Snapshot prüfen. Bei einem reinen Dokumentationsauftrag Anwendungsdateien unverändert lassen und dies kontrollieren. Für reine Dokumentation keine unnötigen App-Testläufe erfinden.

## Verbindliche Unterscheidungen

- Dokumentierter Wunsch ist nicht automatisch vorhandene Funktion.
- Beispieldaten sind keine echten Restaurantinformationen.
- Luftlinie ist keine Fahrstrecke oder Fahrzeit.
- Reservierungsart, Auslastung, historische Rezension und freie Tische sind verschiedene Aussagen.
- Lokale Browsernotiz ist keine verifizierte oder teamweit geteilte SPE-Empfehlung.
- Logiktests und DOM-Simulationen sind keine visuelle Prüfung in einem echten Browser.

Die Sub-Agentenprüfung wird pro Änderungsauftrag gestartet. Außerhalb der Projektarbeit läuft dafür kein Hintergrunddienst. Der separate Weihnachtsfeier-Prototyp im übergeordneten Ordner gehört nicht zu diesem Projekt.

# Prüfprotokoll 0007

Datum: 2026-12-01. Auftrag: E-011/E-012, Google-Suche und ausdrücklich keine Kosten.

## Automatisierte Prüfungen

83 bestehende Prüfungen erneut bestanden: Basis 20, Theme 10, Features 15, Live-/UI-/Serverhandler 23, Karte 6, Failover 9. Die Provider-/DOM-Tests sind simuliert. Ausführung über die bereitgestellte Node-Laufzeit mit frischem Testeinstieg. Vollständige Prüfnamen stehen in TESTERGEBNISSE.json.

Zusätzliche statische Prüfung: natives Formular mit action=https://www.google.com/maps/search/, method=get, target=_blank, rel=noopener noreferrer, api=1 und sichtbarem name=query-Feld. Kein neues extern geladenes Skript/Asset, keine neue JavaScript-Abhängigkeit, kein API-Schlüssel oder kostenpflichtiger Provider. Der Browser übernimmt URL-Kodierung und Pflichtfeldvalidierung.

## Tatsächlicher Browsernachweis

Native Edge-Steuerung, lokale index.html als file:-Seite, Dunkelmodus, Fenster 1520 × 904. Neue Hauptsuchfläche und Hinweise sichtbar geprüft. Klick auf „Auf Google Maps suchen“ mit dem öffentlichen Testtext „Restaurants in Hamburg“. Neuer Tab öffnete zunächst die erwartete URL mit api=1 und query=Restaurants+in+Hamburg; anschließend zeigte Google Maps Restauranttreffer. Keine Anmeldung, Abrechnung oder Übertragung eines privaten Nutzerstandorts veranlasst.

Der anfängliche Zugriff auf das Browserinventar lief in einen Timeout; die anschließende native Fenstersteuerung funktionierte. Keine gescheiterte Steuerung als erfolgreicher Test ausgegeben. Kein Smartphone-, Druck-, umfassender Barrierefreiheitstest oder gesonderter Browserlauf mit abgeschaltetem JavaScript. Die JavaScript-Unabhängigkeit ergibt sich aus dem nativen Formular ohne Submit-Handler.

## Änderungs- und Dokumentintegrität

- Geänderte Anwendungsdateien: index.html und styles.css.
- 17 übrige bestehende Laufzeit-/Prüfdateien einschließlich Startdatei per SHA-256 gegenüber 0006 unverändert.
- Keine gespeicherten Nutzernotizen geändert.
- E-001 bis E-012 vollständig und fortlaufend; E-012 im Wortlaut ergänzt.
- Vorherige Originalbeiträge und Verlaufseinträge bis auf die aktuelle Kopfversionsnummer wortgleich erhalten.
- 48 historische Fachartefakte aus 0001–0006 gegen die bisherigen Manifeste bestätigt.
- Acht aktuelle Fachartefakte und Snapshot-Kopien bytegleich.
- 42 interne Dateiverweise ohne fehlende Ziele; Manifest und Protokoll beim Aufbau berücksichtigt und abschließend auf Existenz geprüft.
- AGENTS-projekt.txt entspricht der unveränderten AGENTS.md. REGELN.md ist auftragsgemäß um G-06 zur Kostenfreiheit ergänzt.

Die Google-Treffer bleiben extern. Es wird keine Übernahme lokaler Filter, kein Import und keine allgemeine Verfügbarkeitsgarantie behauptet.

# SPE Lunchfinder – vollständige Designspezifikation

Stand: 2026-12-02 · Dokumentfassung 0019
Quellen: mobile Bedienanforderung E-001, erste Überarbeitung E-003 und vollständiges Redesign mit Hell-/Dunkelmodus E-005 in IDEEN.md; E-006/E-007 und aktueller Quellcode.

## Gestaltungsauftrag und Umfang

E-019 beauftragt die grundlegende Neugestaltung. E-020 fordert eine andere Farbpalette. E-021 präzisiert, dass mehrere passende Farben kombiniert werden sollen. Ein breites nachtblaues Titelband mit einer abstrakten Tellergrafik führt in Suche und Trefferliste. Creme und Nachtblau gliedern die helle Darstellung. Im Dunkelmodus tragen tiefblaue Flächen und helle Schrift den Inhalt. Bernstein hebt den Suchknopf hervor, Salbei kennzeichnet passende Ernährungsangaben und SPE-Hinweise. Dünne Rahmen gliedern Suche und Ergebnisse. Die Gestaltungsrichtung wurde für diesen Auftrag gewählt. E-005 begründet die weiterhin verfügbare Hell-/Dunkelwahl. Bedienabläufe, Datenherkunft und Hinweise richten sich nach den bestehenden Anforderungen. Frühere Designfassungen sind im Versionsarchiv abgelegt.

## Farb- und Flächensystem

Alle wesentlichen UI-Flächen verwenden gemeinsame CSS-Variablen mit je einer hellen und dunklen Belegung.

| Verwendung | Hell | Dunkel |
| --- | --- | --- |
| Seitenhintergrund | #F7F4ED | #131D29 |
| Karten und Dialoge | #FFFDF8 | #1B2837 |
| Ergänzende Flächen | #E8EEF2 | #253648 |
| Eingabefelder | #FCFAF4 | #172331 |
| Haupttext | #1C2A38 | #EDF3F8 |
| Sekundärtext | #465666 | #C4D2DF |
| Hilfstext | #4F6070 | #ADC0D0 |
| Rahmen | #C9D2DA | #425669 |
| Primäraktion und Akzent | #234E68 | #A9D2EC |
| Suchknopf: Text / Fläche | #322313 / #EFBF70 | #322313 / #EFBF70 |
| Text auf Primäraktion | #FFFFFF | #142B3C |
| Akzenttext | #234E68 | #BEDFF3 |
| SPE-Hinweis: Text / Fläche | #236749 / #EAF5EE | #AFE1C4 / #1C342C |
| Internet: Text / Fläche | #365D98 / #EDF3FC | #BDD3F4 / #243449 |
| Eigener lokaler Tipp: Text / Fläche | #806019 / #FFF4D8 | #FFE0A3 / #3B321E |
| Fehlermeldung: Text / Fläche | #983C27 / #FFF0EC | #FFB4A9 / #38272B |

Der einfarbige Seitenhintergrund rahmt das in beiden Modi nachtblaue Titelband (#182D44). Dessen konzentrische CSS-Ringe greifen die Form eines Tellers auf. Sie haben keine inhaltliche Bedeutung. Suchflächen, Trefferkarten und Dialoge sind mit dünnen Rahmen und kleinen Radien gegliedert. Status und Aktionen sind innerhalb des Such- und Trefferbereichs zusätzlich durch Akzentflächen hervorgehoben. Die Browser-Themenfarbe folgt dem Seitenhintergrund. Native Formularsteuerung folgt dem gewählten color-scheme.

## Typografie und Abstände

Georgia setzt den Titel, die Such- und Trefferüberschrift sowie Restaurant- und Dialogtitel. Segoe UI Variable, Segoe UI, Arial und sans-serif bilden die Schriftfolge für Bedienelemente und Lauftext. Die Grundschrift beträgt 16 Pixel. Quellen und Einschränkungen behalten eigene Textbeschriftungen.

Die maximale Inhaltsbreite beträgt 1352 Pixel. Die Seitenränder betragen 32 Pixel am Desktop, 20 Pixel bis 850 Pixel und 14 Pixel bis 650 Pixel. Der Titelbereich hat einen Radius von 16 Pixeln. Suchpanel, Karten und Dialoge verwenden Radien von 10 bis 12 Pixeln, wichtige Eingaben und Schaltflächen 6 Pixel.

## Aufbau und Komponenten

1. **Kopfzeile:** Runde SPE-Marke, Produktname, bestehende Aktionen „Meine Tipps“ und „Tipp hinzufügen“. Die neue Hell-/Dunkelwahl verwendet Sonne und Mond in einer abgegrenzten Zweiergruppe. Der aktive Knopf erhält eine deutlich gefüllte Fläche.
2. **Hauptbereiche.** Suche und Treffer beginnen am Desktop nebeneinander. „Restaurants finden“ steht im Titelband über beiden Bereichen. Das Suchpanel hat die Überschrift „Suche“. Der Trefferbereich enthält die Trefferzahl, Statusmeldungen, Karte und Liste.
3. **Datenmodus und Hinweis:** „Echte Restaurants“ und „Beispiele“ stehen unter der Suchüberschrift. Die Auswahl ist über aria-pressed zugänglich. Im Beispielmodus benennt ein umrandeter Hinweis Restaurants, Kollegentipps, Bewertungen und Wegzeiten als fiktiv. Der Erklärdialog erläutert beide Modi. Im Echtmodus stehen Einschränkungen direkt am Suchbereich und auf den Karten.
4. **Standort und Radius:** Die obere Zeile des Suchpanels enthält Ort, PLZ oder Adresse, „Restaurants finden“, Standortknopf, Status und gegebenenfalls Fehlermeldung. Darunter folgen Auto/Zu Fuß, km/Min.-Wahl, Regler, Grenzwert und Luftlinien-/Zeithinweis. Mehrere Ortskandidaten erscheinen als beschriftete Auswahlknöpfe unter der Eingabe. Bei einem eindeutigen Kandidaten lädt die Liste direkt.
5. **Quellen:** SPE, Internet und lokale Tipps stehen auf eigenen auswählbaren Flächen mit Checkbox, Symbol, Erklärung und Anzahl. Grün, Blau und die warme lokale Hinweisfarbe ergänzen Text und Zustände. Alle sind gleichzeitig aktivierbar. Im Echtmodus heißen die Beschreibungen echte OSM-Einträge beziehungsweise noch nicht angebundene Team-/lokale Quellen. Ein klar abgesetzter Link führt zur externen Suche in lokalen Blogs/Stadtmagazinen; er behauptet keine Filterprüfung dieser Websuche.
6. **Küche und weitere Filter:** Glutenfrei, Vegetarisch, Vegan und Laktosefrei sind sichtbare Checkboxen. Die übrigen Filter sind aufklappbar und enthalten abgerundete Küchenknöpfe, Höchstbudget und Mindestbewertung. Die aktive Küche ist gefüllt dargestellt. Auswahlstufen bleiben erhalten. Eine zusätzliche Filterzeile enthält genaue Gerichtssuche, Deftig, Schnellessen/Hinsetzen und Reservierungsart. Hilfstexte erklären die gerichtsbezogene Einordnung, fehlende echte Speisekarten und die unbekannte Live-Tischsituation.
7. **Echte Daten laden und Ergebniskopf:** Vor den Ergebnissen steht im Echtmodus ein Bereich mit „Wegzeiten laden · bis 12 Treffer“, laufendem Status und Suchabdeckungshinweis. Die Details zu Datenquellen und Datenschutz lassen sich aufklappen. Die Fläche passt sich beiden Farbwelten an. Der Ergebniskopf zeigt Anzahl, Suchkontext und aktive Ernährungsfilter links, Rücksetzen und Sortierung rechts beziehungsweise darunter. Die Auswahl der Sortierverfahren bleibt unverändert. „Meine Tipps“ und die leere Trefferliste verwenden eigene Hinweisflächen.
8. **Restaurantkarten.** Eine einspaltige, kompakte Liste zeigt die kleine Lebensmittelillustration, Restaurantname, Küche, Adresse, Entfernung oder Wegzeit und vorhandene Ernährungsoptionen mit Herkunft. Die neutrale Illustration echter Karten ist eine grafische Darstellung.
9. **Kartendetails.** Unter „Details“ stehen Preis, Bewertung, Quelle, Parken, Reservierung, Anrufen und persönliche Hinweise sowie Angaben zu Gerichten und Sitzplätzen. Route, Vergleichsauswahl und Tippaktion sind direkt auf der Karte erreichbar. Fiktive Kontaktaktionen bleiben deaktiviert. Echte Karten verlinken den OSM-Eintrag und zeigen den Abrufzeitpunkt.
10. **Vergleich:** Die bestehende Leiste am unteren Rand zeigt Auswahl und Aktionen. Die Tabelle öffnet im Dialog; breite Tabellen scrollen horizontal innerhalb ihres Bereichs. Eine Farbumschaltung verändert keine ausgewählte Restaurant-ID.
11. **Dialoge:** Helle beziehungsweise dunkle Flächen, klarer Titel, sichtbarer Schließen-Knopf, passende Eingabefarben, Hinweise, Fehlermeldungen und Formularaktionen. Der Hintergrund wird abgedunkelt und leicht unscharf. Tippdialog, Erklärdialog und Vergleich verwenden dasselbe System.
12. **Karte:** Aufklappbarer Kartenbereich oberhalb der Restaurantliste. Der Straßenhintergrund stammt von OSM, Restaurantmarker sind nummeriert, der Ausgangspunkt ist blau. Popups zeigen Name, Preis soweit bekannt und den Knopf „Restaurant ansehen“. Die Beschriftungen unterscheiden echte und fiktive Treffer. Unter der Karte stehen Lade-/Fehlerzustand beziehungsweise Hinweis auf eine Positionskarte ohne Straßen bei direkter Dateiansicht. Marker entsprechen stets den Listentreffern.
13. **Fußzeile und Status:** Fußzeile benennt echte Daten, getrennte Beispiele und ausschließlich lokale persönliche Tipps. Toasts verwenden eine kontrastierende Fläche. Der Hinweis bei fehlendem JavaScript bleibt vorhanden.

## Hell-/Dunkelverhalten

Die Darstellung wird vor dem Stylesheet aus der gespeicherten Wahl oder der Systemeinstellung gesetzt. Die bewusste Auswahl hat Vorrang und wird unter spe-lunchfinder:theme:v1 abgelegt. Ohne eigene Wahl folgt die Anwendung auch späteren Änderungen der Systemdarstellung. Der aktive Knopf trägt aria-pressed=true, der andere false. Offene Tabs desselben Ursprungs können Änderungen per storage-Ereignis übernehmen.

Bei gesperrtem Speicher bleibt die Wahl für die Sitzung wirksam. Ohne matchMedia-Unterstützung beginnt die Anwendung hell. Die Browser-Themenfarbe und color-scheme wechseln mit. Die vorhandenen Notizen verwenden weiterhin ihren eigenen Schlüssel und werden nicht überschrieben. Ein CSS-Fallback berücksichtigt die Systemdarstellung auch ohne gesetztes data-theme.

## Mobile Darstellung

Bis einschließlich 850 CSS-Pixel stehen Such- und Trefferbereich untereinander. Das Titelband wird niedriger. Bis 650 Pixel reduziert sich die Titelschrift, und die Tellerringe werden am rechten Rand angeschnitten. Die Liste ist in beiden Layouts einspaltig. Standort und Radius sind gestapelt. Quellen stehen einspaltig, erweiterte Filter in zwei Spalten mit einer vollen Zeile für Gerichtssuche und Reservierungsart. Adresskandidaten dürfen umbrechen. Die Karte ist 350 Pixel hoch und unter 650 Pixeln 300 Pixel. Unter 480 Pixeln können die Entfernungsangaben unter den Kartentitel umbrechen.

Unterhalb von 650 Pixeln stehen Marke und Farbauswahl oben, die zwei bestehenden Navigationsaktionen in der nächsten Zeile. Standorttext und Ortungsaktion stehen nebeneinander; „Restaurants finden“ erhält eine volle Zeile. Quellen sind gestapelt, Budget und Bewertung stehen weiterhin nebeneinander. Karte, Hinweisflächen und Dialoge erhalten kompaktere Ränder. Die Kontaktaktionen behalten ihre Beschriftungen. Die meisten mobilen Primäraktionen sind mindestens 43–49 Pixel hoch; kleinere Hilfs- und Theme-Knöpfe liegen darunter. Es wird keine vollständige Touch-Ziel-Abnahme behauptet.

## Fokus, Bewegung und Druck

Die vorhandenen semantischen Überschriften, Formularzuordnungen, Statusmeldungen, Skip-Link und nativen Dialoge bleiben erhalten. Tastaturfokus wird durch eine sichtbare Akzentkontur markiert. Versteckte UI-Zustände bleiben über hidden tatsächlich ausgeblendet. Quelle, Auswahl und Fehler werden zusätzlich zu Farbe in Text beziehungsweise Zustandsattributen ausgedrückt.

Das Design nutzt nur kurze Farb-/Rahmenübergänge und keine dauerhaft laufenden Animationen. prefers-reduced-motion deaktiviert Übergänge. Druckregeln vereinfachen die Darstellung auf helle Flächen, blenden interaktive Werkzeuge aus und versuchen, Kartenumbrüche zu vermeiden. Die tatsächliche Druckausgabe wurde nicht visuell geprüft.

## Statusdarstellung bei Dienstwechsel

Die bestehende Statusfläche nennt bei einem vorübergehenden Ausfall den ersten und zweiten Anbieter. Nach erfolgreichem Abruf erscheinen Anzahl, Suchradius und tatsächlich verwendeter Anbieter. Begrenzung auf 300 Einträge und unveränderte aktive Filter bleiben sichtbar. Die Hinweise vor dem Suchknopf erklären die regionalen/weltweiten Empfänger sowie den einmaligen Ausweichversuch. Keine neuen Filter oder Gestaltungskomponenten wurden für diese Reparatur ergänzt.

## Prüfumfang und Grenzen

Automatisierte Daten-, Theme-, Feature-, Live- und Kartentests prüfen Zustände, Datenherkunft, Filter, sichere Ausgabe und Fehlerbehandlung. Dies sind Logik- und DOM-/Kartenadapterprüfungen, keine visuelle Abnahme. Für 0014 bestanden 91 automatisierte Prüfungen einschließlich der Anwendungslogik und der neuen Browser-Themenfarben. Text- und Aktionskontraste wurden anhand der Farbwerte berechnet. Eine visuelle Browserprüfung dieser Fassung steht aus.

Die in Version 0002 dokumentierte rechnerische Kontrastprüfung von 40 ausgewählten Text-/Flächenpaaren bleibt ein historischer Nachweis des Farbgrundsystems. Für die neu hinzugefügten Komponenten wurde kein vollständiges Kontrast- oder Barrierefreiheitsaudit durchgeführt. Die erste Prüfung in H-006 scheiterte am Browserzugriff. Für H-007 war native Edge-Steuerung verfügbar: Bei 1520 × 904 Pixeln wurden Suchpanel, Ladezustand, Dienstfehler, erfolgreicher Anbieterstatus und Quellenanzahl im Dunkelmodus tatsächlich betrachtet. Der Browser zeigte 300 passende Restauranttreffer für Hamburg/Zentrum. Dies ersetzt keine vollständige Prüfung der Kartenlayouts, Dialoge, Mobilansicht, Druck oder Barrierefreiheit.

## Direkte Restaurantliste aus E-013

Der Suchbereich führt direkt in die Ergebnisliste. Das Ortsfeld und „Restaurants finden“ bilden den ersten Schritt. Quellen, Küche, Budget und die übrigen Detailfilter stehen unter „Weitere Filter“. Die Karte bleibt einklappbar. Der sichtbare Status nennt den nächsten Schritt oder das Ergebnis. Die Sprungnavigation führt zum Ortsformular. Der Prüfstand wird in VERLAUF.md geführt.

## Tablett-Tour

„Spielpause“ unter den Suchfiltern öffnet die Spielauswahl. „Tablett-Tour“ öffnet einen Dialog in der bestehenden Hell-/Dunkel-Farbwelt. Das eigene Spielfeld zeigt Küche, Laufwege, Ausgabebereich, rollende Servierwagen und ein blaues Tablett. Es ist responsiv dimensioniert. Punktestand, Start und Pause stehen außerhalb des Zeichencodes. Die sichtbaren Richtungstasten ergänzen Pfeiltasten und WASD. Beim Schließen kehrt der Fokus zu „Spielpause“ zurück. Die visuelle Browserprüfung war wegen fehlenden Browserzugriffs nicht möglich.

## Krümel-Kletterei

Die aufklappbare Spielpause bietet die Spieleseite und direkte Einstiege in die beiden größeren Spiele. Krümel-Kletterei öffnet einen eigenen Dialog mit navyfarbenem Spielfeld, bernsteinfarbenem Brötchen und hellen Regalflächen. Höhe, Punkte, Bestwert, Richtungs- und Pausentasten stehen außerhalb der Grafik. Grüne Federn haben eine Federform, goldene Krümel sind kleine runde Sammelstücke, rötliche Dampfwolken sind bewegte Hindernisse. Der Startknopf übernimmt den Fokus beim Öffnen, Pausieren und am Rundenende. Nach dem Schließen kehrt der Fokus zum Spielknopf zurück.

## Spieleseite

„Alle Spiele“ öffnet einen Dialog mit bis zu 1050 Pixel Breite und einem responsiven Raster aus 17 illustrierten Spielkarten. Die Spielansicht enthält Aufgabenüberschrift, eine farblich je Spiel abgestimmte Bühne, illustriertes Spielbrett, Status, Neustart und Rückkehr zur Übersicht. Karten drehen sich beim Aufdecken, das Tablett gleitet zwischen Feldern, Suppenpegel und Waage bewegen sich mit dem Spielstand, und beim Ofenstopp glüht das Ofenfenster. Erfolge werden kurz mit Funken angezeigt. Die Einstellung für reduzierte Bewegung schaltet diese Effekte aus. Native Schaltflächen ermöglichen die Bedienung per Tastatur, Maus und Touch. Die beiden bisherigen Spieldialoge sind bis zu 720 Pixel breit. Spielfelder begrenzen ihre Größe anhand der verfügbaren Ansichtshöhe.

## Action-Bereich

Der erste Katalogabschnitt enthält fünf illustrierte Action-Spiele. Die Spielansicht nutzt ein breites Canvas-Feld mit Farbstimmung je Spiel. Die Leiste oberhalb zeigt Punkte, Bestwert, Zeit und Herzen. Bildschirmtasten und Pausenknopf liegen unter dem Feld, Klickziele bei Snack-Pop direkt auf dem gezeichneten Raster.

# SPE Lunchfinder – vollständige Designspezifikation

Stand: 2026-12-01 · Dokumentfassung 0007
Quellen: mobile Bedienanforderung E-001, erste Überarbeitung E-003 und vollständiges Redesign mit Hell-/Dunkelmodus E-005 in IDEEN.md; E-006/E-007 und aktueller Quellcode.

## Gestaltungsauftrag und Umfang

E-005 beauftragt die vollständige Neugestaltung einschließlich Hintergrund und eine helle sowie dunkle Darstellung. Die aktuelle Umsetzung verwendet einen offenen Einstieg, warme Orange-Akzente, ein dezentes Hintergrundraster und Kartenflächen. Navigation, Suchbereich, Ergebnisdarstellung, Vergleich, Dialoge und mobile Abstände sind neu gestaltet. Eine ausdrückliche abschließende Nutzerabnahme ist noch nicht dokumentiert.

Der Gestaltungskern aus E-005 bleibt erhalten. E-006/E-007 ergänzen die bedienbaren Sucherweiterungen und einen getrennten Echtmodus mit Adressauswahl, Restaurant-/Routenaktionen und Quellenhinweisen. Bestehende Beispieldaten, lokale Notizen und Hell-/Dunkelwahl bleiben erhalten. Frühere Designstände sind in Version 0001 und 0002 archiviert.

## Farb- und Flächensystem

Alle wesentlichen UI-Flächen verwenden gemeinsame CSS-Variablen mit je einer hellen und dunklen Belegung.

| Verwendung | Hell | Dunkel |
| --- | --- | --- |
| Seitenhintergrund | #F4F6F7 | #10171D |
| Karten, Header, Dialoge | #FFFFFF | #19232B |
| Ergänzende Flächen | #EDF2F4 | #202E38 |
| Eingabefelder | #F8FAFB | #142029 |
| Haupttext | #19272E | #EEF3F6 |
| Sekundärtext | #596B75 | #B0BEC7 |
| Hilfstext | #596E79 | #9CAFBB |
| Rahmen | #DCE4E8 | #364752 |
| Primäraktion und Akzent | #BC421F | #FFAC88 |
| Text auf Primäraktion | #FFFFFF | #192027 |
| Akzenttext | #A33919 | #FFB99B |
| SPE-Hinweis: Text / Fläche | #236749 / #EAF5EE | #AFE1C4 / #1C342C |
| Internet: Text / Fläche | #365D98 / #EDF3FC | #BDD3F4 / #243449 |
| Eigener lokaler Tipp: Text / Fläche | #806019 / #FFF4D8 | #FFE0A3 / #3B321E |
| Fehlermeldung: Text / Fläche | #983C27 / #FFF0EC | #FFB4A9 / #38272B |

Der Hintergrund kombiniert ein sehr schwaches 48-Pixel-Raster mit zwei großflächigen, statischen warmen und kühlen Farbverläufen. Diese Dekoration transportiert keine Restaurantinformationen. Karten erhalten dünne Rahmen, abgerundete Ecken und zurückhaltende Schatten. Helle beziehungsweise dunkle native Formularsteuerung folgt dem gewählten color-scheme.

## Typografie und Abstände

Die Schrift kommt aus dem System; es werden keine externen Schriftdateien geladen. Segoe UI Variable, Segoe UI, Arial und sans-serif bilden die Schriftfolge. Die Grundschrift beträgt 16 Pixel. Der große Einstieg nutzt engere Laufweite und eine deutlich größere Schrift; Restaurantnamen stehen darunter in der Hierarchie. Angaben zu Quellen und Einschränkungen bleiben lesbar und sichtbar.

Die maximale Inhaltsbreite beträgt 1180 Pixel. Desktop-Seitenränder beginnen bei 36 Pixeln, mittlere Ansichten bei 24 Pixeln, kleine Geräte bei 14 beziehungsweise 12 Pixeln. Suchbereich, Karten und Dialoge haben abgestufte Radien von ungefähr 15 bis 20 Pixeln; Eingaben und kleinere Bedienelemente nutzen kleinere Radien.

## Aufbau und Komponenten

1. **Kopfzeile:** Orange SPE-Marke, Produktname, bestehende Aktionen „Meine Tipps“ und „Tipp hinzufügen“. Die neue Hell-/Dunkelwahl verwendet Sonne und Mond in einer abgegrenzten Zweiergruppe. Der aktive Knopf erhält eine deutlich gefüllte Fläche.
2. **Einstieg:** Der bestehende Titel „Guter Termin. Gutes Essen.“ steht offen auf dem Seitenhintergrund. Die zweite Zeile ist akzentfarben. Der bestehende Teller-/Besteckhinweis sitzt in einem warmen, leicht gedrehten Kreis rechts; auf kleinen Geräten wird er verkleinert. Die grafische Dekoration ist für Hilfstechnologien ausgeblendet.
3. **Datenmodus und Hinweis:** Oberhalb der Suche stehen „Echte Restaurants“ und „Beispiele“. Die Auswahl ist über aria-pressed zugänglich. Im Beispielmodus benennt ein umrandeter Hinweis Restaurants, Kollegentipps, Bewertungen und Wegzeiten als fiktiv. Der Erklärdialog erläutert beide Modi. Im Echtmodus stehen Einschränkungen direkt am Suchbereich und auf den Karten.
4. **Standort und Radius:** Die obere Zeile des Suchpanels enthält Adresse/PLZ, Suchen, Standortknopf, Status und gegebenenfalls Fehlermeldung. Daneben beziehungsweise darunter folgen Auto/Zu Fuß, km/Min.-Wahl, Regler, Grenzwert und Luftlinien-/Zeithinweis. Echte Adresskandidaten erscheinen als einzeln beschriftete Auswahlknöpfe unter der Eingabe; keine automatische Übernahme.
5. **Quellen:** SPE, Internet und lokale Tipps stehen auf eigenen auswählbaren Flächen mit Checkbox, Symbol, Erklärung und Anzahl. Grün, Blau und die warme lokale Hinweisfarbe ergänzen Text und Zustände. Alle sind gleichzeitig aktivierbar. Im Echtmodus heißen die Beschreibungen echte OSM-Einträge beziehungsweise noch nicht angebundene Team-/lokale Quellen. Ein klar abgesetzter Link führt zur externen Suche in lokalen Blogs/Stadtmagazinen; er behauptet keine Filterprüfung dieser Websuche.
6. **Küche und weitere Filter:** Rechteckige, abgerundete Kategorienknöpfe, Höchstbudget und Mindestbewertung. Die aktive Küche ist gefüllt dargestellt. Auswahlstufen bleiben erhalten. Eine zusätzliche Filterzeile enthält genaue Gerichtssuche, Deftig, Schnellessen/Hinsetzen und Reservierungsart. Hilfstexte erklären die gerichtsbezogene Einordnung, fehlende echte Speisekarten und die unbekannte Live-Tischsituation.
7. **Echte Daten laden und Ergebniskopf:** Vor den Ergebnissen steht im Echtmodus ein eigener Bereich mit „Restaurants hier laden“, „Wegzeiten laden · bis 12 Treffer“, laufendem Status und dauerhaftem Suchabdeckungshinweis. Datentransfers, OSM-Lizenz, Routingquelle und Link zur Kartenkorrektur sind sichtbar. Die Fläche passt sich beiden Farbwelten an. Der Ergebniskopf zeigt Anzahl und Suchkontext links, Rücksetzen und Sortierung rechts beziehungsweise darunter. Die Auswahl der Sortierverfahren bleibt unverändert. „Meine Tipps“ und die leere Trefferliste verwenden eigene Hinweisflächen.
8. **Restaurantkarten:** Zwei Spalten auf breiten Bildschirmen, eine unterhalb von 880 Pixeln. Jede Karte enthält die bestehende selbst gezeichnete Lebensmittelillustration, Quellenkennzeichnungen, Restaurantname, Küche/Adresse, Entfernung oder Beispielzeit, Preis und Bewertung mit Anzahl. Die Illustration ist kein Restaurantfoto; echte Karten verwenden die neutrale Tellerillustration. Dunkelmodus dämpft ihre Helligkeit leicht. Beispielgerichte, lokale Beispieltipps, Essensart und Tischhinweise stehen in eigenen Textabsätzen. Echte Karten benennen fehlende Speisekarten und zeigen gegebenenfalls eine Restaurant-Website.
9. **Kartendetails:** Persönliche Hinweise stehen in einer grünen Fläche über die Kartenbreite, mit Verfasser und gegebenenfalls weiteren aufklappbaren Empfehlungen. Parken und Reservierungsart bilden weitere Informationsgruppen. Route, Anrufen und Reservieren sind als drei parallele Aktionen angeordnet; bei den fiktiven Daten bleiben sie deaktiviert. Vergleichsauswahl und eigener Tipp bleiben erreichbar. Beispiele tragen den bestehenden Beispieldatenhinweis. Echte Karten tragen einen direkten OSM-Quellenlink, den Abrufzeitpunkt und einen Hinweis auf mögliche veraltete Angaben. Unbekannte Preise/Bewertungen bleiben ausdrücklich unbekannt.
10. **Vergleich:** Die bestehende Leiste am unteren Rand zeigt Auswahl und Aktionen. Die Tabelle öffnet im Dialog; breite Tabellen scrollen horizontal innerhalb ihres Bereichs. Eine Farbumschaltung verändert keine ausgewählte Restaurant-ID.
11. **Dialoge:** Helle beziehungsweise dunkle Flächen, klarer Titel, sichtbarer Schließen-Knopf, passende Eingabefarben, Hinweise, Fehlermeldungen und Formularaktionen. Der Hintergrund wird abgedunkelt und leicht unscharf. Tippdialog, Erklärdialog und Vergleich verwenden dasselbe System.
12. **Karte:** Aufklappbarer Kartenbereich oberhalb der Restaurantliste. Der Straßenhintergrund stammt von OSM, Restaurantmarker sind nummeriert, der Ausgangspunkt ist blau. Popups zeigen Name, Preis soweit bekannt und den Knopf „Restaurant ansehen“. Die Beschriftungen unterscheiden echte und fiktive Treffer. Unter der Karte stehen Lade-/Fehlerzustand beziehungsweise Hinweis auf eine Positionskarte ohne Straßen bei direkter Dateiansicht. Marker entsprechen stets den Listentreffern.
13. **Fußzeile und Status:** Fußzeile benennt echte Daten, getrennte Beispiele und ausschließlich lokale persönliche Tipps. Toasts verwenden eine kontrastierende Fläche. Der Hinweis bei fehlendem JavaScript bleibt vorhanden.

## Hell-/Dunkelverhalten

Die Darstellung wird vor dem Stylesheet aus der gespeicherten Wahl oder der Systemeinstellung gesetzt. Die bewusste Auswahl hat Vorrang und wird unter spe-lunchfinder:theme:v1 abgelegt. Ohne eigene Wahl folgt die Anwendung auch späteren Änderungen der Systemdarstellung. Der aktive Knopf trägt aria-pressed=true, der andere false. Offene Tabs desselben Ursprungs können Änderungen per storage-Ereignis übernehmen.

Bei gesperrtem Speicher bleibt die Wahl für die Sitzung wirksam. Ohne matchMedia-Unterstützung beginnt die Anwendung hell. Die Browser-Themenfarbe und color-scheme wechseln mit. Die vorhandenen Notizen verwenden weiterhin ihren eigenen Schlüssel und werden nicht überschrieben. Ein CSS-Fallback berücksichtigt die Systemdarstellung auch ohne gesetztes data-theme.

## Mobile Darstellung

Die Breakpoints liegen bei 1080, 880, 650 und 370 Pixeln. Die drei Quellen stehen unterhalb von 1080 Pixeln einspaltig; die erweiterten Filter wechseln von vier auf zwei Spalten. Unter 650 Pixeln bekommen Gerichtssuche und Reservierungsart eine volle Zeile, ebenso die beiden Live-Aktionsknöpfe. Adresskandidaten dürfen umbrechen. Die Karte ist 350 Pixel hoch, mobil 300 Pixel. Ab 1080 Pixeln abwärts nehmen Küchenknöpfe eine eigene Filterzeile ein. Unterhalb von 880 Pixeln stehen Standort und Radius sowie Restaurantkarten einspaltig. Die Theme-Schaltflächen zeigen dann platzsparend Symbole; ihre zugänglichen Namen bleiben erhalten.

Unterhalb von 650 Pixeln stehen Marke und Farbauswahl oben, die zwei bestehenden Navigationsaktionen in der nächsten Zeile. Standorttext und Ortungsaktion stehen nebeneinander; Suchen erhält eine volle Zeile. Quellen sind gestapelt, Budget und Bewertung stehen weiterhin nebeneinander. Karte, Hinweisflächen und Dialoge erhalten kompaktere Ränder. Kontaktaktionen behalten alle drei Beschriftungen und ordnen die Symbole darüber an. Die meisten mobilen Primäraktionen sind mindestens 43–49 Pixel hoch; kleinere Hilfs- und Theme-Knöpfe liegen darunter. Es wird keine vollständige Touch-Ziel-Abnahme behauptet.

## Fokus, Bewegung und Druck

Die vorhandenen semantischen Überschriften, Formularzuordnungen, Statusmeldungen, Skip-Link und nativen Dialoge bleiben erhalten. Tastaturfokus wird durch eine sichtbare Akzentkontur markiert. Versteckte UI-Zustände bleiben über hidden tatsächlich ausgeblendet. Quelle, Auswahl und Fehler werden zusätzlich zu Farbe in Text beziehungsweise Zustandsattributen ausgedrückt.

Das Design nutzt nur kurze Farb-/Rahmenübergänge und keine dauerhaft laufenden Animationen. prefers-reduced-motion deaktiviert Übergänge. Druckregeln vereinfachen die Darstellung auf helle Flächen, blenden interaktive Werkzeuge aus und versuchen, Kartenumbrüche zu vermeiden. Die tatsächliche Druckausgabe wurde nicht visuell geprüft.

## Statusdarstellung bei Dienstwechsel

Die bestehende Statusfläche nennt bei einem vorübergehenden Ausfall den ersten und zweiten Anbieter. Nach erfolgreichem Abruf erscheinen Anzahl, Suchradius und tatsächlich verwendeter Anbieter. Begrenzung auf 300 Einträge und unveränderte aktive Filter bleiben sichtbar. Die Hinweise vor dem Suchknopf erklären die regionalen/weltweiten Empfänger sowie den einmaligen Ausweichversuch. Keine neuen Filter oder Gestaltungskomponenten wurden für diese Reparatur ergänzt.

## Prüfumfang und Grenzen

Automatisierte Daten-, Theme-, Feature-, Live- und Kartentests prüfen Zustände, Datenherkunft, Filter, sichere Ausgabe und Fehlerbehandlung. Dies sind Logik- und DOM-/Kartenadapterprüfungen, keine visuelle Abnahme. theme.js und data.js bleiben gegenüber Arbeitsbeginn unverändert.

Die in Version 0002 dokumentierte rechnerische Kontrastprüfung von 40 ausgewählten Text-/Flächenpaaren bleibt ein historischer Nachweis des Farbgrundsystems. Für die neu hinzugefügten Komponenten wurde kein vollständiges Kontrast- oder Barrierefreiheitsaudit durchgeführt. Die erste Prüfung in H-006 scheiterte am Browserzugriff. Für H-007 war native Edge-Steuerung verfügbar: Bei 1520 × 904 Pixeln wurden Suchpanel, Ladezustand, Dienstfehler, erfolgreicher Anbieterstatus und Quellenanzahl im Dunkelmodus tatsächlich betrachtet. Der Browser zeigte 300 passende Restauranttreffer für Hamburg/Zentrum. Dies ersetzt keine vollständige Prüfung der Kartenlayouts, Dialoge, Mobilansicht, Druck oder Barrierefreiheit.

## Google-Suche aus E-011/E-012

Primäre Suchfläche direkt nach dem bestehenden Einstieg, vor Datenmodus und OSM-Filtern. Die Fläche verwendet die bestehenden hellen/dunklen Farbvariablen, Rahmen, Rundungen und den orangefarbenen Aktionsknopf. Überschrift „Wo möchtest du essen?“, Eingabe „Restaurant, Küche und Ort“, Knopf „Auf Google Maps suchen“. Keine Google-API-Bedienelemente oder Schlüsseleingaben.

Erläuterungen nennen neuen Tab, Übertragung erst beim Absenden, keine API-Kosten und die fehlende Übernahme lokaler Filter. Der Folgeabschnitt heißt „Optional: OSM-Liste, eigene Tipps & Beispiele“ und erklärt mögliche Ausfälle der bisherigen öffentlichen Dienste. Alle bisherigen Bedienelemente bleiben erhalten.

Ab 650 px und kleiner stehen Eingabe und Knopf untereinander. Die neue Eingabe besitzt ein Label, Pflichtkennzeichnung im HTML und maximal 180 Zeichen. Die Sprungnavigation führt zur neuen Google-Suchfläche. Das native GET-Formular benötigt kein JavaScript.

Tatsächlich visuell geprüft: neue Dateiansicht im Edge-Dunkelmodus bei 1520 × 904, Suchfläche und Hinweise sichtbar; Absenden öffnete einen neuen Google-Maps-Tab mit Restauranttreffern. Keine neue Mobil-, Druck- oder umfassende Barrierefreiheitsabnahme.
